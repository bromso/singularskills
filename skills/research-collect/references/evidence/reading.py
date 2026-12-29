"""Reads files, matches quotes and spots personal details. Standard library only, no network.

Shared by every script of the evidence engine; it knows no domain and no folder layout.
"""
import datetime
import hashlib
import json
import os
import posixpath
import re
import unicodedata
import zipfile
import zlib
import xml.etree.ElementTree as ElementTree

PLAIN = {".txt", ".md", ".csv", ".tsv", ".json", ".vtt", ".srt"}
# Formats the agent opens itself: this script cannot check quotes from them.
AGENT_READS = {".pdf", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".html", ".htm"}
# Documents this script cannot read, but which are worth a copy before they are overwritten.
COPY_ONLY = {
    ".doc", ".eml", ".ics", ".log", ".mpp", ".msg", ".odp", ".ods", ".odt", ".ppt", ".pptx",
    ".rtf", ".xls", ".xlsb", ".xlsm", ".xml", ".yaml", ".yml",
}


class Unreadable(Exception):
    """A file this script cannot turn into text; `agent_reads` when the agent can."""

    def __init__(self, reason, agent_reads=False):
        super().__init__(reason)
        self.agent_reads = agent_reads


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


def dates_in(archive):
    """What each cell style shows: `date`, `clock`, `elapsed` (hours that go on past 24) or ``."""
    if "xl/styles.xml" not in archive.namelist():
        return []
    styles = ElementTree.fromstring(archive.read("xl/styles.xml"))
    codes = {n.get("numFmtId"): n.get("formatCode") or "" for n in styles.iter() if local(n) == "numFmt"}
    found = []
    for group in styles:
        for style in group if local(group) == "cellXfs" else ():
            number = int(style.get("numFmtId") or 0)
            code = re.sub(r'"[^"]*"|[\\_*].', "", codes.get(str(number), "")).lower()
            elapsed = number == 46 or re.search(r"\[(h+|m+|s+)\]", code)
            # What is left are the code's letters, without colours and languages.
            code = re.sub(r"\[[^\]]*\]", "", code)
            if elapsed:
                found.append("elapsed")
            elif 14 <= number <= 17 or number == 22 or re.search("[yd]", code):
                found.append("date")
            elif 18 <= number <= 21 or number in (45, 47) or re.search("[hs]", code):
                found.append("clock")
            else:
                found.append("")
    return found


