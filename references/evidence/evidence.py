#!/usr/bin/env python3
"""Reads a project's files and checks its evidence. Standard library only, no network.

  evidence.py files <project> <path>...   list files, with checksums and what is new or changed
  evidence.py keep <project> <path>...    keep a dated copy of each file that is new or changed
  evidence.py text <file>                 print a file's readable text
  evidence.py menu <project>              print which artefacts the evidence is enough for
  evidence.py show <artefact>             print an artefact's template, the team's own first
  evidence.py check <project>             check quotes, citations, counts and names

Paths are relative to --root, the folder that holds .singularskills/ (default: here).
It reports. It never edits a file you give it; keep writes copies. It refuses files of other private domains. What its domain declares is in ../domain.json.
"""
import argparse
import csv
import datetime
import json
import os
import re
import shutil
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
# The skill's references/: domain.json, artefact-catalogue.md and, in a create skill, artefacts/.
REFERENCES = os.path.dirname(HERE)
sys.dont_write_bytecode = True  # Leave no __pycache__ in the installed skill.
sys.path.insert(0, HERE)
from reading import (  # noqa: E402
    COPY_ONLY,
    DATE_OR_TIME, EMAIL, PARTICLES, PHONE, QUOTE_MARKS, Unreadable,
    decode, forms, name_hit, quote_in, read_file, read_text, sha256, squeeze,
)

NONE = "–"


class BadTable(Exception):
    """An evidence file without the columns this script reads."""


class Incomplete(Exception):
    """This copy of the script lacks a file it is bundled with."""


def bundled(path, kind):
    """The JSON file at `path` below the skill's references/, a `kind`; raises Incomplete."""
    path = os.path.join(REFERENCES, path)
    try:
        value = json.loads(read_file(path))
        if not isinstance(value, kind):
            raise TypeError
        return value
    except (OSError, ValueError, TypeError) as error:
        raise Incomplete("cannot read %s (%s)" % (path, type(error).__name__))


def load_domain():
    """What the domain declares: its name, kinds, groups and units (see domains.ts)."""
    return dict({"copies": False, "kinds": [], "groups": {}, "units": {}}, **bundled("domain.json", dict))


# --- What it refuses to read -----------------------------------------------------------------

STORE = ".singularskills"
# Google Drive shows a shared folder through a link into the second of these.
NOT_HIDDEN = (STORE, ".shortcut-targets-by-id")


class Private(Unreadable):
    """A file of another domain that keeps its files to itself."""


class Hidden(Unreadable):
    """A file where programs keep sign-ins and settings."""


def plain(name):
    """`name` as a disk that ignores case and letter forms may take it."""
    return unicodedata.normalize("NFKC", unicodedata.normalize("NFKC", name).casefold())


def lies_in(path, folder):
    """Whether `path` is `folder` or below it, asking the disk, so that spelling does not matter."""
    try:
        target = os.stat(folder)
    except OSError:
        return False
    while True:
        try:
            if os.path.samestat(os.stat(path), target):
                return True
        except OSError:
            pass  # A file or folder that is not there; the one above it may be.
        parent = os.path.dirname(path)
        if parent == path:
            return False
        path = parent


def refuse_private(path, options):
    """Raises Private when `path`, as given or as resolved, lies in another private domain."""
    given, real = os.path.abspath(path), os.path.realpath(path)
    named = set()
    for whole in (given, real):
        parts = [plain(part) for part in whole.split(os.sep)]
        named.update(domain for folder, domain in zip(parts, parts[1:]) if folder == STORE)
    for domain in options.private:
        if domain == options.domain["domain"]:
            continue
        # The store, or the domain's folder in it, may be a link to a folder with another name.
        folders = [os.path.join(root, STORE, domain) for root in (".", options.root)]
        if domain in named or any(lies_in(real, folder) for folder in folders):
            raise Private("%s is private: only its own skills read it" % domain)


def refuse(path, options):
    """Raises Private or Hidden for what no source may be: a private domain's file, or a hidden
    one outside the folder this runs in."""
    refuse_private(path, options)
    for whole in (os.path.abspath(path), os.path.realpath(path)):
        parts = [part for part in whole.split(os.sep) if part.startswith(".")]
        if any(plain(part) not in NOT_HIDDEN for part in parts) and not lies_in(whole, "."):
            raise Hidden("it is hidden, or in a hidden folder, outside this project")


