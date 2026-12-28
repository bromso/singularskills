#!/usr/bin/env python3
"""Reads study files and checks research evidence. Standard library only, no network.

  evidence.py files <project> <path>...   list files, with checksums and what is new or changed
  evidence.py text <file>                 print a file's readable text
  evidence.py menu <project>              print which artefacts the evidence can support
  evidence.py check <project>             check quotes, citations, counts and names

Paths are relative to --root, the folder that holds .singularskills/ (default: here).
It reports; it never edits a file.
"""
import argparse
import csv
import hashlib
import os
import re
import sys
import unicodedata
import zipfile
import xml.etree.ElementTree as ElementTree

NONE = "–"
PLAIN = {".txt", ".md", ".csv", ".tsv", ".json", ".vtt", ".srt"}
# Formats the agent opens itself: this script cannot check quotes from them.
AGENT_READS = {".pdf", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".html", ".htm"}


class Unreadable(Exception):
    """A file this script cannot turn into text; `agent_reads` when the agent can."""

    def __init__(self, reason, agent_reads=False):
        super().__init__(reason)
        self.agent_reads = agent_reads


# --- Reading files ---------------------------------------------------------------------------


def decode(data):
    if data.startswith((b"\xff\xfe", b"\xfe\xff")):
        return data.decode("utf-16", errors="replace")
    try:
        return data.decode("utf-8-sig")
    except UnicodeDecodeError:
        return data.decode("cp1252", errors="replace")


def local(element):
    return element.tag.rsplit("}", 1)[-1]


def docx_text(archive):
    lines = []
    for paragraph in ElementTree.fromstring(archive.read("word/document.xml")).iter():
        if local(paragraph) != "p":
            continue
        parts = []
        for node in paragraph.iter():
            if local(node) == "t":
                parts.append(node.text or "")
            elif local(node) in ("tab", "br"):
                parts.append(" ")
        lines.append("".join(parts))
    return "\n".join(lines)


def all_text(element):
    return "".join(node.text or "" for node in element.iter() if local(node) == "t")


def column(reference):
    """The zero-based column of a cell reference such as `C2`."""
    number = 0
    for letter in re.match(r"[A-Z]*", reference).group():
        number = number * 26 + ord(letter) - 64
    return number - 1


def xlsx_text(archive):
    names = archive.namelist()
    shared = []
    if "xl/sharedStrings.xml" in names:
        table = ElementTree.fromstring(archive.read("xl/sharedStrings.xml"))
        shared = [all_text(item) for item in table if local(item) == "si"]
    sheets = [name for name in names if re.match(r"xl/worksheets/sheet\d+\.xml$", name)]
    lines = []
    for name in sorted(sheets, key=lambda n: int(re.search(r"\d+", n).group())):
        for row in ElementTree.fromstring(archive.read(name)).iter():
            if local(row) != "row":
                continue
            cells = []
            for cell in row:
                at = column(cell.get("r", ""))
                while len(cells) < at:
                    cells.append("")
                value = next((n.text or "" for n in cell if local(n) == "v"), "")
                if cell.get("t") == "s" and value:
                    value = shared[int(value)]
                elif cell.get("t") == "inlineStr":
                    value = all_text(cell)
                cells.append(value)
            lines.append("\t".join(cells))
    return "\n".join(lines)


def read_text(path):
    """The readable text of `path`; raises Unreadable with the reason when there is none."""
    extension = os.path.splitext(path)[1].lower()
    if not os.path.isfile(path):
        raise Unreadable("the file does not exist")
    if extension in AGENT_READS:
        raise Unreadable("open it with the agent's own reader", agent_reads=True)
    if extension not in PLAIN and extension not in (".docx", ".xlsx"):
        raise Unreadable("%s files hold no text" % (extension or "such"))
    try:
        if extension in PLAIN:
            with open(path, "rb") as handle:
                text = decode(handle.read())
        else:
            with zipfile.ZipFile(path) as archive:
                text = docx_text(archive) if extension == ".docx" else xlsx_text(archive)
    except (OSError, KeyError, ValueError, IndexError, zipfile.BadZipFile) as error:
        raise Unreadable("the file is damaged or locked (%s)" % type(error).__name__)
    except ElementTree.ParseError:
        raise Unreadable("the file is damaged or locked (ParseError)")
    if not text.strip():
        raise Unreadable("the file is empty")
    return text


