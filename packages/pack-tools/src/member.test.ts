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
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { loadWorkflows } from "./workflows.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const INSTALLED = ["workflow", "design-define-component", "design-empathize"];

let tmp: string;
let skills: string;
let project: string;
beforeEach(() => {
	tmp = mkdtempSync(path.join(tmpdir(), "pack-tools-member-"));
	skills = path.join(tmp, "with space", "skills");
	project = path.join(tmp, "my project");
	mkdirSync(project, { recursive: true });
	for (const name of INSTALLED) {
		cpSync(path.join(repoRoot, "skills", name), path.join(skills, name), { recursive: true });
	}
});
afterEach(() => rmSync(tmp, { recursive: true, force: true }));

function member(...args: string[]) {
	const script = path.join(skills, "workflow/scripts/member.sh");
	const { status, stdout, stderr } = spawnSync("sh", [script, ...args], {
		cwd: project,
		encoding: "utf-8",
	});
	return { status, stdout, stderr };
}

const installed = (file: string) => readFileSync(path.join(skills, file), "utf-8");

describe("member.sh prints", () => {
	test("prints a member's SKILL.md", () => {
		expect(member("design-empathize")).toEqual({
			status: 0,
			stdout: installed("design-empathize/SKILL.md"),
			stderr: "",
		});
	});
	test("prints its own workflow file", () => {
		const result = member("workflow", "references/workflows/design.yml");
		expect(result.status).toBe(0);
		expect(result.stdout).toMatch(/^name: design\n/);
	});
	test("works through symlinked skill folders", () => {
		const links = path.join(tmp, "links");
		mkdirSync(links);
		for (const name of INSTALLED) symlinkSync(path.join(skills, name), path.join(links, name));
		const result = spawnSync(
			"sh",
			[path.join(links, "workflow/scripts/member.sh"), "design-empathize"],
			{ cwd: project, encoding: "utf-8" },
		);
		expect(result.stdout).toBe(installed("design-empathize/SKILL.md"));
	});
});

describe("member.sh gates", () => {
	test("runs a gate", () => {
		expect(member("design-define-component", "gate", "date-picker", project)).toEqual({
			status: 1,
			stdout: "",
			stderr: "gate: date-picker needs 01-empathize.md first\n",
		});
		const folder = path.join(project, ".singularskills/design/date-picker");
		mkdirSync(folder, { recursive: true });
		writeFileSync(path.join(folder, "01-empathize.md"), "# Empathize\n");
		expect(member("design-define-component", "gate", "date-picker", project).status).toBe(0);
		expect(member("design-define-component", "gate", "date-picker").status).toBe(0);
	});
	test("says so when a member has no gate", () => {
		expect(member("design-empathize", "gate", "date-picker", project)).toEqual({
			status: 0,
			stdout: "design-empathize has no gate\n",
			stderr: "",
		});
	});
	test("never runs a stranger's gate", () => {
		for (const name of ["review", "design", "title", "design-define"]) {
			mkdirSync(path.join(skills, name, "scripts"), { recursive: true });
			writeFileSync(path.join(skills, name, "SKILL.md"), "---\nname: x\n---\n");
			writeFileSync(path.join(skills, name, "scripts/gate.sh"), "touch ran\n");
			expect(member(name, "gate", "x", "."), name).toMatchObject({ status: 2, stdout: "" });
			expect(member(name), name).toMatchObject({ status: 2, stdout: "" });
		}
		expect(existsSync(path.join(project, "ran"))).toBe(false);
	});
});

describe("member.sh refuses", () => {
	test.each([
		[["../x"], /not a skill name/],
		[[""], /not a skill name/],
		[[], /not a skill name/],
		[["-n"], /not a skill name/],
		[["Design-empathize"], /not a skill name/],
		[["singular-init"], /singular-init is not a member of any workflow/],
		[["design-ideate"], /design-ideate is not installed next to the workflow skill/],
		[["design-define-component", "../workflow/SKILL.md"], /not a file of design-define-component/],
		[["design-define-component", "/etc/passwd"], /not a file of design-define-component/],
		[["design-define-component", "references/nope.md"], /has no file references\/nope\.md/],
		[["design-define-component", "gate"], /usage: member\.sh design-define-component gate/],
		// A project root or name cut at its spaces must not look like a gate that refuses.
		[["design-define-component", "gate", "date", "picker", "."], /not a folder: picker|usage: /],
		[["design-define-component", "gate", "date-picker", "/My", "Project"], /usage: /],
		[["design-define-component", "gate", "date-picker", "/nope"], /not a folder: \/nope/],
	])("%j", (args, reason) => {
		const result = member(...args);
		expect(result).toMatchObject({ status: 2, stdout: "" });
		expect(result.stderr).toMatch(/^member\.sh: /);
		expect(result.stderr).toMatch(reason);
	});
});

test("accepts exactly the members of the pack's workflows", () => {
	const members = new Set(
		loadWorkflows(path.join(repoRoot, "workflows")).flatMap((workflow) =>
			workflow.phases.flatMap((phase) => phase.skills),
		),
	);
	const all = readdirSync(path.join(repoRoot, "skills")).filter((name) => name !== "workflow");
	const loop = 'for n; do sh "$0" "$n" >/dev/null 2>&1; echo "$n $?"; done';
	const script = path.join(repoRoot, "skills/workflow/scripts/member.sh");
	const result = spawnSync("sh", ["-c", loop, script, ...all], { encoding: "utf-8" });
	expect(result.stdout.trim().split("\n")).toEqual(
		all.map((name) => `${name} ${members.has(name) ? 0 : 2}`),
	);
	expect(members.size).toBeGreaterThan(200);
}, 30_000);