def read_source(path, options):
    """`read_text` of a file the user named."""
    refuse(path, options)
    return read_text(path)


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


def read_csv(path):
    if not os.path.isfile(path):
        return []
    rows = csv.reader(read_file(path).splitlines(), skipinitialspace=True)
    header = [name.strip().lower() for name in next(rows, [])]
    return [dict(zip(header, (value.strip() for value in row))) for row in rows]


def table_of(path, name, columns):
    """The rows of the table in an evidence file; raises BadTable when a column is missing."""
    rows = parse_table(read_file(path))
    for column in columns:
        if rows and column.lower() not in rows[0]:
            raise BadTable("%s has no column %s" % (name, column))
    return rows


def load_sources(options):
    """Rows of evidence/sources.md, with `path`: the file, looked up in private/ when hidden."""
    evidence = os.path.join(project_folder(options), "evidence")
    path = os.path.join(evidence, "sources.md")
    if not os.path.isfile(path):
        return []
    private = {
        row.get("source"): row.get("path")
        for row in read_csv(os.path.join(evidence, "private", "files.csv"))
    }
    columns = ["Source", "Kind", "File", "Status", "SHA-256"]
    if {"participants", "answers"} & set(options.domain["units"]):
        columns.append("People")
    rows = table_of(path, "evidence/sources.md", columns)
    for row in rows:
        row["status"], row["kind"] = row["status"].lower(), row["kind"].lower()
        name = row["file"].strip("`")
        row["path"] = private.get(row.get("source")) if name == "private" else name
    return rows


# --- Checks ----------------------------------------------------------------------------------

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


def participants(row):
    return set(re.findall(r"\bP\d+\b", row.get("people", "")))


def load_people(project_dir):
    """[(participant, [name…])]: full names, other names and their parts of 3 letters or more."""
    people = []
    for row in read_csv(os.path.join(project_dir, "evidence", "private", "people.csv")):
        full = [row.get("name") or ""] + (row.get("other_names") or "").split(";")
        full = [unicodedata.normalize("NFC", name.strip()) for name in full if name.strip()]
        parts = {part for name in full for part in re.split(r"[\s-]+", name)}
        parts = {part for part in parts if len(part) >= 3 and part.lower() not in PARTICLES}
        names = sorted(set(full) | parts)
        if names:
            people.append((row.get("participant") or "?", names))
    return people


def check_personal(report, project_dir, path, people):
    name = os.path.relpath(path, project_dir).replace(os.sep, "/")
    in_scripts = "/scripts/" in name
    any_case = name.endswith("sources.md")
    for number, line in enumerate(unicodedata.normalize("NFC", read_file(path)).splitlines(), 1):
        at = "%s:%d" % (name, number)
        if EMAIL.search(line):
            report.add("error", "%s: holds an email address" % at)
        row = cells(line) if line.lstrip().startswith("|") else []
        if not in_scripts and "number" not in row:
            for match in PHONE.finditer(DATE_OR_TIME.sub(" x ", line)):
                if len(re.sub(r"\D", "", match.group())) >= 9:
                    report.add("error", "%s: holds a phone number" % at)
        for participant, names in people:
            hits = {name_hit(n, line, any_case) for n in names}
            if "sure" in hits:
                report.add("error", "%s: holds a participant's name (%s)" % (at, participant))
            elif "maybe" in hits:
                report.add("not checked", "%s: may be a participant's name (%s)" % (at, participant))


def source_texts(report, options, source):
    """The source's text ready for matching, or None (reported) when it cannot be compared."""
    number = source["source"]
    path = os.path.join(options.root, source["path"]) if source["path"] else None
    try:
        if path:
            refuse(path, options)
    except Unreadable as error:
        report.add("not checked", "%s: quotes not compared (%s)" % (number, error))
        return None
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
    return forms(path, text)


def check_strays(report, name, path, rows, prefix):
    """Reports numbered rows that a blank line or a second table hides from the script."""
    read = {row["line"] for row in rows}
    for number, line in enumerate(read_file(path).splitlines(), 1):
        match = re.match(r"^\s*\|\s*(%s\d+)\s*\|" % prefix, line)
        if match and number not in read:
            report.add("error", "%s:%d: %s stands outside the table" % (name, number, match.group(1)))