CUE_TIME = re.compile(r"^\s*(\d+:)?\d{1,2}:\d{2}[.,]\d{3}\s*-->.*$")
SPEAKER = re.compile(r"^\s*[^\s:][^:\n]{0,30}:\s+")
STAMP = re.compile(r"[\[(]?\b\d{1,2}:\d{2}(:\d{2})?\b[\])]?")
QUOTE_MARKS = {ord(c): '"' for c in "“”„«»"}
QUOTE_MARKS.update({ord(c): "'" for c in "‘’‚"})


def squeeze(text):
    """Case, quotation-mark style, letter composition and white space made equal."""
    text = unicodedata.normalize("NFKC", text).translate(QUOTE_MARKS)
    return re.sub(r"\s+", " ", text).strip().lower()


def normalise(text):
    """`squeeze`, after dropping subtitle cues, timestamps and speaker labels."""
    kept = []
    for line in text.splitlines():
        if CUE_TIME.match(line) or re.match(r"^\s*(WEBVTT.*|\d+)\s*$", line):
            continue
        line = re.sub(r"</?v[^>]*>", "", line)
        line = STAMP.sub(" ", line)
        kept.append(SPEAKER.sub("", line))
    return squeeze("\n".join(kept))


def sha256(path):
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for block in iter(lambda: handle.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


# --- Reading the evidence --------------------------------------------------------------------


def cells(line):
    parts = re.split(r"(?<!\\)\|", line.strip())
    return [part.replace("\\|", "|").strip() for part in parts[1:-1]]


def parse_table(markdown):
    """The rows of the first table in `markdown`, as dicts by lower-case header plus `line`."""
    header, rows = None, []
    for number, line in enumerate(markdown.splitlines(), 1):
        if not line.lstrip().startswith("|"):
            if header:
                break
            continue
        values = cells(line)
        if header is None:
            header = [value.lower() for value in values]
        elif not all(re.match(r"^:?-+:?$", value) for value in values):
            values += [NONE] * (len(header) - len(values))
            rows.append(dict(zip(header, values), line=number))
    return rows


def read_file(path):
    with open(path, "rb") as handle:
        return decode(handle.read())


def read_csv(path):
    if not os.path.isfile(path):
        return []
    return list(csv.DictReader(read_file(path).splitlines()))


def load_sources(project_dir):
    """Rows of evidence/sources.md, with `path`: the file, looked up in private/ when hidden."""
    evidence = os.path.join(project_dir, "evidence")
    path = os.path.join(evidence, "sources.md")
    if not os.path.isfile(path):
        return []
    private = {
        row.get("source"): row.get("path")
        for row in read_csv(os.path.join(evidence, "private", "files.csv"))
    }
    rows = parse_table(read_file(path))
    for row in rows:
        name = row.get("file", NONE).strip("`")
        row["path"] = private.get(row.get("source")) if name == "private" else name
    return rows


# --- Checks ----------------------------------------------------------------------------------

PLACEHOLDER = re.compile(r"<[a-z][a-z -]*>")
EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.-]+")
PHONE = re.compile(r"(?<![\w.,])\+?\(?\d[\d ()-]{7,}\d(?!\w)")
DATE_OR_TIME = re.compile(r"\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}:\d{2}(:\d{2})?\b")
# Names that are also everyday words: pointed out, not called an error.
COMMON_WORDS = set(
    "angel april art august bill brown carol chance chase dawn dean drew faith frank grace "
    "grant green hope hunter iris ivy jack joy june king lane long mark mason may miles olive "
    "page pat price ray rich rob rose ruby sky star stone summer sue victor wade white will "
    "wood young".split()
)


class Report:
    def __init__(self):
        self.lines = {"error": [], "out of date": [], "not checked": []}

    def add(self, level, message):
        line = "%s: %s" % (level, message)
        if line not in self.lines[level]:
            self.lines[level].append(line)

    def show(self):
        for lines in self.lines.values():
            for line in lines:
                print(line)
        counts = [len(lines) for lines in self.lines.values()]
        print("%d error%s, %d out of date, %d not checked" % (counts[0], "" if counts[0] == 1 else "s", counts[1], counts[2]))
        return 1 if counts[0] else 0


