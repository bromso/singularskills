import { spawnSync } from "node:child_process";
import {
	cpSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	readdirSync,
	rmSync,
	symlinkSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from "vitest";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

/** A skill of `domain` as it is bundled, in a folder whose name holds a space; returns its script. */
function assemble(domain: string, domainJson?: object): string {
	const references = path.join(
		mkdtempSync(path.join(tmpdir(), "pack-tools-skill-")),
		"a skill/references",
	);
	cpSync(path.join(REPO, "references/evidence"), path.join(references, "evidence"), {
		recursive: true,
		filter: (file) => !file.includes("__pycache__"),
	});
	if (domainJson) {
		writeFileSync(path.join(references, "domain.json"), JSON.stringify(domainJson));
		writeFileSync(path.join(references, "artefact-catalogue.md"), CATALOGUE_HEAD);
	} else {
		for (const file of ["domain.json", "artefact-catalogue.md"]) {
			cpSync(path.join(REPO, "references", domain, file), path.join(references, file));
		}
		const templates = `skills/${domain}-create/references/artefacts`;
		cpSync(path.join(REPO, templates), path.join(references, "artefacts"), { recursive: true });
	}
	return path.join(references, "evidence/evidence.py");
}
const CATALOGUE_HEAD =
	"| Slug | Title | Group | Needs one of | Needs all of | Safer from | Aliases |\n| --- | --- | --- | --- | --- | --- | --- |\n";
/** The folder `assemble` made for the skill of `script`. */
const skillOf = (script: string) => path.resolve(script, "../../../..");

let SCRIPT: string;
beforeAll(() => {
	SCRIPT = assemble("research");
});
afterAll(() => rmSync(skillOf(SCRIPT), { recursive: true, force: true }));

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
		"import json,sys,zipfile\nz=zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED)\nfor k,v in json.load(open('entries.json',encoding='utf-8')).items(): z.writestr(k,v)\nz.close()";
	expect(python("-c", code, file).status).toBe(0);
	rmSync(path.join(root, "entries.json"));
}

test.each(["evidence.py", "reading.py"])("%s runs on Python 3.9", (file) => {
	const code =
		"import ast,sys; ast.parse(open(sys.argv[1],encoding='utf-8').read(), feature_version=(3, 9))";
	const result = python("-c", code, path.join(path.dirname(SCRIPT), file));
	expect(result.stderr).toBe("");
	expect(result.status).toBe(0);
});