def check_findings(report, source, path, name, texts, findings):
    """Checks one findings file and adds its rows to `findings`."""
    number = source["source"]
    rows = table_of(path, name, ("Finding", "Status", "Participant", "Type", "Text"))
    check_strays(report, name, path, rows, "F")
    if not rows:
        report.add("not checked", "%s has no findings (%s)" % (number, name))
    for row in rows:
        finding, at = row["finding"], "%s:%d" % (name, row["line"])
        row["type"], row["status"] = row["type"].lower(), row["status"].lower()
        if finding in findings:
            report.add("error", "%s: %s is used twice" % (at, finding))
            continue
        findings[finding] = row
        for key, known in (("type", TYPES), ("status", ("current", "superseded"))):
            if row[key] not in known:
                report.add("error", '%s: %s has the %s "%s"; use %s' % (at, finding, key, row[key], " or ".join(known)))
        if row["type"] != "quote" or row["status"] == "superseded" or texts is None:
            continue
        if not quote_in(row["text"], texts):
            report.add("error", "%s: %s is not in %s" % (at, finding, number))


def check_evidence(report, options, project_dir):
    """Checks sources and findings; returns the findings by number."""
    findings = {}
    sources = load_sources(options)
    listed = os.path.join(project_dir, "evidence", "sources.md")
    if sources:
        check_strays(report, "evidence/sources.md", listed, sources, "S")
    for source in sources:
        number = source["source"]
        if source["status"].startswith("not read"):
            continue
        if source["status"] != "read":
            report.add("error", '%s has the status "%s"; use read or not read' % (number, source["status"]))
            continue
        name = "evidence/findings/%s.md" % number
        path = os.path.join(project_dir, name)
        if not os.path.isfile(path):
            report.add("error", "%s has no findings file (%s)" % (number, name))
            continue
        check_findings(report, source, path, name, source_texts(report, options, source), findings)
    folder = os.path.join(project_dir, "evidence", "findings")
    known = {"%s.md" % source["source"] for source in sources}
    for name in sorted(os.listdir(folder)) if os.path.isdir(folder) else []:
        if name.endswith(".md") and name not in known:
            report.add("error", "evidence/findings/%s has no row in sources.md" % name)
    return findings


TYPES = ("quote", "observation", "number")
# Findings, and sources for facts about the study itself.
CITATION = re.compile(r"\[([FS]\d+(?:\s*,\s*[FS]\d+)*)\]")
# The fixed phrases of an artefact, in English and Swedish.
COUNT = re.compile(r"\b(\d+) (?:of|av) (\d+) (?:participants|deltagare|deltagarna)\b", re.IGNORECASE)
MARKED = re.compile(r"\((?:assumption|antagande)\)|\b(?:no evidence|inga belägg)\b", re.IGNORECASE)
RESTS_ON = re.compile(r"^>\s*\*\*(?:Rests on|Bygger på):\*\*", re.IGNORECASE)
QUOTED = re.compile(r'"([^"]+)"')
UNCHECKED_SECTIONS = {"decisions", "open questions", "beslut", "öppna frågor"}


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
    """[line, text, is heading] of each heading, paragraph, bullet and table body row."""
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
            found.append([number, stripped.lstrip("# "), True])
            continue
        if stripped.startswith(">") and open_unit:
            stripped = stripped.lstrip("> ")
        if skipped or not stripped or re.match(r"^(-{3,}|\*{3,})$", stripped):
            open_unit = header = False
            continue
        if stripped.startswith("|"):
            # The first row of a table is its header, the second its rule.
            if header and not all(re.match(r"^:?-+:?$", cell) for cell in cells(line)):
                found.append([number, stripped, False])
            header, open_unit = True, False
            continue
        header = False
        if open_unit and not re.match(r"^\s*([-*+]|\d+[.)])\s", line):
            found[-1][1] += " " + stripped
        else:
            found.append([number, stripped, False])
            open_unit = True
    return found, fenced


def is_label(unit):
    """A line that only introduces what follows: `**Goals**`, `What they do:`."""
    return unit.endswith((":", ":**")) or re.match(r"^\*\*[^*]+\*\*$", unit) is not None


def quote_matches(quote, text):
    pieces = [piece.strip(" .,;!?") for piece in re.split(r"\[?(?:…|\.\.\.)\]?", squeeze(quote))]
    pattern = ".*?".join(re.escape(piece) for piece in pieces if piece)
    return re.search(pattern, squeeze(text), re.DOTALL) is not None


