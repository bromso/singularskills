#!/usr/bin/env python3
"""Reads study files and checks research evidence. Standard library only, no network.

  evidence.py files <project> <path>...   list files, with checksums and what is new or changed
  evidence.py text <file>                 print a file's readable text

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
    for command in commands.choices.values():
        command.add_argument("--root", default=".")
    options = parser.parse_args(arguments)
    return options.run(options)


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