def quote_in(quote, texts):
    """Whether `quote` is word for word in one of `texts`; a placeholder spans at most 60 characters."""
    pieces = [re.escape(squeeze(piece)) for piece in PLACEHOLDER.split(quote)]
    pattern = re.compile(r"\s?.{0,60}?\s?".join(pieces), re.DOTALL)
    return any(pattern.search(text) for text in texts)


def participants(row):
    return set(re.findall(r"\bP\d+\b", row.get("people", "")))


def load_people(project_dir):
    """[(participant, [name…])]: full names, other names and their parts of 3 letters or more."""
    people = []
    for row in read_csv(os.path.join(project_dir, "evidence", "private", "people.csv")):
        full = [row.get("name") or ""] + (row.get("other_names") or "").split(";")
        names = {name.strip() for name in full if name.strip()}
        for name in list(names):
            names.update(part for part in re.split(r"[\s-]+", name) if len(part) >= 3)
        people.append((row.get("participant") or "?", sorted(names)))
    return people


def check_personal(report, project_dir, path, people):
    name = os.path.relpath(path, project_dir).replace(os.sep, "/")
    in_scripts = "/scripts/" in name
    ignore_case = re.IGNORECASE if name.endswith("sources.md") else 0
    for number, line in enumerate(read_file(path).splitlines(), 1):
        at = "%s:%d" % (name, number)
        if EMAIL.search(line):
            report.add("error", "%s: holds an email address" % at)
        row = cells(line) if line.lstrip().startswith("|") else []
        if not in_scripts and "number" not in row:
            for match in PHONE.finditer(DATE_OR_TIME.sub(" x ", line)):
                if len(re.sub(r"\D", "", match.group())) >= 9:
                    report.add("error", "%s: holds a phone number" % at)
        for participant, names in people:
            hits = [
                n for n in names
                if re.search(r"(?<![^\W_])%s(?![^\W_])" % re.escape(n), line, ignore_case)
            ]
            if any(hit.lower() not in COMMON_WORDS for hit in hits):
                report.add("error", "%s: holds a participant's name (%s)" % (at, participant))
            elif hits:
                report.add("not checked", "%s: may be a participant's name (%s)" % (at, participant))


def source_texts(report, options, source):
    """The source's text ready for matching, or None (reported) when it cannot be compared."""
    number = source["source"]
    path = os.path.join(options.root, source["path"]) if source["path"] else None
    if not path or not os.path.isfile(path):
        report.add("not checked", "%s cannot be found" % number)
        return None
    if source.get("sha-256") != sha256(path):
        report.add("out of date", "%s changed since it was read; collect it again" % number)
        return None
    try:
        text = read_text(path)
    except Unreadable as error:
        report.add("not checked", "%s: quotes not compared (%s)" % (number, error))
        return None
    return [normalise(text), squeeze(text)]


def check_evidence(report, options, project_dir):
    """Checks sources and findings; returns the findings by number."""
    findings = {}
    for source in load_sources(project_dir):
        number = source["source"]
        if source.get("status") != "read":
            continue
        name = "evidence/findings/%s.md" % number
        path = os.path.join(project_dir, name)
        if not os.path.isfile(path):
            report.add("error", "%s has no findings file (%s)" % (number, name))
            continue
        texts = source_texts(report, options, source)
        for row in parse_table(read_file(path)):
            finding, at = row.get("finding", "?"), "%s:%d" % (name, row["line"])
            if finding in findings:
                report.add("error", "%s: %s is used twice" % (at, finding))
                continue
            findings[finding] = row
            if row.get("type") != "quote" or row.get("status") == "superseded" or texts is None:
                continue
            if not quote_in(row.get("text", ""), texts):
                report.add("error", "%s: %s is not in %s" % (at, finding, number))
    return findings