def check_artefact(report, project_dir, path, findings, sources, everyone):
    name = os.path.relpath(path, project_dir).replace(os.sep, "/")
    text = read_file(path)
    keys, start = frontmatter(text)
    if keys.get("basis") == "planning":
        return
    found, unclosed = units(text, start)
    if unclosed:
        report.add("error", "%s: a code block is never closed, so what follows it is not checked" % name)
    for number, unit, heading in found:
        if RESTS_ON.match(unit):
            continue
        at = "%s:%d" % (name, number)
        needs_citation = not heading and not is_label(unit)
        unit = unit.replace("*", "").translate(QUOTE_MARKS)
        cited = [c for group in CITATION.findall(unit) for c in re.split(r"\s*,\s*", group)]
        for citation in cited:
            if citation not in findings and citation not in sources:
                report.add("error", "%s: %s does not exist" % (at, citation))
            elif findings.get(citation, {}).get("status") == "superseded":
                report.add("out of date", "%s cites %s, which was replaced" % (name, citation))
        if needs_citation and not cited and not MARKED.search(unit):
            report.add("error", "%s: no finding cited, and not marked (assumption)" % at)
        known = {f: findings[f] for f in cited if f in findings}
        for quote in QUOTED.findall(unit):
            if len(quote.split()) >= 3:
                check_quote(report, at, quote, known, cited, needs_citation, findings)
        people = set()
        for finding in known.values():
            people.update(re.findall(r"\bP\d+\b", finding["participant"]))
        for some, total in COUNT.findall(unit):
            if int(total) != len(everyone):
                report.add("error", "%s: says of %s, but the study has %d participants" % (at, total, len(everyone)))
            elif known and len(people) < int(some):
                report.add("error", "%s: cites %d participant%s, not %s" % (at, len(people), "" if len(people) == 1 else "s", some))


def check_quote(report, at, quote, known, cited, needs_citation, findings):
    """Checks one quotation: in what its line cites, or anywhere for a heading without citation."""
    if not cited:
        if needs_citation:
            report.add("error", "%s: quote has no finding" % at)
        elif not any(f["type"] == "quote" and quote_matches(quote, f["text"]) for f in findings.values()):
            report.add("error", "%s: quote is not in the evidence" % at)
        return
    if any(f["status"] == "superseded" for f in known.values()):
        return
    types = {f["type"]: number for number, f in known.items() if quote_matches(quote, f["text"])}
    if "quote" in types:
        return
    if "observation" in types:
        report.add("error", "%s: %s is not a quote; write it without quotation marks" % (at, types["observation"]))
    elif known and "number" not in types:
        report.add("error", "%s: quote does not match %s" % (at, ", ".join(known)))


def text_files(folder, skip):
    for current, folders, names in os.walk(folder):
        folders[:] = sorted(name for name in folders if name != skip)
        for name in sorted(names):
            if os.path.splitext(name)[1] in (".md", ".py", ".csv", ".json", ".txt", ".sh"):
                yield os.path.join(current, name)


# --- The menu --------------------------------------------------------------------------------


def words(value):
    return [word.strip() for word in value.split(",") if word.strip() and word.strip() != NONE]


def load_catalogue(path):
    return [
        {
            "slug": row["slug"],
            "title": row["title"],
            "names": [row["slug"], row["title"]] + words(row.get("aliases", "")),
            "group": row["group"],
            "any": words(row["needs one of"]),
            "all": words(row["needs all of"]),
            "safer": {k: int(n) for k, n in (item.split() for item in words(row["safer from"]))},
        }
        for row in parse_table(read_file(path))
    ]