describe("the bundled script", () => {
	test("leaves nothing behind in the skill", () => {
		put("a.txt", "Hello");
		const files = () => readdirSync(skillOf(SCRIPT), { recursive: true }).sort();
		const before = files();
		expect(run("text", "a.txt").stdout).toBe("Hello\n");
		expect(files()).toEqual(before);
	});

	test("works for a domain it has never seen", () => {
		const script = assemble("legal", {
			domain: "legal",
			git: "private",
			kinds: ["contract"],
			groups: { review: "Review" },
		});
		put("acme.txt", "The term is two years.");
		const [, , digest] = python(script, "files", "acme", "acme.txt").stdout.split("\t");
		put(
			".singularskills/legal/acme/evidence/sources.md",
			`| Source | Kind | File | Date | People | Sample | Status | SHA-256 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| S01 | contract | acme.txt | – | – | – | read | ${digest} |\n`,
		);
		put(
			".singularskills/legal/acme/evidence/findings/S01.md",
			"| Finding | Status | Participant | Type | Text |\n| --- | --- | --- | --- | --- |\n| F001 | current | – | quote | The term is two years |\n",
		);
		const template = (file: string, kind: string) =>
			put(
				`.singularskills/templates/legal/${file}.md`,
				`---\nslug: ${file}\ntitle: ${file}\ngroup: review\nneeds:\n  any: [${kind}]\n---\n`,
			);
		template("summary", "contract");
		template("persona", "interview");
		expect(python(script, "check", "acme")).toEqual({
			status: 0,
			stdout: "0 errors, 0 out of date, 0 not checked\n",
			stderr: "",
		});
		expect(python(script, "menu", "acme").stdout).toBe(
			'Ready     summary\nnot checked: templates/legal/persona.md: unknown kind "interview"\n',
		);
		expect(run("check", "acme").status).toBe(2);
		rmSync(skillOf(script), { recursive: true });
	});

	test.each([
		["domain.json", "missing", "FileNotFoundError"],
		["domain.json", "[]", "TypeError"],
		["evidence/private-domains.json", "missing", "FileNotFoundError"],
		["evidence/private-domains.json", "{", "JSONDecodeError"],
	])("says so when %s is %s", (file, content, error) => {
		const script = assemble("research");
		const target = path.join(path.dirname(script), "..", file);
		if (content === "missing") rmSync(target);
		else writeFileSync(target, content);
		put("a.txt", "Hello");
		for (const args of [
			["text", "a.txt"],
			["files", "x", "a.txt"],
		]) {
			const result = python(script, ...args);
			expect(result.status).toBe(2);
			expect(result.stdout).toBe("");
			expect(result.stderr).toMatch(/^cannot read .*\.json \(\w+\)\n$/);
			expect(result.stderr).toContain(`${path.basename(file)} (${error})`);
		}
		rmSync(skillOf(script), { recursive: true });
	});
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

	test(".xlsx dates are dates, and sheets are named when there are several", () => {
		const m = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
		const r = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
		const styles = (...formats: number[]) =>
			`<styleSheet ${m}><numFmts><numFmt numFmtId="164" formatCode="dd/mm/yyyy hh:mm"/><numFmt numFmtId="165" formatCode="[Red]0.0&quot; days&quot;"/><numFmt numFmtId="166" formatCode="[h]:mm"/><numFmt numFmtId="167" formatCode="[$-F400]hh:mm;@"/></numFmts><cellStyleXfs><xf numFmtId="14"/></cellStyleXfs><cellXfs>${formats.map((id) => `<xf numFmtId="${id}"/>`).join("")}</cellXfs></styleSheet>`;
		const sheet = (...values: string[]) =>
			`<worksheet ${m}><sheetData><row r="1">${values.map((v, i) => `<c r="${"ABCDEFGH"[i]}1" s="${i}"><v>${v}</v></c>`).join("")}</row></sheetData></worksheet>`;
		const book = (properties: string, ...names: string[]) => ({
			"xl/workbook.xml": `<workbook ${m} xmlns:r="${r}">${properties}<sheets>${names.map((n, i) => `<sheet name="${n}" sheetId="${i + 7}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`,
			"xl/_rels/workbook.xml.rels": `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${names.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${r}/worksheet" Target="${i ? "/xl/" : ""}worksheets/sheet${names.length - i}.xml"/>`).join("")}</Relationships>`,
		});
		putZip("plan.xlsx", {
			...book("", "Plan"),
			"xl/styles.xml": styles(0, 14, 164, 164, 165, 20, 46, 14),
			"xl/worksheets/sheet1.xml": sheet(
				"46374",
				"46374",
				"46374.5",
				"46374",
				"2.5",
				"0.375",
				"1.5",
				"59",
			),
		});
		expect(run("text", "plan.xlsx").stdout).toBe(
			"46374\t2026-12-18\t2026-12-18 12:00\t2026-12-18\t2.5\t09:00\t36:00\t1900-02-28\n",
		);
		// Hours: a sum above a day, a clock time, and a whole date shown as a clock time.
		putZip("hours.xlsx", {
			...book("", "Hours"),
			"xl/styles.xml": styles(166, 167, 167, 20, 20, 18, 46),
			"xl/worksheets/sheet1.xml": sheet(
				"6.5",
				"0.375",
				"46374.375",
				"46374.375",
				"1.5",
				"0.375",
				"400",
			),
		});
		expect(run("text", "hours.xlsx").stdout).toBe(
			"156:00\t09:00\t2026-12-18 09:00\t2026-12-18 09:00\t36:00\t09:00\t9600:00\n",
		);
		putZip("mac.xlsx", {
			...book('<workbookPr date1904="1"/>', "Plan"),
			"xl/styles.xml": styles(14),
			"xl/worksheets/sheet1.xml": sheet("44912"),
		});
		expect(run("text", "mac.xlsx").stdout).toBe("2026-12-18\n");
		// The sheet named first is the second file, as Excel leaves it when sheets are moved.
		putZip("two.xlsx", {
			...book("", "Plan", "Risks"),
			"xl/worksheets/sheet1.xml": sheet("2"),
			"xl/worksheets/sheet2.xml": sheet("1"),
		});
		expect(run("text", "two.xlsx").stdout).toBe("# Plan\n1\n# Risks\n2\n");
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
/**
 * Writes `sources.md` and a key of participants; a source without `sha` gets the checksum its file
 * has now.
 */
function sources(rows: Source[]): void {
	const line = (s: Source) =>
		`| ${s.id} | ${s.kind ?? "interview"} | ${s.file} | 2026-12-01 | ${s.people ?? "P01"} | – | ${s.status ?? "read"} | ${s.sha ?? sha(s.file)} |`;
	put(
		`${EVIDENCE}/private/people.csv`,
		"participant,name,other_names,sources\nP01,Zebedee Quill,,S01\n",
	);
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

describe("keep", () => {
	const PM = ".singularskills/project-management/demo/evidence";
	let script: string;
	beforeAll(() => {
		script = assemble("project-management", {
			domain: "project-management",
			git: "evidence",
			copies: true,
			kinds: ["tracker"],
			groups: { report: "Tell people" },
		});
	});
	afterAll(() => rmSync(skillOf(script), { recursive: true, force: true }));

	/** The lines of `keep demo <paths>`, cut into state, copy, copy before, checksum and path. */
	const keep = (...paths: string[]) => {
		const { stdout, stderr, status } = python(script, "keep", "demo", ...paths);
		expect(stderr).toBe("");
		expect(status).toBe(0);
		return stdout
			.split("\n")
			.slice(0, -1)
			.map((line) => line.split("\t"));
	};
	const copy = (folder: string, file: string) =>
		readFileSync(path.join(root, PM, "copies", folder, file));

	test("keeps a new file under today's date, and git ignores it", () => {
		put("exports/jira åäö.csv", Buffer.from([0x41, 0x0d, 0x0a, 0xe5]));
		const [[state, folder, before, digest, file], ...rest] = keep("exports");
		expect(rest).toEqual([]);
		expect([state, before, file]).toEqual(["kept", "–", "exports/jira åäö.csv"]);
		expect(folder).toMatch(/^\d{4}-\d\d-\d\d$/);
		expect(digest).toBe(sha("exports/jira åäö.csv"));
		expect(copy(folder, file)).toEqual(Buffer.from([0x41, 0x0d, 0x0a, 0xe5]));
		expect(readFileSync(path.join(root, PM, ".gitignore"), "utf-8")).toBe("*\n");
	});

	test("an export overwritten twice is kept each time, also when it returns to its first content", () => {
		const seen = ["A", "B", "A"].map((content) => {
			put("jira.csv", content);
			return keep("jira.csv")[0].slice(0, 3);
		});
		const day = seen[0][1];
		expect(seen).toEqual([
			["kept", day, "–"],
			["kept", `${day}-2`, day],
			["kept", `${day}-3`, `${day}-2`],
		]);
		expect(copy(`${day}-2`, "jira.csv").toString()).toBe("B");
	});

	test("the copy before is the newest by date and number", () => {
		for (const [folder, content] of [
			["2026-01-09-2", "old"],
			["2026-01-09-10", "newest"],
			["2026-01-09", "oldest"],
			["notes", "not a copy"],
		]) {
			put(`${PM}/copies/${folder}/jira.csv`, content);
		}
		put("jira.csv", "newest");
		expect(keep("jira.csv")[0].slice(0, 3)).toEqual(["known", "–", "2026-01-09-10"]);
	});

	test("an unchanged file is known, and makes no folder", () => {
		put("jira.csv", "A");
		const [[, day]] = keep("jira.csv");
		expect(keep("jira.csv", "./jira.csv").map((line) => line.slice(0, 3))).toEqual([
			["known", "–", day],
			["known", "–", day],
		]);
		expect(readdirSync(path.join(root, PM, "copies"))).toEqual([day]);
	});

	test("two files with one name in different folders are both kept", () => {
		put("p/nov/plan.csv", "nov");
		put("p/dec/plan.csv", "dec");
		put("elsewhere/plan.csv", "outside");
		const outside = path.join(root, "elsewhere/plan.csv");
		const lines = python(script, "keep", "demo", ".", outside, "--root", "p").stdout.split("\n");
		const files = lines.slice(0, -1).map((line) => line.split("\t"));
		expect(files.map((line) => line[0])).toEqual(["kept", "kept", "kept"]);
		const copies = path.join(root, "p", PM, "copies", files[0][1]);
		const kept = (file: string) => readFileSync(path.join(copies, file), "utf-8");
		expect([kept("nov/plan.csv"), kept("dec/plan.csv")]).toEqual(["nov", "dec"]);
		const listed = files.map((line) => line[4]).find((file) => path.isAbsolute(file)) as string;
		expect(kept(listed.slice(1))).toBe("outside");
	});

	test("a PDF is kept; a video is unreadable; a sales file is private; a hidden file outside the project is hidden", () => {
		put("shop/a.pdf", "%PDF");
		put("shop/b.mov", "x");
		put("shop/.singularskills/sales/acme/deal.md", "23 percent");
		put(".config/token.txt", "x");
		const result = spawnSync(
			"python3",
			[
				script,
				"keep",
				"demo",
				"a.pdf",
				"b.mov",
				"c.csv",
				".singularskills/sales",
				"../.config/token.txt",
			],
			{ cwd: path.join(root, "shop"), encoding: "utf-8" },
		);
		expect(result.status).toBe(0);
		const lines = result.stdout
			.split("\n")
			.slice(0, -1)
			.map((line) => line.split("\t"));
		const states = Object.fromEntries(lines.map((l) => [path.basename(l[4]), l[0]]));
		expect(states).toEqual({
			"a.pdf": "kept",
			"b.mov": "unreadable",
			"c.csv": "unreadable",
			"deal.md": "private",
			"token.txt": "hidden",
		});
		const copies = path.join(root, "shop", PM, "copies");
		const files = readdirSync(copies, { recursive: true, withFileTypes: true });
		expect(files.filter((entry) => entry.isFile()).map((entry) => entry.name)).toEqual(["a.pdf"]);
	});

	test("git ignores the folder also when nothing could be copied, and a team's own rule stays", () => {
		put("standup.m4a", "x");
		expect(keep("standup.m4a")[0][0]).toBe("unreadable");
		expect(readFileSync(path.join(root, PM, ".gitignore"), "utf-8")).toBe("*\n");
		put(`${PM}/.gitignore`, "copies/\n");
		keep("standup.m4a");
		expect(readFileSync(path.join(root, PM, ".gitignore"), "utf-8")).toBe("copies/\n");
	});

	test("a calendar, a saved mail or an old workbook is kept, though the script cannot read it", () => {
		const names = ["leave.ics", "mail.eml", "jira.XML", "plan.xls", "budget.xlsm", "deck.pptx"];
		for (const name of names) put(`in/${name}`, "A");
		expect(keep("in").map((line) => line[0])).toEqual(names.map(() => "kept"));
		put("in/leave.ics", "B");
		const [[state, , before]] = keep("in/leave.ics");
		expect([state, copy(before, "in/leave.ics").toString()]).toEqual(["kept", "A"]);
		expect(python(script, "text", "in/leave.ics").status).toBe(1);
	});

	test("one failed copy is said, and the next file is still kept", () => {
		put("a/x.csv", "x");
		put("b/y.csv", "y");
		const patch =
			"import shutil, sys; sys.path.insert(0, sys.argv[1]); import evidence; real = shutil.copyfile\n" +
			"def copy(a, b):\n    if 'x.csv' in a: raise OSError(28, 'No space left on device')\n    return real(a, b)\n" +
			"shutil.copyfile = copy; sys.exit(evidence.main(['keep', 'demo', 'a', 'b']))";
		const result = spawnSync("python3", ["-c", patch, path.dirname(script)], {
			cwd: root,
			encoding: "utf-8",
		});
		expect(result.stdout.split("\n").map((line) => line.split("\t")[0])).toEqual([
			"unreadable",
			"kept",
			"",
		]);
		expect(result.stderr).toContain("a/x.csv: No space left on device");
		expect(result.status).toBe(0);
	});

	test("a copy that was interrupted never counts as one", () => {
		put("jira.csv", "whole");
		const patch =
			"import shutil, sys; sys.path.insert(0, sys.argv[1]); import evidence\n" +
			"def copy(a, b):\n    open(b, 'w').write('who')\n    raise KeyboardInterrupt\n" +
			"shutil.copyfile = copy; evidence.main(['keep', 'demo', 'jira.csv'])";
		spawnSync("python3", ["-c", patch, path.dirname(script)], { cwd: root });
		expect(keep("jira.csv")[0].slice(0, 3)).toEqual(["kept", expect.any(String), "–"]);
	});

	test("a linked folder inside a folder is named, not followed", () => {
		put("shared/plan.csv", "plan");
		put("exports/a.csv", "a");
		symlinkSync("../shared", path.join(root, "exports/linked"));
		expect(keep("exports").map((line) => [line[0], line[4]])).toEqual([
			["kept", "exports/a.csv"],
			["unreadable", "exports/linked"],
		]);
		expect(keep("exports/linked").map((line) => line[0])).toEqual(["kept"]);
	});

	test("the project's own evidence folder is passed over", () => {
		put(`${PM}/told/2026-12-01.md`, "told");
		put(".singularskills/project-management/demo/01-plan.md", "plan");
		const project = ".singularskills/project-management/demo";
		for (const given of [project, `${PM}/told/2026-12-01.md`, project]) keep(given);
		expect(keep(project).map((line) => [line[0], line[4]])).toEqual([
			["known", `${project}/01-plan.md`],
		]);
	});

	test("a domain without copies refuses", () => {
		put("a.txt", "Hello");
		expect(run("keep", "shop", "a.txt")).toEqual({
			status: 2,
			stdout: "",
			stderr: "research keeps no copies\n",
		});
		expect(existsSync(path.join(root, ".singularskills"))).toBe(false);
	});

	test("the source list needs People only where people are counted", () => {
		const table =
			"| Source | Kind | File | Date | Status | SHA-256 |\n| --- | --- | --- | --- | --- | --- |\n| S01 | tracker | jira.csv | – | read | – |\n";
		put(`${PM}/sources.md`, table);
		put(`${EVIDENCE}/sources.md`, table);
		expect(python(script, "menu", "demo")).toEqual({ status: 0, stdout: "", stderr: "" });
		expect(run("menu", "shop")).toMatchObject({
			status: 2,
			stderr: "evidence/sources.md has no column People\n",
		});
	});
});

type Finding = {
	id: string;
	status?: string;
	who?: string;
	type?: string;
	text: string;
	where?: string;
};
function findings(source: string, rows: Finding[]): void {
	const line = (f: Finding) =>
		`| ${f.id} | ${f.status ?? "current"} | ${f.who ?? "P01"} | ${f.type ?? "quote"} | ${f.text} | ${f.where ?? "line 1"} | price |`;
	put(
		`${EVIDENCE}/findings/${source}.md`,
		`# ${source}\n\n| Finding | Status | Participant | Type | Text | Where | Tags |\n| --- | --- | --- | --- | --- | --- | --- |\n${rows.map(line).join("\n")}\n`,
	);
}
const check = () => run("check", "shop");

/** One interview (S01, P01) holding `text`, with F001 found in it and F002 as given. */
function interview(text: string, f002: Partial<Finding>, file = "i.txt"): void {
	put(file, `Anna: I check the price\n\n${text}\n`);
	sources([{ id: "S01", file }]);
	findings("S01", [
		{ id: "F001", text: "I check the price" },
		{ id: "F002", text: "", ...f002 },
	]);
}

describe("check: evidence", () => {
	const clean = /^0 errors, 0 out of date, 0 not checked$/m;

	test("a clean study passes", () => {
		interview("Anna: Delivery is dear", { text: "Delivery is dear" });
		expect(check()).toMatchObject({
			status: 0,
			stdout: "0 errors, 0 out of date, 0 not checked\n",
		});
	});

	test("a changed word in a quote is an error", () => {
		interview("Anna: Delivery is dear", { text: "Delivery is cheap" });
		const { stdout, status } = check();
		expect(status).toBe(1);
		expect(stdout).toMatch(/^error: evidence\/findings\/S01\.md:6: F002 is not in S01$/m);
	});

	test("a quote across two subtitle cues matches", () => {
		const cues =
			"WEBVTT\n\n1\n00:00:01.000 --> 00:00:03.000\n<v Anna>I check the price\n\n2\n00:00:03.000 --> 00:00:05.000\n<v Anna>before the\n\n3\n00:00:05.000 --> 00:00:07.000\n<v Anna>delivery date</v>\n";
		put("i.vtt", cues);
		sources([{ id: "S01", file: "i.vtt" }]);
		findings("S01", [{ id: "F001", text: "I check the price before the delivery date" }]);
		expect(check().stdout).toMatch(clean);
	});

	test("a placeholder stands for a short stretch only", () => {
		interview("Anna: I work at Volvo now", { text: "I work at <employer> now" });
		expect(check().stdout).toMatch(clean);
		interview(`Anna: I love ${"very ".repeat(40)}it`, { text: "I love <name> it" });
		expect(check().stdout).toContain("F002 is not in S01");
	});

	test("Swedish text in decomposed letters and Swedish quotation marks matches", () => {
		interview("Anna: Jag sa ”för dyrt” direkt".normalize("NFD"), {
			text: 'Jag sa "för dyrt" direkt',
		});
		expect(check().stdout).toMatch(clean);
	});

	test("a superseded quote is not looked for", () => {
		interview("Anna: x", { text: "Gone now", status: "superseded" });
		expect(check().stdout).toMatch(clean);
	});

	test("a missing source file is not checked, and nothing is called invented", () => {
		interview("Anna: Delivery is dear", { text: "Delivery is dear" });
		rmSync(path.join(root, "i.txt"));
		const { stdout, status } = check();
		expect(status).toBe(0);
		expect(stdout).toContain("not checked: S01 cannot be found");
		expect(stdout).toContain("0 errors");
	});

	test("a source that changed is out of date, not wrong", () => {
		interview("Anna: Delivery is dear", { text: "Delivery is dear" });
		put("i.txt", "Anna: something else entirely");
		const { stdout, status } = check();
		expect(status).toBe(0);
		expect(stdout).toContain("out of date: S01 changed since it was read");
	});

	test("a source marked read without findings is an error", () => {
		interview("Anna: Delivery is dear", { text: "Delivery is dear" });
		put("j.txt", "hello");
		sources([
			{ id: "S01", file: "i.txt" },
			{ id: "S02", file: "j.txt" },
			{ id: "S03", file: "k.mov", status: "not read: video", sha: "–" },
		]);
		const { stdout } = check();
		expect(stdout).toContain("S02 has no findings file");
		expect(stdout).not.toContain("S03");
	});

	test("a finding number used twice is an error", () => {
		interview("Anna: Delivery is dear", { id: "F001", text: "Delivery is dear" });
		expect(check().stdout).toContain("F001 is used twice");
	});

	test("an email address and a phone number are errors; dates, times and checksums are not", () => {
		interview("Anna: x", { type: "observation", text: "Wrote to anna@example.com" });
		expect(check().stdout).toContain("holds an email address");
		interview("Anna: x", { type: "observation", text: "Call 070-123 45 67" });
		expect(check().stdout).toContain("holds a phone number");
		interview("Anna: x", { type: "observation", text: "On 2026-10-14 at 00:12:30" });
		expect(check().stdout).toMatch(clean);
		interview("Anna: x", { type: "number", text: "Revenue 123 456 789 000" });
		expect(check().stdout).toMatch(clean);
	});

	test("a participant's name is an error that never prints the name", () => {
		interview("Anna: x", { type: "observation", text: "Anna buys on Fridays" });
		put(
			`${EVIDENCE}/private/people.csv`,
			"participant,name,other_names,sources\nP01,Anna Berg,Annie,S01\n",
		);
		const { stdout, status } = check();
		expect(status).toBe(1);
		expect(stdout).toContain("holds a participant's name (P01)");
		expect(stdout).not.toContain("Anna");
	});

	test("a name that is also a common word is only pointed out", () => {
		interview("Will: x", { type: "observation", text: "Will this arrive on time" });
		put(
			`${EVIDENCE}/private/people.csv`,
			"participant,name,other_names,sources\nP01,Will Andersson,,S01\n",
		);
		const { stdout, status } = check();
		expect(status).toBe(0);
		expect(stdout).toMatch(/^not checked: .*may be a participant's name \(P01\)$/m);
	});

	test("a project without evidence is a usage error", () => {
		expect(check()).toMatchObject({ status: 2, stderr: "shop has no evidence yet\n" });
	});
});

describe("check: artefacts", () => {
	const ARTEFACTS = ".singularskills/research/shop/artefacts";
	/** Four participants; P01 is in both S01 and S03. */
	beforeEach(() => {
		put("a.txt", "Anna: I check the price before I look at anything else");
		put("b.txt", "Bo: I buy for tonight\nCi: I plan the week\nDi: I plan too");
		put("c.txt", "Friday: ordered milk");
		sources([
			{ id: "S01", file: "a.txt" },
			{ id: "S02", file: "b.txt", people: "P02, P03, P04" },
			{ id: "S03", kind: "diary", file: "c.txt" },
		]);
		findings("S01", [
			{ id: "F001", text: "I check the price before I look at anything else" },
			{ id: "F002", text: "old words", status: "superseded" },
		]);
		findings("S02", [
			{ id: "F003", who: "P02", text: "I buy for tonight" },
			{ id: "F004", who: "P03", text: "I plan the week" },
		]);
		findings("S03", [{ id: "F005", type: "observation", text: "Orders on Fridays" }]);
	});
	const artefact = (body: string, basis = "evidence", file = "personas.md") =>
		put(
			`${ARTEFACTS}/${file}`,
			`---\nskill: research-create\nartefact: personas\nbasis: ${basis}\n---\n\n# Personas\n\n${body}\n`,
		);

	test.each([
		["a citation", "- Buys late [F003]"],
		["an assumption", "- Buys late (assumption)"],
		["a paragraph over two lines", "Buys late and\nin a hurry [F003]"],
		["a bullet with an indented line", "- Buys late\n  and in a hurry [F003]"],
		["a table row", "| Stage | Doing |\n| --- | --- |\n| Start | Buys late [F003] |"],
		["the rests-on line", "> **Rests on:** 4 interviews; 5 or more is safer"],
		["a Mermaid block", "```mermaid\nflowchart TD\n  A --> B\n```"],
		[
			"the closing sections",
			"## Decisions\n- Two groups — why — not three\n\n## Open questions\n- Who else?",
		],
		["a full quote", "- “I plan the week” [F004]"],
		["a shortened quote", '- "I check the price … anything else" [F001]'],
		["a label that introduces a list", "**Goals**\n\nWhat they do:\n- Buys late [F003]"],
		["a stage with no evidence", "| Stage | Doing |\n| --- | --- |\n| Return | no evidence |"],
		["a short term in quotation marks", '- The "quick buy" group [F003]'],
		["a right count", "- 2 of 4 participants plan or rush [F003, F004]"],
		["a translation in square brackets", "- “I plan the week” [jag planerar veckan] [F004]"],
	])("%s passes", (_name, body) => {
		artefact(body);
		expect(check().stdout).toBe("0 errors, 0 out of date, 0 not checked\n");
	});

	test.each([
		["no citation", "- Buys late", "no finding cited"],
		["another blockquote", "> Buys late", "no finding cited"],
		["an uncited table row", "| A | B |\n| --- | --- |\n| x | y |", "no finding cited"],
		["an unknown finding", "- Buys late [F999]", "F999 does not exist"],
		["a changed quote", "- “I always check the price first” [F001]", "quote does not match F001"],
		[
			"a quote with no finding",
			"- “I always check the price” (assumption)",
			"quote has no finding",
		],
		["too few people", "- 3 of 4 participants [F001, F005]", "cites 1 participant, not 3"],
		["a wrong total", "- 1 of 5 participants [F001]", "the study has 4 participants"],
	])("%s is an error", (_name, body, message) => {
		artefact(body);
		const { stdout, status } = check();
		expect(status).toBe(1);
		expect(stdout).toContain("error: artefacts/personas.md:");
		expect(stdout).toContain(message);
	});

	test("a cited finding that was replaced makes the artefact out of date", () => {
		artefact("- Old [F002]");
		const { stdout, status } = check();
		expect(status).toBe(0);
		expect(stdout).toContain("out of date: artefacts/personas.md cites F002, which was replaced");
	});

	test("planning artefacts need no citations; earlier versions are ignored; names are still caught", () => {
		artefact("- Talk to 5 people", "planning", "research-plan.md");
		artefact("- Broken [F999]", "evidence", "previous/personas.2026-12-01-1200.md");
		expect(check().stdout).toBe("0 errors, 0 out of date, 0 not checked\n");
		put(`${EVIDENCE}/private/people.csv`, "participant,name,other_names,sources\nP02,Bo Ek,,S02\n");
		artefact("- Talk to Bo Ek", "planning", "research-plan.md");
		expect(check().stdout).toContain("research-plan.md:9: holds a participant's name (P02)");
	});
});

test("a project with only a planning artefact is checked, without evidence", () => {
	const plan = ".singularskills/research/shop/artefacts/research-plan.md";
	put(plan, "---\nbasis: planning\n---\n\n# Plan\n\n- Talk to five people\n");
	expect(run("check", "shop")).toMatchObject({
		status: 0,
		stdout: "0 errors, 0 out of date, 0 not checked\n",
	});
	put(plan, "---\nbasis: planning\n---\n\nWrite to anna@example.com\n");
	expect(run("check", "shop").stdout).toContain("holds an email address");
});

describe("menu", () => {
	const HEAD =
		"| Slug | Title | Group | Needs one of | Needs all of | Safer from | Aliases |\n| --- | --- | --- | --- | --- | --- | --- |\n";
	const menu = () => run("menu", "shop", "--catalogue", "catalogue.md");
	beforeEach(() => {
		put(
			"catalogue.md",
			`${HEAD}| research-plan | Research plan | before | – | – | – | – |
| affinity-diagram | Affinity diagram | understand | interview, survey | – | – | – |
| personas | Personas | understand | interview, diary | – | participants 5 | – |
| swot-analysis | SWOT analysis | decide | desk, internal | – | kinds 2 | SWOT |
`,
		);
		for (const f of ["a", "b", "c", "d", "s", "m"]) put(`${f}.txt`, f);
	});
	const four: Source[] = [
		{ id: "S01", file: "a.txt" },
		{ id: "S02", file: "b.txt", people: "P02" },
		{ id: "S03", file: "c.txt", people: "P03" },
		{ id: "S04", file: "d.txt", people: "P04" },
		{ id: "S05", kind: "survey", file: "s.txt", people: "212 answers" },
		{ id: "S06", kind: "metrics", file: "m.txt", people: "–" },
	];

	test("says what is ready, thin, missing and always possible", () => {
		sources(four);
		expect(menu()).toMatchObject({
			status: 0,
			stdout: `Ready     Affinity diagram
Thin      Personas (4 participants; 5 or more is safer)
Not yet   SWOT analysis (needs one of: desk, internal)
Any time  Research plan
`,
		});
	});

	test("an unread source does not count, and one person in two sources counts once", () => {
		sources([
			...four,
			{ id: "S07", file: "x.mov", people: "P05", status: "not read: video", sha: "–" },
			{ id: "S08", kind: "diary", file: "a.txt" },
		]);
		expect(menu().stdout).toContain("Personas (4 participants;");
	});

	test("answers come from the largest source, never a sum", () => {
		put(
			"catalogue.md",
			`${HEAD}| score | Scorecard | understand | survey | – | answers 30, kinds 3 | – |\n`,
		);
		sources([
			{ id: "S01", kind: "survey", file: "a.txt", people: "20 answers" },
			{ id: "S02", kind: "survey", file: "b.txt", people: "20 answers" },
		]);
		expect(menu().stdout).toBe(
			"Thin      Scorecard (20 answers; 30 or more is safer; 1 kind of source; 3 or more is safer)\n",
		);
	});

	test("half of what is needed is not yet, and names the rest", () => {
		put(
			"catalogue.md",
			`${HEAD}| score | Scorecard | understand | – | survey, metrics | – | – |\n`,
		);
		sources([{ id: "S01", kind: "survey", file: "a.txt", people: "20 answers" }]);
		expect(menu().stdout).toBe("Not yet   Scorecard (needs: metrics)\n");
	});

	test("a team's templates replace and add; a broken one is named and skipped", () => {
		sources(four);
		const team = ".singularskills/templates";
		put(
			`${team}/personas.md`,
			"---\nslug: personas\ntitle: Our personas\ngroup: understand\nneeds:\n  any: [interview]\nsafer-from:\n  participants: 3\n---\n",
		);
		put(
			`${team}/trust-map.md`,
			"---\nslug: trust-map\ntitle: Trust map # ours\ngroup: map\nneeds:\n  all: [interview, survey]\n---\n",
		);
		put(`${team}/bad.md`, "---\nslug: bad\ntitle: Bad\ngroup: map\nneeds:\n  any: [gossip]\n---\n");
		const { stdout, status } = menu();
		expect(status).toBe(0);
		expect(stdout).toContain("Ready     Affinity diagram, Our personas, Trust map\n");
		expect(stdout).toContain('not checked: templates/bad.md: unknown kind "gossip"\n');
	});

	test("with no evidence, only what needs none is offered", () => {
		const { stdout, status } = menu();
		expect(status).toBe(0);
		expect(stdout).not.toMatch(/^(Ready|Thin)/m);
		expect(stdout).toContain("Any time  Research plan\n");
	});
});

test("the pack's own twelve artefacts give the menu of the design (§6)", () => {
	for (const f of ["a", "b", "c", "d", "s", "m"]) put(`${f}.txt`, f);
	sources([
		{ id: "S01", file: "a.txt" },
		{ id: "S02", file: "b.txt", people: "P02" },
		{ id: "S03", file: "c.txt", people: "P03" },
		{ id: "S04", file: "d.txt", people: "P04" },
		{ id: "S05", kind: "survey", file: "s.txt", people: "212 answers" },
		{ id: "S06", kind: "metrics", file: "m.txt", people: "–" },
	]);
	expect(
		run("menu", "shop").stdout,
	).toBe(`Ready     Affinity diagram, Empathy map, Research readout, UX metrics scorecard, Opportunity solution tree, Problem statement and HMW
Thin      Personas (4 participants; 5 or more is safer)
          User journey map (4 participants; 5 or more is safer)
Not yet   Usability test findings (needs one of: usability)
          SWOT analysis (needs one of: desk, internal)
Any time  Discussion guide, Research plan
`);
});

describe("check: what the final review found", () => {
	const PEOPLE = `${EVIDENCE}/private/people.csv`;
	const people = (row: string, header = "participant,name,other_names,sources") =>
		put(PEOPLE, `${header}\n${row}\n`);
	const observed = (text: string) => interview("Guest: x", { type: "observation", text });
	const artefact = (body: string) =>
		put(
			".singularskills/research/shop/artefacts/personas.md",
			`---\nbasis: evidence\n---\n\n${body}\n`,
		);
	const clean = "0 errors, 0 out of date, 0 not checked\n";

	test.each([
		["a Swedish genitive", "Annas dator"],
		["a full name in lower case", "talked to anna berg"],
		["capitals", "ANNA said so"],
	])("names: %s is an error", (_name, text) => {
		observed(text);
		people("P01,Anna Berg,,S01");
		expect(check().stdout).toContain("holds a participant's name (P01)");
	});

	test("names: composed and decomposed letters are the same name", () => {
		observed("Åsa Öberg was here".normalize("NFD"));
		people("P01,Åsa Öberg,,S01");
		expect(check().stdout).toContain("holds a participant's name (P01)");
	});

	test("names: small words inside a surname are not names", () => {
		observed("the delivery van was late");
		people("P01,Erik van der Berg,,S01");
		expect(check().stdout).toBe(clean);
	});

	test("names: headers with capitals and spaces still work", () => {
		observed("Anna was here");
		people("P01, Anna Berg, , S01", "Participant, Name, Other_names, Sources");
		expect(check().stdout).toContain("holds a participant's name (P01)");
	});

	test("names: participants without any names on file are reported as not checked", () => {
		observed("Buys on Fridays");
		rmSync(path.join(root, PEOPLE));
		expect(check().stdout).toContain("not checked: participants' names");
	});

	test("dates in file names and runs of years are not phone numbers; a personal number is", () => {
		observed("From export-20261103-141500.csv, 2023 2024 2025");
		expect(check().stdout).toBe(clean);
		observed("Born 19850101-1234");
		expect(check().stdout).toContain("holds a phone number");
	});

	test.each([
		["csv", 'id,comment\n1,"He said ""no"" to me"\n', 'He said "no" to me'],
		["json", '{"a":["Jag \\u00e4r tr\\u00f6tt","b"]}', "Jag är trött"],
		[
			"vtt",
			"WEBVTT\n\n6f1c-22/3-0\n00:00:01.000 --> 00:00:02.000\n<v A>I never trust\n\n6f1c-22/4-0\n00:00:02.000 --> 00:00:03.000\n<v A>the date</v>\n",
			"I never trust the date",
		],
		[
			"txt",
			"[00:00:00.000 --> 00:00:04.000]  I never trust\n[00:00:04.000 --> 00:00:06.000]  the date\n",
			"I never trust the date",
		],
		[
			"srt",
			"1\n00:00:01,000 --> 00:00:02,000\nIt came at 12:30\n\n2\n00:00:02,000 --> 00:00:03,000\nand not before\n",
			"It came at 12:30 and not before",
		],
		["md", "I **never** trust it", "I never trust it"],
	])("a real quote from a .%s file matches", (extension, content, quote) => {
		put(`q.${extension}`, content);
		sources([{ id: "S01", file: `q.${extension}` }]);
		findings("S01", [{ id: "F001", text: quote }]);
		expect(check().stdout).toBe(clean);
	});

	test("a quote cut in the middle of a word does not match; a Swedish placeholder does", () => {
		interview("Anna: I can't use it", { text: "I can" });
		expect(check().stdout).toContain("F002 is not in S01");
		interview("Anna: Jag jobbar på Volvo nu", { text: "Jag jobbar på <företag> nu" });
		expect(check().stdout).toBe(clean);
	});

	test("a damaged .docx is not checked, without a traceback", () => {
		interview("Anna: x", { text: "x" });
		putZip("d.docx", { "word/document.xml": `<w>${"text ".repeat(500)}</w>` });
		const bytes = readFileSync(path.join(root, "d.docx"));
		bytes.fill(0xff, 47, 90);
		writeFileSync(path.join(root, "d.docx"), bytes);
		sources([{ id: "S01", file: "d.docx" }]);
		const { stdout, stderr } = check();
		expect(stderr).toBe("");
		expect(stdout).toContain("not checked: S01");
	});

	test("the type of a finding is read in any case, and an unknown one is an error", () => {
		interview("Anna: x", { type: "Quote", text: "never said" });
		expect(check().stdout).toContain("F002 is not in S01");
		interview("Anna: x", { type: "citat", text: "never said" });
		expect(check().stdout).toContain('F002 has the type "citat"');
	});

	test("rows after a blank line, files without a row and empty files are reported", () => {
		interview("Anna: x", { text: "x" });
		const file = `${EVIDENCE}/findings/S01.md`;
		const row = "| F003 | current | P01 | quote | never said | line 1 | – |";
		put(file, `${readFileSync(path.join(root, file), "utf-8")}\n${row}\n`);
		findings("S09", [{ id: "F009", text: "x" }]);
		expect(check().stdout).toContain("F003 stands outside the table");
		expect(check().stdout).toContain("evidence/findings/S09.md has no row in sources.md");
		interview("Anna: x", { text: "x" });
		findings("S01", []);
		expect(check().stdout).toContain("not checked: S01 has no findings");
	});

	test("a status in capitals counts; an unknown one is an error; a missing column is named", () => {
		put("i.txt", "Anna: hello");
		sources([{ id: "S01", file: "i.txt", status: "Read" }]);
		expect(check().stdout).toContain("S01 has no findings file");
		sources([{ id: "S01", file: "i.txt", status: "done" }]);
		expect(check().stdout).toContain('S01 has the status "done"');
		put(`${EVIDENCE}/sources.md`, "| ID | Kind |\n| --- | --- |\n| S01 | interview |\n");
		expect(check()).toMatchObject({
			status: 2,
			stderr: "evidence/sources.md has no column Source\n",
		});
	});

	describe("artefacts", () => {
		beforeEach(() => {
			put("a.txt", "Anna: I never trust the delivery date\nBo: I plan the week");
			sources([{ id: "S01", file: "a.txt", people: "P01, P02" }]);
			findings("S01", [
				{ id: "F001", text: "I never trust the delivery date" },
				{ id: "F002", type: "observation", text: "Compares two shops in separate tabs" },
			]);
		});

		test.each([
			["a heading", '### "I would pay double" say 2 of 2 participants [F999]'],
			["a bold line", '**"I would pay double" say 2 of 2 participants [F999]**'],
			["a line that ends in a colon", '"I would pay double" say 2 of 2 participants [F999]:'],
		])("%s cannot hold an unknown finding", (_name, body) => {
			artefact(body);
			expect(check().stdout).toContain("F999 does not exist");
		});

		test("a heading cannot hold an invented quote, but may hold a real one", () => {
			artefact('### "I would pay double for this"');
			expect(check().stdout).toContain("quote is not in the evidence");
			artefact('### "I never trust the delivery date"');
			expect(check().stdout).toBe(clean);
		});

		test("counts in bold and in Swedish are checked", () => {
			artefact("- **2 of 2** participants [F001]");
			expect(check().stdout).toContain("cites 1 participant, not 2");
			artefact("- 9 av 9 deltagare [F001]");
			expect(check().stdout).toContain("the study has 2 participants");
		});

		test("Swedish markers and closing sections are known", () => {
			artefact(
				"- Något (antagande)\n- Betalning: inga belägg\n\n## Beslut\n- Två grupper\n\n## Öppna frågor\n- Vilka fler?",
			);
			expect(check().stdout).toBe(clean);
		});

		test("a code block that never ends is an error", () => {
			artefact("```mermaid\nflowchart TD\n\n- Invented");
			expect(check().stdout).toContain("code block is never closed");
		});

		test("an observation in quotation marks is an error", () => {
			artefact('- "Compares two shops in separate tabs" [F002]');
			expect(check().stdout).toContain("F002 is not a quote");
		});

		test("a quote over two blockquote lines passes", () => {
			artefact('> "I never trust\n> the delivery date" [F001]');
			expect(check().stdout).toBe(clean);
		});

		test("a fact about the study cites its sources", () => {
			artefact("Two people were interviewed in November [S01].");
			expect(check().stdout).toBe(clean);
			artefact("Two people were interviewed in November [S07].");
			expect(check().stdout).toContain("S07 does not exist");
		});
	});

	test("files: a decomposed file name on disk is the composed one in sources.md", () => {
		put("intervju-ö.txt".normalize("NFD"), "hej");
		put("x.txt", "hej");
		sources([{ id: "S01", file: "x.txt" }]);
		const list = path.join(root, EVIDENCE, "sources.md");
		writeFileSync(
			list,
			readFileSync(list, "utf-8").replace("x.txt", "intervju-ö.txt".normalize("NFC")),
		);
		expect(run("files", "shop", ".").stdout).toMatch(/^known\tS01\t.*intervju/m);
	});

	test("menu: a team template may write its lists line by line", () => {
		put("a.txt", "a");
		put(
			"catalogue.md",
			"| Slug | Title | Group | Needs one of | Needs all of | Safer from | Aliases |\n| --- | --- | --- | --- | --- | --- | --- |\n",
		);
		sources([{ id: "S01", kind: "survey", file: "a.txt", people: "9 answers" }]);
		put(
			".singularskills/templates/trust-map.md",
			"---\nslug: trust-map\ntitle: Trust map\ngroup: map\nneeds:\n  any:\n    - interview\n    - diary\n---\n",
		);
		expect(run("menu", "shop", "--catalogue", "catalogue.md").stdout).toBe(
			"Not yet   Trust map (needs one of: interview, diary)\n",
		);
	});
});

describe("the recorded checkout study", () => {
	// Recorded with the script as it was before other domains shared it. A change here is a change
	// in what research does: record it again only when that is the point of the change.
	const FIXTURES = path.join(import.meta.dirname, "__fixtures__");
	const golden: Record<string, ReturnType<typeof run>> = JSON.parse(
		readFileSync(path.join(FIXTURES, "checkout-golden.json"), "utf-8"),
	);

	test.each(Object.keys(golden))("%s prints what it printed", (args) => {
		cpSync(path.join(FIXTURES, "checkout/singularskills"), path.join(root, ".singularskills"), {
			recursive: true,
		});
		const study = path.join(REPO, "evals/research-create/fixtures/study");
		cpSync(study, path.join(root, "study"), { recursive: true });
		expect(run(...args.split(" "))).toEqual(golden[args]);
	});
});

/** A team template for `show` and the menu, with `extra` frontmatter lines. */
const teamTemplate = (slug: string, title: string, extra = "") =>
	`---\nslug: ${slug}\ntitle: ${title}\n${extra}group: understand\nneeds:\n  any: [interview]\n---\n\nOurs: ${slug}\n`;

describe("show", () => {
	const pack = (slug: string) =>
		readFileSync(
			path.join(REPO, `skills/research-create/references/artefacts/${slug}.md`),
			"utf-8",
		);

	test.each([
		["personas", "personas"],
		["Personas", "personas"],
		["user personas", "personas"],
		["journey-map", "user-journey-map"],
	])("%s prints the pack's template", (name, slug) => {
		const template = { status: 0, stdout: pack(slug), stderr: "" };
		expect(run("show", name)).toEqual(template);
		expect(run("show", ...name.split(" "))).toEqual(template);
	});

	test.each([
		["the same slug", "personas", "Our people", ""],
		["the same title", "our-people", "Personas", ""],
		["the same other name", "our-people", "Our people", "aliases: [Personas]\n"],
		["another name in a list", "our-people", "Our people", "aliases:\n  - Personas\n"],
	])("the team's own template with %s wins", (_name, slug, title, extra) => {
		const content = teamTemplate(slug, title, extra);
		put(`.singularskills/templates/research/${slug}.md`, content);
		expect(run("show", "personas")).toEqual({ status: 0, stdout: content, stderr: "" });
	});

	test("a team template is found by the other names of the one it replaces", () => {
		const content = teamTemplate("personas", "Our people");
		put(".singularskills/templates/personas.md", content);
		expect(run("show", "user-personas").stdout).toBe(content);
	});

	test("an artefact made elsewhere names its command", () => {
		const script = assemble("research");
		writeFileSync(
			path.join(path.dirname(script), "artefact-index.md"),
			"| Slug | Title | Other names | Command |\n| --- | --- | --- | --- |\n| raci-matrix | RACI matrix | RACI, who does what | /project-management-create |\n",
		);
		for (const name of ["raci", "RACI-matrix", "who does what"]) {
			expect(python(script, "show", name)).toEqual({
				status: 1,
				stdout: "",
				stderr: "RACI matrix is made by /project-management-create raci-matrix\n",
			});
		}
		rmSync(skillOf(script), { recursive: true });
	});

	test("an unknown name lists all there are", () => {
		put(".singularskills/templates/research/trust-map.md", teamTemplate("trust-map", "Trust map"));
		const { status, stdout, stderr } = run("show", "horoscope");
		expect({ status, stdout }).toEqual({ status: 1, stdout: "" });
		expect(stderr).toContain('no artefact is called "horoscope"; there are:\n');
		expect(stderr).toContain("  personas, Personas, persona, user personas, proto-personas\n");
		expect(stderr).toContain("  trust-map, Trust map\n");
	});

	test("among a team's own templates the slug wins, then the title, then the new folder", () => {
		const own = teamTemplate("personas", "Our people");
		put(".singularskills/templates/research/personas.md", own);
		put(
			".singularskills/templates/research/buyer-types.md",
			teamTemplate("buyer-types", "Buyer types", "aliases: [personas]\n"),
		);
		put(".singularskills/templates/a-old.md", teamTemplate("a-old", "Personas"));
		expect(run("show", "Personas")).toEqual({
			status: 0,
			stdout: own,
			stderr:
				'"Personas" is also a name of templates/a-old.md, templates/research/buyer-types.md\n',
		});
		const newer = teamTemplate("newer", "Trust map");
		put(".singularskills/templates/a-map.md", teamTemplate("a-map", "Trust map"));
		put(".singularskills/templates/research/newer.md", newer);
		expect(run("show", "trust map").stdout).toBe(newer);
	});

	test("an entry it cannot open stops neither show nor menu", () => {
		mkdirSync(path.join(root, ".singularskills/templates/research/folder.md"), { recursive: true });
		symlinkSync(
			path.join(root, "gone"),
			path.join(root, ".singularskills/templates/research/.#personas.md"),
		);
		const problem = "not checked: templates/research/folder.md: cannot be read\n";
		expect(run("show", "personas")).toEqual({
			status: 0,
			stdout: pack("personas"),
			stderr: problem,
		});
		const menu = run("menu", "shop");
		expect(menu.status).toBe(0);
		expect(menu.stdout).toContain(problem);
	});

	const names: Record<"same" | "different", [string, string][]> = JSON.parse(
		readFileSync(path.join(import.meta.dirname, "__fixtures__/same-names.json"), "utf-8"),
	);
	test.each(names.same)("%j is found as %j", (title, name) => {
		const content = teamTemplate("ours", title);
		put(".singularskills/templates/research/ours.md", content);
		expect(run("show", name).stdout).toBe(content);
	});
	test.each(names.different)("%j is not found as %j", (title, name) => {
		const content = teamTemplate("ours", title);
		put(".singularskills/templates/research/ours.md", content);
		expect(run("show", name).stdout).not.toBe(content);
	});
});

describe("a team's templates per domain", () => {
	test("templates/research/ gives the same menu, and wins over the old folder", () => {
		put(".singularskills/templates/personas.md", teamTemplate("personas", "Our people"));
		const old = run("menu", "shop").stdout;
		expect(old).toContain("Our people (needs");
		rmSync(path.join(root, ".singularskills"), { recursive: true });
		put(".singularskills/templates/research/personas.md", teamTemplate("personas", "Our people"));
		expect(run("menu", "shop").stdout).toBe(old);
		put(".singularskills/templates/personas.md", teamTemplate("personas", "Old people"));
		expect(run("menu", "shop").stdout).toBe(old);
	});

	test("another domain never reads the old folder", () => {
		const groups = { understand: "Understand" };
		const script = assemble("legal", {
			domain: "legal",
			git: "private",
			kinds: ["interview"],
			groups,
		});
		put(".singularskills/templates/personas.md", teamTemplate("personas", "Our people"));
		expect(python(script, "menu", "acme").stdout).toBe("");
		put(".singularskills/templates/legal/term.md", teamTemplate("term", "Term sheet"));
		expect(python(script, "menu", "acme").stdout).toContain("Term sheet");
		rmSync(skillOf(script), { recursive: true });
	});
});

describe("what the script refuses to read", () => {
	const SECRET = "The discount limit is 23 percent.";
	const PRIVATE = "sales is private: only its own skills read it";
	const HIDDEN = "it is hidden, or in a hidden folder, outside this project";
	const ignoresCase = () => {
		put("Case.txt", "x");
		return readdirSync(root).length > 0 && existsSync(path.join(root, "cASE.txt"));
	};

	/** The project in `shop/`, beside other folders; commands run in `shop/`. */
	const inShop = (script: string, ...args: string[]) => {
		const result = spawnSync("python3", [script, ...args], {
			cwd: path.join(root, "shop"),
			encoding: "utf-8",
		});
		return { status: result.status, stdout: result.stdout, stderr: result.stderr };
	};
	beforeEach(() => {
		put("shop/.singularskills/sales/acme/deal.md", SECRET);
		put("shop/study/a.txt", "Hello");
	});

	test.each([
		["as it is", ".singularskills/sales/acme/deal.md"],
		["through ../", "study/../.singularskills/sales/acme/deal.md"],
		["from outside", "../shop/.singularskills/sales/acme/deal.md"],
	])("a private domain's file, %s", (_name, file) => {
		const refused = { status: 1, stdout: "", stderr: `cannot read: ${PRIVATE}\n` };
		expect(inShop(SCRIPT, "text", file)).toEqual(refused);
		const absolute = path.join(root, "shop", file);
		expect(inShop(SCRIPT, "text", absolute, "--root", root)).toEqual(refused);
	});

	test("a private domain's file, in capitals", () => {
		if (!ignoresCase()) return;
		for (const file of [
			".singularskills/Sales/acme/deal.md",
			".SingularSkills/sales/acme/deal.md",
		]) {
			expect(inShop(SCRIPT, "text", file).stderr).toBe(`cannot read: ${PRIVATE}\n`);
		}
	});

	test("a private domain's file, through links", () => {
		symlinkSync(
			path.join(root, "shop/.singularskills/sales/acme/deal.md"),
			path.join(root, "shop/study/link.md"),
		);
		expect(inShop(SCRIPT, "text", "study/link.md").stderr).toBe(`cannot read: ${PRIVATE}\n`);
		put("store/sales/acme/deal.md", SECRET);
		mkdirSync(path.join(root, "linked"));
		symlinkSync(path.join(root, "store"), path.join(root, "linked/.singularskills"));
		for (const file of [".singularskills/sales/acme/deal.md", "../store/sales/acme/deal.md"]) {
			const args = [SCRIPT, "text", file];
			const result = spawnSync("python3", args, {
				cwd: path.join(root, "linked"),
				encoding: "utf-8",
			});
			expect(result.stderr, file).toBe(`cannot read: ${PRIVATE}\n`);
		}
	});

	test("a private domain's linked folder, by its real place", () => {
		put("dropbox/deals/acme/d.md", SECRET);
		symlinkSync(path.join(root, "dropbox/deals"), path.join(root, "shop/.singularskills/legal"));
		for (const file of [".singularskills/legal/acme/d.md", "../dropbox/deals/acme/d.md"]) {
			expect(inShop(SCRIPT, "text", file), file).toEqual({
				status: 1,
				stdout: "",
				stderr: "cannot read: legal is private: only its own skills read it\n",
			});
		}
	});

	test("a private domain's folder in letters the disk takes for the same", () => {
		const file = ".singularskills/\u017fales/acme/deal.md";
		if (!existsSync(path.join(root, "shop", file))) return;
		expect(inShop(SCRIPT, "text", file).stderr).toBe(`cannot read: ${PRIVATE}\n`);
	});

	test("reads a shared folder of Google Drive, which is a link into a hidden one", () => {
		put("Drive/.shortcut-targets-by-id/1AbC/Interviews/p1.txt", "Hello");
		mkdirSync(path.join(root, "Drive/My Drive"));
		symlinkSync(
			"../.shortcut-targets-by-id/1AbC/Interviews",
			path.join(root, "Drive/My Drive/Interviews"),
		);
		const file = "../Drive/My Drive/Interviews/p1.txt";
		expect(inShop(SCRIPT, "text", file)).toEqual({ status: 0, stdout: "Hello\n", stderr: "" });
		put("Drive/.shortcut-targets-by-id/1AbC/.ssh/key", "x");
		const key = "../Drive/.shortcut-targets-by-id/1AbC/.ssh/key";
		expect(inShop(SCRIPT, "text", key).stderr).toBe(`cannot read: ${HIDDEN}\n`);
	});

	test("reads its own files when the project lies in a hidden folder, however it is spelled", () => {
		put("repo/.claude/worktrees/x/study/a.txt", "Hello");
		put("home/.sign-in.json", "{}");
		symlinkSync(path.join(root, "repo"), path.join(root, "linkrepo"));
		const cwd = path.join(root, "repo/.claude/worktrees/x");
		symlinkSync(path.join(root, "home/.sign-in.json"), path.join(cwd, "study/s.json"));
		const text = (file: string) =>
			spawnSync("python3", [SCRIPT, "text", file], { cwd, encoding: "utf-8" });
		const linked = path.join(root, "linkrepo/.claude/worktrees/x/study");
		expect(text("study/a.txt").stdout).toBe("Hello\n");
		expect(text(path.join(linked, "a.txt")).stdout).toBe("Hello\n");
		expect(text(path.join(linked, "s.json")).stderr).toBe(`cannot read: ${HIDDEN}\n`);
	});

	test("a source on another Windows drive is read and listed", () => {
		// There, relpath raises between two drives.
		const code = [
			"import os, runpy, sys",
			"def relpath(*_): raise ValueError('path is on mount D:, start on mount C:')",
			"os.path.relpath = relpath",
			"sys.argv = sys.argv[1:]",
			"runpy.run_path(sys.argv[0], run_name='__main__')",
		].join("\n");
		put("d/p1.txt", "Hello");
		const file = path.join(root, "d/p1.txt");
		expect(python("-c", code, SCRIPT, "text", file)).toMatchObject({
			stdout: "Hello\n",
			status: 0,
		});
		const listed = python("-c", code, SCRIPT, "files", "shop", file);
		expect(listed.stdout).toMatch(/^new\t–\t[0-9a-f]{64}\t.*\/d\/p1\.txt\n$/);
	});

	test("files gives a hidden file its own state and no checksum", () => {
		put("home/.notes/i.txt", "Hello");
		const { stdout } = inShop(SCRIPT, "files", "x", "../home/.notes/i.txt");
		expect(stdout).toMatch(/^hidden\t–\t–\t/);
	});

	test("a private domain's file of another project", () => {
		put("other/.singularskills/sales/acme/deal.md", SECRET);
		const file = "../other/.singularskills/sales/acme/deal.md";
		expect(inShop(SCRIPT, "text", file).stderr).toBe(`cannot read: ${PRIVATE}\n`);
	});

	test("a hidden folder or file outside this project, whatever --root says", () => {
		put("home/.docker/config.json", '{"auths":"token"}');
		put("home/.sign-in.json", '{"auths":"token"}');
		symlinkSync(path.join(root, "home/.sign-in.json"), path.join(root, "shop/study/s.json"));
		const refused = { status: 1, stdout: "", stderr: `cannot read: ${HIDDEN}\n` };
		for (const file of ["../home/.docker/config.json", "../home/.sign-in.json", "study/s.json"]) {
			expect(inShop(SCRIPT, "text", file), file).toEqual(refused);
		}
		const home = path.join(root, "home");
		expect(inShop(SCRIPT, "text", ".docker/config.json", "--root", home)).toEqual(refused);
	});

	test.each([
		".singularskills/marketing/acme/01-strategy.md",
		".singularskills/templates/sales/x.md",
		"study/sales/notes.txt",
		".notes/today.md",
		"../other/study/a.txt",
		"../other/.singularskills/research/acme/01-discover.md",
	])("still reads %s", (file) => {
		put(path.join("shop", file), "Hello");
		expect(inShop(SCRIPT, "text", file)).toEqual({ status: 0, stdout: "Hello\n", stderr: "" });
	});

	test("a private domain reads its own folder", () => {
		const script = assemble("sales", { domain: "sales", git: "private" });
		const own = inShop(script, "text", ".singularskills/sales/acme/deal.md");
		expect(own.stdout).toBe(`${SECRET}\n`);
		rmSync(skillOf(script), { recursive: true });
	});

	test("files gives a private file its own state and no checksum", () => {
		put("shop/study/b.mov", "x");
		const { stdout } = inShop(SCRIPT, "files", "x", ".singularskills/sales", "study");
		const rows = stdout.trim().split("\n");
		expect(rows[0]).toBe("private\t–\t–\t.singularskills/sales/acme/deal.md");
		expect(rows.slice(1).map((row) => row.split("\t")[0])).toEqual(["new", "unreadable"]);
	});

	test("check compares no quote with a private source, and says so", () => {
		const evidence = "shop/.singularskills/research/x/evidence";
		const digest = sha("shop/.singularskills/sales/acme/deal.md");
		put(
			`${evidence}/sources.md`,
			`| Source | Kind | File | Date | People | Sample | Status | SHA-256 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| S01 | desk | .singularskills/sales/acme/deal.md | – | – | – | read | ${digest} |\n`,
		);
		put(
			`${evidence}/findings/S01.md`,
			"| Finding | Status | Participant | Type | Text |\n| --- | --- | --- | --- | --- |\n| F001 | current | – | quote | Something else entirely |\n",
		);
		expect(inShop(SCRIPT, "check", "x")).toEqual({
			status: 0,
			stdout: `not checked: S01: quotes not compared (${PRIVATE})\n0 errors, 0 out of date, 1 not checked\n`,
			stderr: "",
		});
	});

	test.each(["../sales/acme", "a/b", "a\\b", "..", ".", ""])("%j is not a project name", (name) => {
		for (const args of [
			["menu", name],
			["check", name],
			["files", name, "study"],
		]) {
			expect(inShop(SCRIPT, ...args)).toEqual({
				status: 2,
				stdout: "",
				stderr: `not a project name: ${name}\n`,
			});
		}
	});

	test("a project that is a link into a private folder", () => {
		mkdirSync(path.join(root, "shop/.singularskills/research"));
		symlinkSync(
			path.join(root, "shop/.singularskills/sales/acme"),
			path.join(root, "shop/.singularskills/research/x"),
		);
		for (const command of ["menu", "check"]) {
			expect(inShop(SCRIPT, command, "x")).toEqual({
				status: 2,
				stdout: "",
				stderr: `cannot read: ${PRIVATE}\n`,
			});
		}
	});
});

describe("skills that list projects", () => {
	test.each(["singular-status", "singular-report"])("%s skips the team's templates", (skill) => {
		const body = readFileSync(path.join(REPO, "skills", skill, "SKILL.md"), "utf-8");
		expect(body).toMatch(/\(skip `templates\/`/);
	});
});