CITATION = re.compile(r"\[(F\d+(?:\s*,\s*F\d+)*)\]")
COUNT = re.compile(r"\b(\d+) of (\d+) participants\b")
QUOTED = re.compile(r'"([^"]+)"')
UNCHECKED_SECTIONS = {"decisions", "open questions"}


def frontmatter(text):
    """The flat keys of a YAML frontmatter block, and the number of lines it takes."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}, 0
    keys = {}
    for number, line in enumerate(lines[1:], 2):
        if line.strip() == "---":
            return keys, number
        match = re.match(r"^([\w-]+):\s*(.*)$", line)
        if match:
            keys[match.group(1)] = match.group(2).strip()
    return keys, 0


def units(text, start):
    """(line, text) of each paragraph, bullet with its indented lines, and table body row."""
    found, fenced, skipped, header = [], False, False, False
    open_unit = False
    for number, line in enumerate(text.splitlines(), 1):
        stripped = line.strip()
        if number <= start:
            continue
        if stripped.startswith(("```", "~~~")):
            fenced, open_unit = not fenced, False
            continue
        if fenced:
            continue
        if stripped.startswith("#"):
            skipped = stripped.lstrip("#").strip().lower() in UNCHECKED_SECTIONS
            open_unit = header = False
            continue
        if skipped or not stripped or re.match(r"^(-{3,}|\*{3,})$", stripped):
            open_unit = header = False
            continue
        if stripped.startswith("|"):
            # The first row of a table is its header, the second its rule.
            if header and not all(re.match(r"^:?-+:?$", cell) for cell in cells(line)):
                found.append([number, stripped])
            header, open_unit = True, False
            continue
        header = False
        if open_unit and not re.match(r"^\s*([-*+]|\d+[.)])\s", line):
            found[-1][1] += " " + stripped
        else:
            found.append([number, stripped])
            open_unit = True
    return found


def is_label(unit):
    """A line that only introduces what follows: `**Goals**`, `What they do:`."""
    return unit.endswith((":", ":**")) or re.match(r"^\*\*[^*]+\*\*$", unit) is not None


def quote_matches(quote, text):
    pieces = [piece.strip(" .,;!?") for piece in re.split(r"\[?(?:…|\.\.\.)\]?", squeeze(quote))]
    pattern = ".*?".join(re.escape(piece) for piece in pieces if piece)
    return re.search(pattern, squeeze(text), re.DOTALL) is not None


def check_artefact(report, project_dir, path, findings, everyone):
    name = os.path.relpath(path, project_dir).replace(os.sep, "/")
    text = read_file(path)
    keys, start = frontmatter(text)
    if keys.get("basis") == "planning":
        return
    for number, unit in units(text, start):
        if unit.startswith("> **Rests on:**") or is_label(unit):
            continue
        at = "%s:%d" % (name, number)
        cited = [f for group in CITATION.findall(unit) for f in re.split(r"\s*,\s*", group)]
        known = [f for f in cited if f in findings]
        for finding in cited:
            if finding not in findings:
                report.add("error", "%s: %s does not exist" % (at, finding))
            elif findings[finding].get("status") == "superseded":
                report.add("out of date", "%s cites %s, which was replaced" % (name, finding))
        if not cited and "(assumption)" not in unit and "no evidence" not in unit.lower():
            report.add("error", "%s: no finding cited, and not marked (assumption)" % at)
        for quote in QUOTED.findall(unit.translate(QUOTE_MARKS)):
            if len(quote.split()) < 3:
                continue
            if not cited:
                report.add("error", "%s: quote has no finding" % at)
            elif known and not any(
                findings[f].get("status") == "superseded" or quote_matches(quote, findings[f].get("text", ""))
                for f in known
            ):
                report.add("error", "%s: quote does not match %s" % (at, ", ".join(known)))
        people = set()
        for finding in known:
            people.update(re.findall(r"\bP\d+\b", findings[finding].get("participant", "")))
        for some, total in COUNT.findall(unit):
            if int(total) != len(everyone):
                report.add("error", "%s: says of %s, but the study has %d participants" % (at, total, len(everyone)))
            elif cited and len(people) < int(some):
                report.add("error", "%s: cites %d participant%s, not %s" % (at, len(people), "" if len(people) == 1 else "s", some))


def text_files(folder, skip):
    for current, folders, names in os.walk(folder):
        folders[:] = sorted(name for name in folders if name != skip)
        for name in sorted(names):
            if os.path.splitext(name)[1] in (".md", ".py", ".csv", ".json", ".txt", ".sh"):
                yield os.path.join(current, name)


# --- The menu --------------------------------------------------------------------------------

KINDS = ("interview", "usability", "diary", "survey", "metrics", "support", "desk", "internal")
GROUPS = ("before", "understand", "map", "decide")
UNITS = {
    "participants": ("participant", "participants"),
    "answers": ("answer", "answers"),
    "kinds": ("kind of source", "kinds of source"),
}


def words(value):
    return [word.strip() for word in value.split(",") if word.strip() and word.strip() != NONE]


def load_catalogue(path):
    return [
        {
            "slug": row["slug"],
            "title": row["title"],
            "group": row["group"],
            "any": words(row["needs one of"]),
            "all": words(row["needs all of"]),
            "safer": {k: int(n) for k, n in (item.split() for item in words(row["safer from"]))},
        }
        for row in parse_table(read_file(path))
    ]


def team_template(path):
    """A team's own template, read as catalogue entry; raises ValueError with what is wrong."""
    lines = read_file(path).splitlines()
    if not lines or lines[0].strip() != "---" or "---" not in [l.strip() for l in lines[1:]]:
        raise ValueError("no frontmatter")
    entry = {"any": [], "all": [], "safer": {}}
    parent = None
    for line in lines[1:]:
        if line.strip() == "---":
            break
        match = re.match(r"^(\s*)([\w-]+):\s*(.*?)\s*(?:\s#.*)?$", line)
        if not match:
            continue
        indent, key, value = match.groups()
        value = value.strip("\"'")
        if not indent:
            parent = key
            if key in ("slug", "title", "group"):
                entry[key] = value
        elif parent == "needs" and key in ("any", "all"):
            entry[key] = words(value.strip("[]"))
        elif parent == "safer-from" and key in UNITS and value.isdigit():
            entry["safer"][key] = int(value)
    if entry.get("slug") != os.path.splitext(os.path.basename(path))[0]:
        raise ValueError("slug is not the file name")
    if not entry.get("title"):
        raise ValueError("no title")
    if entry.get("group") not in GROUPS:
        raise ValueError('unknown group "%s"' % entry.get("group", ""))
    for kind in entry["any"] + entry["all"]:
        if kind not in KINDS:
            raise ValueError('unknown kind "%s"' % kind)
    return entry