def team_template(path, domain):
    """A team's own template, read as catalogue entry; raises ValueError with what is wrong."""
    lines = read_file(path).splitlines()
    if not lines or lines[0].strip() != "---" or "---" not in [l.strip() for l in lines[1:]]:
        raise ValueError("no frontmatter")
    entry = {"any": [], "all": [], "safer": {}, "aliases": [], "path": path}
    parent = items = None
    for line in lines[1:]:
        if line.strip() == "---":
            break
        item = re.match(r"^\s*-\s+(.*?)\s*(?:\s#.*)?$", line)
        if item and items is not None:
            items.append(item.group(1).strip("\"'"))
            continue
        match = re.match(r"^(\s*)([\w-]+):\s*(.*?)\s*(?:\s#.*)?$", line)
        if not match:
            continue
        indent, key, value = match.groups()
        value, items = value.strip("\"'"), None
        if not indent:
            parent = key
            if key in ("slug", "title", "group"):
                entry[key] = value
            elif key == "aliases":
                entry[key] = items = [name.strip("\"'") for name in words(value.strip("[]"))]
        elif parent == "needs" and key in ("any", "all"):
            entry[key] = items = words(value.strip("[]"))
        elif parent == "safer-from" and key in domain["units"] and value.isdigit():
            entry["safer"][key] = int(value)
    if entry.get("slug") != os.path.splitext(os.path.basename(path))[0]:
        raise ValueError("slug is not the file name")
    if not entry.get("title"):
        raise ValueError("no title")
    if entry.get("group") not in domain["groups"]:
        raise ValueError('unknown group "%s"' % entry.get("group", ""))
    for kind in entry["any"] + entry["all"]:
        if kind not in domain["kinds"]:
            raise ValueError('unknown kind "%s"' % kind)
    entry["names"] = [entry["slug"], entry["title"]] + entry["aliases"]
    return entry


# Where research kept a team's templates before each domain had a folder of its own.
OLD_TEMPLATES = "research"


def load_entries(options):
    """The artefacts by slug, the team's own first and in place of the pack's; and what is wrong."""
    pack = {entry["slug"]: entry for entry in load_catalogue(options.catalogue)}
    team, problems, domain = {}, [], options.domain["domain"]
    for folder in (["templates"] if domain == OLD_TEMPLATES else []) + ["templates/%s" % domain]:
        path = os.path.join(options.root, STORE, folder)
        for name in sorted(os.listdir(path)) if os.path.isdir(path) else []:
            if not name.endswith(".md") or name.startswith("."):
                continue
            try:
                entry = team_template(os.path.join(path, name), options.domain)
                team[entry["slug"]] = dict(entry, file="%s/%s" % (folder, name))
            except ValueError as error:
                problems.append("not checked: %s/%s: %s" % (folder, name, error))
            except OSError:
                problems.append("not checked: %s/%s: cannot be read" % (folder, name))
    for slug, entry in team.items():
        # The other names of the artefact it replaces still find it.
        entry["names"] += pack.pop(slug, {}).get("names", [])
    return dict(team, **pack), problems


def same_name(name):
    """`name` as two names are compared. MUST agree with `sameName` in artefacts.ts."""
    return re.sub(r"[\s-]+", " ", unicodedata.normalize("NFC", name).lower()).strip()


def status_of(entry, kinds, have, units):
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
        "%d %s; %d or more is safer" % (have[key], units[key][have[key] != 1], least)
        for key, least in entry["safer"].items()
        if have[key] < least
    ]
    return ("Thin", "; ".join(short)) if short else ("Ready", "")


# --- Commands --------------------------------------------------------------------------------


def walk(root, paths, links=False):
    """The files in `paths`; with `links`, also the linked folders, which are not followed."""
    found = set()
    for path in paths:
        full = os.path.join(root, os.path.expanduser(path))
        if os.path.isdir(full):
            for folder, folders, names in os.walk(full):
                folders[:] = [name for name in folders if not name.startswith(".")]
                linked = [os.path.join(folder, name) for name in folders] if links else []
                found.update(path for path in linked if os.path.islink(path))
                found.update(os.path.join(folder, n) for n in names if not n.startswith("."))
        else:
            found.add(full)
    return sorted(found)


def shown(root, path):
    """`path` as sources.md writes it: from the project root when inside it, else absolute."""
    path = unicodedata.normalize("NFC", os.path.abspath(path))
    try:
        relative = os.path.relpath(path, unicodedata.normalize("NFC", os.path.abspath(root)))
    except ValueError:  # Another drive, on Windows.
        return path
    return path if relative.startswith("..") else relative.replace(os.sep, "/")


def command_files(options):
    sources = load_sources(options)
    for path in walk(options.root, options.paths):
        name = shown(options.root, path)
        source = next(
            (s for s in sources if s["path"] and shown(options.root, os.path.join(options.root, s["path"])) == name),
            None,
        )
        state, digest = "new", NONE
        try:
            refuse(path, options)
            digest = sha256(path)
            read_text(path)
        except OSError:
            state = "unreadable"
        except Private:
            state = "private"
        except Hidden:
            state = "hidden"
        except Unreadable as error:
            state = "new" if error.agent_reads else "unreadable"
        if source and state == "new":
            state = "known" if source.get("sha-256") == digest else "changed"
        print("\t".join([state, source["source"] if source else NONE, digest, name]))
    return 0


