import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, test } from "vitest";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const ITEMS = path.join(repoRoot, "skills/compliance-assess/scripts/items.sh");
const MEMBER = path.join(repoRoot, "skills/workflow/scripts/member.sh");

const HEAD = "---\nskill: compliance-assess\nproject: acme\n---\n\n";
const DONE = `${HEAD}# SOC 2\n\n| CC1.1 | Met |\n\n## Open questions\n- none\n`;
const STARTED = `${HEAD}# GDPR\n\n| Art 5 | Met |\n`;
const LIST = "**Frameworks to assess:**";

let root: string;
let folder: string;
beforeEach(() => {
	root = path.join(mkdtempSync(path.join(tmpdir(), "pack-tools-items-")), "my project");
	folder = path.join(root, ".singularskills/compliance/acme");
	mkdirSync(path.join(folder, "01-assess"), { recursive: true });
});
afterEach(() => rmSync(path.dirname(root), { recursive: true, force: true }));

function run(script: string, args: string[], shell = "sh") {
	const { status, stdout, stderr } = spawnSync(shell, [script, ...args], {
		cwd: root,
		encoding: "utf-8",
	});
	return { status, stdout, stderr };
}
const scope = (...lines: string[]) =>
	writeFileSync(
		path.join(folder, "00-scope.md"),
		`# Scope\n\n## Frameworks to assess\n\n${lines.join("\n")}\n`,
	);
const assessed = (name: string, text: string) =>
	writeFileSync(path.join(folder, "01-assess", `${name}.md`), text);

describe.each(["sh", "bash", "dash"].filter((shell) => spawnSync(shell, ["-c", ":"]).status === 0))(
	"items.sh missing, in %s",
	(shell) => {
		const missing = (project = "acme") => run(ITEMS, ["missing", project, root], shell);
		const says = (line: string, status: number) => ({ status, stdout: `${line}\n`, stderr: "" });

		test("names what is missing", () => {
			scope(`${LIST} soc2, gdpr`, "**Not assessed now:** ccpa (next year)");
			assessed("soc2", DONE);
			expect(missing()).toEqual(says("missing: gdpr", 1));
		});
		test("an empty file is missing", () => {
			scope(`${LIST} soc2, gdpr`);
			assessed("soc2", DONE);
			assessed("gdpr", "\n  \n");
			expect(missing()).toEqual(says("missing: gdpr", 1));
		});
		test("a half-written file is not done", () => {
			scope(`${LIST} soc2, gdpr, nis2`);
			assessed("soc2", DONE);
			assessed("gdpr", STARTED);
			expect(missing()).toEqual(says("missing: gdpr (started), nis2", 1));
		});
		test("a file from before the run log counts", () => {
			scope(`${LIST} gdpr`);
			assessed("gdpr", "# GDPR\n\nAll of it.\n");
			expect(missing()).toEqual(says("complete", 0));
		});
		test("says when all are finished, from the project root too", () => {
			scope(`${LIST} soc2, soc2 , iso27001`);
			assessed("soc2", DONE);
			assessed("iso27001", DONE.replaceAll("\n", "\r\n"));
			expect(missing()).toEqual(says("complete", 0));
			expect(run(ITEMS, ["missing", "acme"], shell)).toEqual(says("complete", 0));
		});
		test("says when there is no list", () => {
			expect(missing()).toEqual(says("no list", 1));
			scope("Nothing yet.");
			expect(missing()).toEqual(says("no list", 1));
			scope(LIST);
			expect(missing()).toEqual(says("no list", 1));
			for (const left of ["", " none", " none (yet)", " -", " (next year)"]) {
				scope(LIST, `**Not assessed now:**${left}`);
				expect(missing(), left).toEqual(says("no list", 1));
			}
			scope("**Not assessed now:** ccpa (next year)");
			expect(missing()).toEqual(says("no list", 1));
		});
		test("a list from which every framework was taken off is complete", () => {
			for (const first of ["", " ", " none", "\r"]) {
				scope(`${LIST}${first}`, "- **Not assessed now:** soc2 (auditor's report), gdpr (2027)");
				expect(missing(), first).toEqual(says("complete", 0));
			}
		});
		test("reads every list, so that a second one hides nothing", () => {
			assessed("soc2", DONE);
			scope(`${LIST} soc2`, `${LIST} soc2, gdpr`);
			expect(missing()).toEqual(says("missing: gdpr", 1));
			scope(LIST, "**Not assessed now:** ccpa (next year)", `${LIST} soc2, gdpr`);
			expect(missing()).toEqual(says("missing: gdpr", 1));
		});
		test("reads files with Windows line ends", () => {
			scope(`${LIST} soc2, gdpr\r`);
			assessed("soc2", DONE.replaceAll("\n", "\r\n"));
			assessed("gdpr", STARTED.replaceAll("\n", "\r\n"));
			expect(missing()).toEqual(says("missing: gdpr (started)", 1));
		});
		test("refuses a name that is not a file name", () => {
			scope(`${LIST} SOC 2, gdpr`);
			expect(missing()).toMatchObject({ status: 2, stdout: "" });
			expect(missing().stderr).toContain("not a framework name: SOC 2");
			writeFileSync(path.join(folder, "x.md"), DONE);
			scope(`${LIST} soc2, ../x`);
			expect(missing()).toMatchObject({ status: 2, stdout: "" });
			expect(missing().stderr).toContain("not a framework name: ../x");
			scope(`${LIST} *`);
			expect(missing().stderr).toContain("not a framework name: *");
		});
		test.each(["../acme", "", "-x", "a/b", "."])("refuses the project %j", (project) => {
			expect(missing(project)).toMatchObject({ status: 2, stdout: "" });
		});
		test("refuses a root that is not a folder, or cut at its spaces", () => {
			expect(run(ITEMS, ["missing", "acme", "/nope"], shell).status).toBe(2);
			expect(run(ITEMS, ["missing", "acme", "/My", "Project"], shell).status).toBe(2);
		});
		test("writes nothing", () => {
			scope(`${LIST} soc2`);
			missing();
			expect(readdirSync(root, { recursive: true }).length).toBe(5);
		});
	},
);