def status_of(entry, kinds, have):
    """(status, why) of one artefact, from the kinds and counts the evidence holds."""
    if not entry["any"] and not entry["all"]:
        return "Any time", ""
    missing = []
    if entry["any"] and not kinds & set(entry["any"]):
        missing.append("needs one of: " + ", ".join(entry["any"]))
    absent = [kind for kind in entry["all"] if kind not in kinds]
    if absent:
        missing.append("needs: " + ", ".join(absent))
    if missing:
        return "Not yet", "; ".join(missing)
    short = [
        "%d %s; %d or more is safer" % (have[key], UNITS[key][have[key] != 1], least)
        for key, least in entry["safer"].items()
        if have[key] < least
    ]
    return ("Thin", "; ".join(short)) if short else ("Ready", "")


# --- Commands --------------------------------------------------------------------------------


def walk(root, paths):
    found = set()
    for path in paths:
        full = os.path.join(root, os.path.expanduser(path))
        if os.path.isdir(full):
            for folder, folders, names in os.walk(full):
                folders[:] = [name for name in folders if not name.startswith(".")]
                found.update(os.path.join(folder, n) for n in names if not n.startswith("."))
        else:
            found.add(full)
    return sorted(found)


def shown(root, path):
    """`path` as sources.md writes it: from the project root when inside it, else absolute."""
    path = os.path.abspath(path)
    relative = os.path.relpath(path, os.path.abspath(root))
    return path if relative.startswith("..") else relative.replace(os.sep, "/")


