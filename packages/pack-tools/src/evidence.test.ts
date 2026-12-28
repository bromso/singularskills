import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, test } from "vitest";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SCRIPT = path.join(REPO, "references/research/evidence.py");

let root: string;
beforeEach(() => {
	root = mkdtempSync(path.join(tmpdir(), "pack-tools-evidence-"));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function python(...args: string[]) {
	const result = spawnSync("python3", args, { cwd: root, encoding: "utf-8" });
	return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}
const run = (...args: string[]) => python(SCRIPT, ...args);

/** Writes `content` to `file`, relative to the temporary project root. */
function put(file: string, content: string | Buffer): void {
	const target = path.join(root, file);
	mkdirSync(path.dirname(target), { recursive: true });
	writeFileSync(target, content);
}

/** Writes a zip (`.docx`, `.xlsx`) holding `entries`, so no binary is committed. */
function putZip(file: string, entries: Record<string, string>): void {
	put("entries.json", JSON.stringify(entries));
	const code =
		"import json,sys,zipfile\nz=zipfile.ZipFile(sys.argv[1],'w')\nfor k,v in json.load(open('entries.json',encoding='utf-8')).items(): z.writestr(k,v)\nz.close()";
	expect(python("-c", code, file).status).toBe(0);
	rmSync(path.join(root, "entries.json"));
}

test("runs on Python 3.9", () => {
	const code =
		"import ast,sys; ast.parse(open(sys.argv[1],encoding='utf-8').read(), feature_version=(3, 9))";
	const result = python("-c", code, SCRIPT);
	expect(result.stderr).toBe("");
	expect(result.status).toBe(0);
});

describe("text", () => {
	test("a .docx sentence split into three runs reads as one sentence", () => {
		const w = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
		putZip("notes.docx", {
			"word/document.xml": `<w:document ${w}><w:body><w:p><w:r><w:t xml:space="preserve">I never </w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>trust</w:t></w:r><w:r><w:t xml:space="preserve"> the delivery date</w:t></w:r></w:p><w:p><w:r><w:t>Second</w:t></w:r></w:p></w:body></w:document>`,
		});
		const { stdout, status } = run("text", "notes.docx");
		expect(status).toBe(0);
		expect(stdout.split("\n").slice(0, 2)).toEqual(["I never trust the delivery date", "Second"]);
	});

	test(".xlsx cells come out one row per line, shared strings resolved", () => {
		const m = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
		putZip("survey.xlsx", {
			"xl/sharedStrings.xml": `<sst ${m}><si><t>R2</t></si><si><r><t>Too </t></r><r><t>expensive</t></r></si></sst>`,
			"xl/worksheets/sheet1.xml": `<worksheet ${m}><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1"><v>4</v></c></row><row r="2"><c r="A2" t="inlineStr"><is><t>R3</t></is></c><c r="C2"><v>5</v></c></row></sheetData></worksheet>`,
		});
		const { stdout } = run("text", "survey.xlsx");
		expect(stdout).toContain("R2\tToo expensive\t4");
		expect(stdout).toContain("R3\t\t5");
	});

	test("UTF-8 with BOM, UTF-16 and Windows-1252 all read as Swedish", () => {
		const text = "för dyr leverans";
		put("a.txt", `\ufeff${text}`);
		put("b.txt", Buffer.from(`\ufeff${text}`, "utf16le"));
		put("c.txt", Buffer.from(text, "latin1"));
		for (const file of ["a.txt", "b.txt", "c.txt"]) {
			expect(run("text", file).stdout.trim()).toBe(text);
		}
	});

	test("a video, a PDF and an empty file are refused with a reason", () => {
		put("s.mov", "x");
		put("r.pdf", "%PDF");
		put("e.txt", " \n");
		expect(run("text", "s.mov")).toMatchObject({
			status: 1,
			stderr: "cannot read: .mov files hold no text\n",
		});
		expect(run("text", "r.pdf").stderr).toBe("cannot read: open it with the agent's own reader\n");
		expect(run("text", "e.txt")).toMatchObject({
			status: 1,
			stderr: "cannot read: the file is empty\n",
		});
		expect(run("text", "none.txt")).toMatchObject({
			status: 1,
			stderr: "cannot read: the file does not exist\n",
		});
	});
});

const EVIDENCE = ".singularskills/research/shop/evidence";
const sha = (file: string) =>
	python(
		"-c",
		"import hashlib,sys; print(hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest(),end='')",
		file,
	).stdout;

type Source = {
	id: string;
	kind?: string;
	file: string;
	people?: string;
	status?: string;
	sha?: string;
};
/** Writes `sources.md`; a source without `sha` gets the checksum its file has now. */
function sources(rows: Source[]): void {
	const line = (s: Source) =>
		`| ${s.id} | ${s.kind ?? "interview"} | ${s.file} | 2026-12-01 | ${s.people ?? "P01"} | – | ${s.status ?? "read"} | ${s.sha ?? sha(s.file)} |`;
	put(
		`${EVIDENCE}/sources.md`,
		`# Sources\n\n| Source | Kind | File | Date | People | Sample | Status | SHA-256 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${rows.map(line).join("\n")}\n`,
	);
}

describe("files", () => {
	test("marks new, known, changed and unreadable files", () => {
		put("study/a.txt", "first");
		put("study/b.txt", "second");
		sources([
			{ id: "S01", file: "study/a.txt" },
			{ id: "S02", file: "study/b.txt" },
		]);
		put("study/a.txt", "first, edited");
		put("study/c d.txt", "third");
		put("study/e.mov", "x");
		put("study/.hidden", "x");
		const { stdout, status } = run("files", "shop", "study");
		expect(status).toBe(0);
		const rows = stdout
			.trim()
			.split("\n")
			.map((l) => l.split("\t"));
		expect(rows.map((r) => [r[0], r[1], r[3]])).toEqual([
			["changed", "S01", "study/a.txt"],
			["known", "S02", "study/b.txt"],
			["new", "–", "study/c d.txt"],
			["unreadable", "–", "study/e.mov"],
		]);
		expect(rows[2][2]).toBe(sha("study/c d.txt"));
	});

	test("works before any evidence exists, and recognises a private file", () => {
		put("study/anna-berg.txt", "hello");
		expect(run("files", "shop", "study").stdout).toMatch(/^new\t–\t/);
		sources([{ id: "S01", file: "private", sha: sha("study/anna-berg.txt") }]);
		put(`${EVIDENCE}/private/files.csv`, "source,path\nS01,study/anna-berg.txt\n");
		expect(run("files", "shop", "study").stdout).toMatch(/^known\tS01\t/);
	});
});