COPY = re.compile(r"(\d{4}-\d\d-\d\d)(?:-(\d+))?$")


def copies_in(folder):
    """The names of the dated folders in `folder`, newest first."""
    names = os.listdir(folder) if os.path.isdir(folder) else []
    dated = [(match.group(1), int(match.group(2) or 1), match.group()) for match in map(COPY.match, names) if match]
    return [name for *_, name in sorted(dated, reverse=True)]


def command_keep(options):
    if not options.domain["copies"]:
        print("%s keeps no copies" % options.domain["domain"], file=sys.stderr)
        return 2
    evidence = os.path.join(project_folder(options), "evidence")
    copies = os.path.join(evidence, "copies")
    earlier = copies_in(copies)
    today = str(datetime.date.today())
    number = max([int(COPY.match(name).group(2) or 1) for name in earlier if name.startswith(today)], default=0) + 1
    folder = today if number == 1 else "%s-%d" % (today, number)
    ignore_in_git(evidence)
    for path in walk(options.root, options.paths, links=True):
        if lies_in(path, evidence):
            continue
        name, state, digest, before = shown(options.root, path), "kept", NONE, NONE
        try:
            refuse(path, options)
            digest = sha256(path)
            read_text(path)
        except Private:
            state = "private"
        except Hidden:
            state = "hidden"
        except OSError:
            state = "unreadable"
        except Unreadable as error:
            worth = error.agent_reads or os.path.splitext(path)[1].lower() in COPY_ONLY
            state = "kept" if worth else "unreadable"
        if state == "kept":
            inside = os.path.splitdrive(name)[1].lstrip("/\\")
            held = [folder] + earlier
            before = next((n for n in held if os.path.isfile(os.path.join(copies, n, inside))), NONE)
            if before != NONE and sha256(os.path.join(copies, before, inside)) == digest:
                state = "known"
            else:
                try:
                    keep_copy(path, os.path.join(copies, folder, inside))
                except OSError as error:
                    state = "unreadable"
                    print("no copy of %s: %s" % (name, error.strerror or error), file=sys.stderr)
        print("\t".join([state, folder if state == "kept" else NONE, before, digest, name]))
    return 0


def ignore_in_git(evidence):
    """Keeps the evidence folder out of git, unless the team has a rule of its own there."""
    os.makedirs(evidence, exist_ok=True)
    ignore = os.path.join(evidence, ".gitignore")
    if not os.path.exists(ignore):
        with open(ignore, "w", encoding="utf-8") as handle:
            handle.write("*\n")


def keep_copy(path, target):
    """Copies `path` to `target`, which exists only once the copy is whole."""
    os.makedirs(os.path.dirname(target), exist_ok=True)
    part = target + ".part"
    try:
        shutil.copyfile(path, part)
        os.replace(part, target)
    finally:
        if os.path.exists(part):
            os.remove(part)


def command_text(options):
    try:
        print(read_source(os.path.join(options.root, options.file), options))
    except Unreadable as error:
        print("cannot read: %s" % error, file=sys.stderr)
        return 1
    return 0


def command_menu(options):
    entries, problems = load_entries(options)
    read = [s for s in load_sources(options) if s.get("status") == "read"]
    people, answers = set(), 0
    for source in read:
        people |= participants(source)
        counted = re.match(r"(\d[\d ,.]*) ", source.get("people", "") + " ")
        if counted:
            answers = max(answers, int(re.sub(r"\D", "", counted.group(1))))
    kinds = {source.get("kind") for source in read}
    have = {"participants": len(people), "answers": answers, "kinds": len(kinds)}
    groups = list(options.domain["groups"])
    lines = {"Ready": [], "Thin": [], "Not yet": [], "Any time": []}
    for entry in sorted(entries.values(), key=lambda e: (groups.index(e["group"]), e["title"].lower())):
        status, why = status_of(entry, kinds, have, options.domain["units"])
        lines[status].append("%s (%s)" % (entry["title"], why) if why else entry["title"])
    for status, titles in lines.items():
        if status in ("Ready", "Any time"):
            titles = [", ".join(titles)] if titles else []
        for at, title in enumerate(titles):
            print("%-10s%s" % ("" if at else status, title))
    for problem in problems:
        print(problem)
    return 0