def as_date(value, from_1904, shows):
    """An Excel day number as `2026-12-18`, `2026-12-18 12:00` or `12:00`; else as it was."""
    try:
        seconds = round(float(value) * 86400)
        if seconds < 0:
            return value
        day, rest = divmod(seconds, 86400)
        # Excel's first day is 1, and it counts a 29 February 1900 that never was.
        start = datetime.date(1904, 1, 1) if from_1904 else datetime.date(1899, 12, 30 if day >= 60 else 31)
        date = start + datetime.timedelta(days=day)
    except (ValueError, OverflowError):
        return value
    # A year or more in a cell that shows a clock is a whole date with its day left out.
    only_time = shows == "elapsed" or (shows == "clock" and day < 366)
    hours = rest // 3600 + (day * 24 if only_time else 0)
    time = "%02d:%02d" % (hours, rest % 3600 // 60)
    if rest % 60:
        time += ":%02d" % (rest % 60)
    if only_time:
        return time
    return "%s %s" % (date, time) if rest else str(date)


def sheets_in(archive):
    """([(name, file)] in the workbook's order, whether its days count from 1904)."""
    names = archive.namelist()
    files = [name for name in names if re.match(r"xl/worksheets/sheet\d+\.xml$", name)]
    files.sort(key=lambda name: int(re.search(r"\d+", name).group()))
    if "xl/workbook.xml" not in names or "xl/_rels/workbook.xml.rels" not in names:
        return [("", name) for name in files], False
    targets = {
        node.get("Id"): posixpath.normpath(posixpath.join("/xl", node.get("Target") or "")).lstrip("/")
        for node in ElementTree.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
    }
    sheets, from_1904 = [], False
    for node in ElementTree.fromstring(archive.read("xl/workbook.xml")).iter():
        if local(node) == "workbookPr":
            from_1904 = node.get("date1904") in ("1", "true")
        elif local(node) == "sheet":
            relation = next((v for k, v in node.attrib.items() if k.endswith("}id")), None)
            if targets.get(relation) in files:
                sheets.append((node.get("name") or "", targets[relation]))
    listed = {name for _, name in sheets}
    return sheets + [("", name) for name in files if name not in listed], from_1904


def xlsx_text(archive):
    names = archive.namelist()
    shared = []
    if "xl/sharedStrings.xml" in names:
        table = ElementTree.fromstring(archive.read("xl/sharedStrings.xml"))
        shared = [all_text(item) for item in table if local(item) == "si"]
    styles = dates_in(archive)
    sheets, from_1904 = sheets_in(archive)
    lines = []
    for title, name in sheets:
        if title and len(sheets) > 1:
            lines.append("# " + title)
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
                elif value and cell.get("t", "n") == "n":
                    style = int(cell.get("s") or 0)
                    shows = styles[style] if style < len(styles) else ""
                    if shows:
                        value = as_date(value, from_1904, shows)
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
    except (OSError, KeyError, ValueError, IndexError, zipfile.BadZipFile, zlib.error) as error:
        raise Unreadable("the file is damaged or locked (%s)" % type(error).__name__)
    except ElementTree.ParseError:
        raise Unreadable("the file is damaged or locked (ParseError)")
    if not text.strip():
        raise Unreadable("the file is empty")
    return text


CUE_TIME = re.compile(r"^\s*(\d+:)?\d{1,2}:\d{2}[.,]\d{3}\s*-->.*$")
CUE_RANGE = re.compile(r"^\s*\[[\d:.,]+\s*-->\s*[\d:.,]+\]")
SPEAKER = re.compile(r"^\s*[^\s:][^:\n]{0,30}:\s+")
STAMP = re.compile(r"[\[(]?\b\d{1,2}:\d{2}(:\d{2})?\b[\])]?")
QUOTE_MARKS = {ord(c): '"' for c in "“”„«»"}
QUOTE_MARKS.update({ord(c): "'" for c in "‘’‚"})


def squeeze(text):
    """Case, quotation-mark style, letter composition, emphasis and white space made equal."""
    text = unicodedata.normalize("NFKC", text).translate(QUOTE_MARKS)
    text = re.sub(r"\*+|__", "", text)
    return re.sub(r"\s+", " ", text).strip().lower()


def normalise(text, stamps=False):
    """`squeeze`, after dropping subtitle cues, speaker labels and, unless `stamps`, times."""
    kept = []
    lines = text.splitlines()
    for number, line in enumerate(lines):
        following = lines[number + 1] if number + 1 < len(lines) else ""
        # The line above a cue's times is its number or name.
        if CUE_TIME.match(line) or CUE_TIME.match(following) or re.match(r"^\s*(WEBVTT.*|\d+)\s*$", line):
            continue
        line = CUE_RANGE.sub("", re.sub(r"</?v[^>]*>", "", line))
        if not stamps:
            line = STAMP.sub(" ", line)
        kept.append(SPEAKER.sub("", line))
    return squeeze("\n".join(kept))


def strings_in(value):
    """Every string inside parsed JSON."""
    if isinstance(value, str):
        yield value
    elif isinstance(value, (list, dict)):
        for item in value.values() if isinstance(value, dict) else value:
            yield from strings_in(item)


def forms(path, text):
    """The ways a quote may stand in a source: each is searched."""
    extension = os.path.splitext(path)[1].lower()
    found = [normalise(text), normalise(text, stamps=True), squeeze(text)]
    if extension in (".csv", ".tsv"):
        found.append(squeeze(text.replace('""', '"')))
    elif extension == ".json":
        try:
            found.append(squeeze("\n".join(strings_in(json.loads(text)))))
        except ValueError:
            pass
    return found


def sha256(path):
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for block in iter(lambda: handle.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


def read_file(path):
    with open(path, "rb") as handle:
        return decode(handle.read())


# --- Quotes and personal details -------------------------------------------------------------

PLACEHOLDER = re.compile(r"<[^\W\d_][\w -]*>")
EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.-]+")
PHONE = re.compile(r"(?<![\w.,])\+?\(?\d[\d ()-]{7,}\d(?!\w)")
DATE_OR_TIME = re.compile(
    r"\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}:\d{2}(:\d{2})?\b"
    r"|\b20\d{6}([-_ T]?\d{6})?\b|\b(19|20)\d{2}([ ,]+(19|20)\d{2})+\b"
)
# Small words inside surnames; alone they are not a name.
PARTICLES = set("van von der den del della dos das des die ter ten the and och bin ibn abu".split())
# Names that are also everyday words: pointed out, not called an error.
COMMON_WORDS = set(
    "angel april art august bill brown carol chance chase dawn dean drew faith frank grace "
    "grant green hope hunter iris ivy jack joy june king lane long mark mason may miles olive "
    "page pat price ray rich rob rose ruby sky star stone summer sue victor wade white will "
    "wood young".split()
)


def quote_in(quote, texts):
    """Whether `quote` is word for word in one of `texts`; a placeholder spans at most 60 characters."""
    pieces = [re.escape(squeeze(piece)) for piece in PLACEHOLDER.split(quote)]
    body = r"\s?.{0,60}?\s?".join(pieces)
    # Not cut inside a word: "I can" is not in "I can't".
    pattern = re.compile(r"(?<!\w)%s(?!'?\w)" % body, re.DOTALL)
    return any(pattern.search(text) for text in texts)


def name_hit(name, line, any_case):
    """None, "sure" or "maybe": whether `line` holds `name`, also with a genitive s."""
    pattern = r"(?<![^\W_])%s(?:'?s)?(?![^\W_])" % re.escape(name)
    hits = [match.group() for match in re.finditer(pattern, line, re.IGNORECASE)]
    if not hits:
        return None
    whole = " " in name or any_case
    if whole or any(hit[0].isupper() for hit in hits):
        return "maybe" if name.lower() in COMMON_WORDS else "sure"
    # In lower case it is more often a word (berg, will) than a name.
    return None if name.lower() in COMMON_WORDS else "maybe"