describe("items.sh note", () => {
	test("prints the checked facts", () => {
		const result = run(ITEMS, ["note", "eu-ai-act"]);
		expect(result.status).toBe(0);
		expect(result.stdout).toContain("2 Dec 2027");
	});
	test("says when there is none", () => {
		expect(run(ITEMS, ["note", "lgpd"])).toEqual({
			status: 0,
			stdout: "no note for lgpd\n",
			stderr: "",
		});
	});
	test.each([["note"], ["note", "../../SKILL"], ["note", "SOC 2"], ["nope", "x"], []])(
		"refuses %j %j",
		(...args) => {
			expect(run(ITEMS, args as string[])).toMatchObject({ status: 2, stdout: "" });
		},
	);
});

describe("through the conductor's member.sh", () => {
	test("gives the same answer as the script itself", () => {
		scope(`${LIST} soc2, gdpr`);
		assessed("soc2", DONE);
		for (const args of [
			["missing", "acme", root],
			["missing", "acme"],
			["missing", "../acme"],
			["note", "lgpd"],
			["note", "nis2"],
		])
			expect(run(MEMBER, ["compliance-assess", ...args]), args.join(" ")).toEqual(run(ITEMS, args));
	});
	test("refuses a member without the script", () => {
		for (const command of ["missing", "note"]) {
			const result = run(MEMBER, ["design-empathize", command, "acme"]);
			expect(result).toMatchObject({ status: 2, stdout: "" });
			expect(result.stderr).toContain("design-empathize has no scripts/items.sh");
		}
	});
});