def command_show(options):
    asked = " ".join(options.artefact)
    entries, problems = load_entries(options)
    for problem in problems:
        print(problem, file=sys.stderr)
    found = []
    for entry in entries.values():
        path = entry.get("path") or os.path.join(REFERENCES, "artefacts", entry["slug"] + ".md")
        names = [same_name(name) for name in entry["names"]]
        if same_name(asked) in names and os.path.isfile(path):
            # The team's own first; of those its slug, its title, another name; the old folder last.
            old = os.path.dirname(entry.get("file", "")) == "templates"
            found.append((not entry.get("file"), min(names.index(same_name(asked)), 2), old, len(found), path, entry))
    if found:
        others = sorted(entry["file"] for *_, entry in sorted(found)[1:] if entry.get("file"))
        if others:
            print('"%s" is also a name of %s' % (asked, ", ".join(others)), file=sys.stderr)
        print(read_file(sorted(found)[0][4]), end="")
        return 0
    for row in parse_table(read_file(os.path.join(HERE, "artefact-index.md"))):
        if same_name(asked) in map(same_name, [row["slug"], row["title"]] + words(row["other names"])):
            print("%s is made by %s %s" % (row["title"], row["command"], row["slug"]), file=sys.stderr)
            return 1
    print('no artefact is called "%s"; there are:' % asked, file=sys.stderr)
    for entry in entries.values():
        print("  " + ", ".join(dict.fromkeys(entry["names"])), file=sys.stderr)
    return 1


def command_check(options):
    project_dir = project_folder(options)
    artefacts = os.path.join(project_dir, "artefacts")
    if not load_sources(options) and not os.path.isdir(artefacts):
        print("%s has no evidence yet" % options.project, file=sys.stderr)
        return 2
    report = Report()
    findings = check_evidence(report, options, project_dir)
    everyone = set()
    sources = load_sources(options)
    for source in sources:
        if source["status"] == "read":
            everyone |= participants(source)
    people = load_people(project_dir)
    if everyone and not people:
        report.add("not checked", "participants' names: evidence/private/people.csv is missing or holds none")
    for path in text_files(os.path.join(project_dir, "evidence"), "private"):
        check_personal(report, project_dir, path, people)
    for path in text_files(artefacts, "previous"):
        check_personal(report, project_dir, path, people)
        check_artefact(report, project_dir, path, findings, {s["source"] for s in sources}, everyone)
    return report.show()


def project_folder(options):
    return os.path.join(options.root, STORE, options.domain["domain"], options.project)


def main(arguments):
    parser = argparse.ArgumentParser(prog="evidence.py")
    commands = parser.add_subparsers(dest="command", required=True)
    files = commands.add_parser("files")
    files.add_argument("project")
    files.add_argument("paths", nargs="+")
    files.set_defaults(run=command_files)
    keep = commands.add_parser("keep")
    keep.add_argument("project")
    keep.add_argument("paths", nargs="+")
    keep.set_defaults(run=command_keep)
    text = commands.add_parser("text")
    text.add_argument("file")
    text.set_defaults(run=command_text)
    menu = commands.add_parser("menu")
    menu.add_argument("project")
    catalogue = os.path.join(REFERENCES, "artefact-catalogue.md")
    menu.add_argument("--catalogue", default=catalogue)
    menu.set_defaults(run=command_menu)
    show = commands.add_parser("show")
    show.add_argument("artefact", nargs="+")
    show.set_defaults(run=command_show, catalogue=catalogue)
    check = commands.add_parser("check")
    check.add_argument("project")
    check.set_defaults(run=command_check)
    for command in commands.choices.values():
        command.add_argument("--root", default=".")
    options = parser.parse_args(arguments)
    project = getattr(options, "project", None)
    if project is not None and (project.strip() in ("", ".", "..") or re.search(r"[\\/]", project)):
        print("not a project name: %s" % project, file=sys.stderr)
        return 2
    try:
        options.domain = load_domain()
        options.private = bundled(os.path.join("evidence", "private-domains.json"), list)
        if project is not None:
            refuse_private(project_folder(options), options)
        return options.run(options)
    except Private as error:
        print("cannot read: %s" % error, file=sys.stderr)
        return 2
    except (BadTable, Incomplete) as error:
        print(error, file=sys.stderr)
        return 2


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