def command_files(options):
    sources = load_sources(project_folder(options))
    for path in walk(options.root, options.paths):
        name = shown(options.root, path)
        source = next(
            (s for s in sources if s["path"] and shown(options.root, os.path.join(options.root, s["path"])) == name),
            None,
        )
        state, digest = "new", NONE
        try:
            digest = sha256(path)
            read_text(path)
        except OSError:
            state = "unreadable"
        except Unreadable as error:
            state = "new" if error.agent_reads else "unreadable"
        if source and state != "unreadable":
            state = "known" if source.get("sha-256") == digest else "changed"
        print("\t".join([state, source["source"] if source else NONE, digest, name]))
    return 0


def command_text(options):
    try:
        print(read_text(os.path.join(options.root, options.file)))
    except Unreadable as error:
        print("cannot read: %s" % error, file=sys.stderr)
        return 1
    return 0


def command_menu(options):
    entries = {entry["slug"]: entry for entry in load_catalogue(options.catalogue)}
    problems = []
    team = os.path.join(options.root, ".singularskills", "templates")
    for name in sorted(os.listdir(team)) if os.path.isdir(team) else []:
        if not name.endswith(".md"):
            continue
        try:
            entry = team_template(os.path.join(team, name))
            entries[entry["slug"]] = entry
        except ValueError as error:
            problems.append("not checked: templates/%s: %s" % (name, error))
    read = [s for s in load_sources(project_folder(options)) if s.get("status") == "read"]
    people, answers = set(), 0
    for source in read:
        people |= participants(source)
        counted = re.match(r"(\d[\d ,.]*) ", source.get("people", "") + " ")
        if counted:
            answers = max(answers, int(re.sub(r"\D", "", counted.group(1))))
    kinds = {source.get("kind") for source in read}
    have = {"participants": len(people), "answers": answers, "kinds": len(kinds)}
    lines = {"Ready": [], "Thin": [], "Not yet": [], "Any time": []}
    for entry in sorted(entries.values(), key=lambda e: (GROUPS.index(e["group"]), e["title"].lower())):
        status, why = status_of(entry, kinds, have)
        lines[status].append("%s (%s)" % (entry["title"], why) if why else entry["title"])
    for status, titles in lines.items():
        if status in ("Ready", "Any time"):
            titles = [", ".join(titles)] if titles else []
        for at, title in enumerate(titles):
            print("%-10s%s" % ("" if at else status, title))
    for problem in problems:
        print(problem)
    return 0


def command_check(options):
    project_dir = project_folder(options)
    artefacts = os.path.join(project_dir, "artefacts")
    if not load_sources(project_dir) and not os.path.isdir(artefacts):
        print("%s has no evidence yet" % options.project, file=sys.stderr)
        return 2
    report = Report()
    findings = check_evidence(report, options, project_dir)
    everyone = set()
    for source in load_sources(project_dir):
        if source.get("status") == "read":
            everyone |= participants(source)
    people = load_people(project_dir)
    for path in text_files(os.path.join(project_dir, "evidence"), "private"):
        check_personal(report, project_dir, path, people)
    for path in text_files(artefacts, "previous"):
        check_personal(report, project_dir, path, people)
        check_artefact(report, project_dir, path, findings, everyone)
    return report.show()


def project_folder(options):
    return os.path.join(options.root, ".singularskills", "research", options.project)


def main(arguments):
    parser = argparse.ArgumentParser(prog="evidence.py")
    commands = parser.add_subparsers(dest="command", required=True)
    files = commands.add_parser("files")
    files.add_argument("project")
    files.add_argument("paths", nargs="+")
    files.set_defaults(run=command_files)
    text = commands.add_parser("text")
    text.add_argument("file")
    text.set_defaults(run=command_text)
    menu = commands.add_parser("menu")
    menu.add_argument("project")
    here = os.path.dirname(os.path.abspath(__file__))
    menu.add_argument("--catalogue", default=os.path.join(here, "artefact-catalogue.md"))
    menu.set_defaults(run=command_menu)
    check = commands.add_parser("check")
    check.add_argument("project")
    check.set_defaults(run=command_check)
    for command in commands.choices.values():
        command.add_argument("--root", default=".")
    options = parser.parse_args(arguments)
    return options.run(options)


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
