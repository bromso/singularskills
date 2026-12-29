import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SHARED_PREFIXES as VALIDATOR_SHARED_PREFIXES } from "@singularskills/skill-validator";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import {
	SHARED_PREFIXES,
	canonical,
	genReferences,
	parentReferenceLinks,
	referenceLinks,
} from "./references.js";
import { listSkills } from "./skills.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

let root: string;
beforeEach(() => {
	root = mkdtempSync(path.join(tmpdir(), "pack-tools-refs-"));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function write(file: string, content: string): void {
	const full = path.join(root, file);
	mkdirSync(path.dirname(full), { recursive: true });
	writeFileSync(full, content);
}

const read = (file: string) => readFileSync(path.join(root, file), "utf-8");
const exists = (file: string) => existsSync(path.join(root, file));

function skill(name: string, body: string): void {
	write(`skills/${name}/SKILL.md`, `---\nname: ${name}\ndescription: Do it.\n---\n\n${body}\n`);
}

describe("referenceLinks", () => {
	test("returns each distinct references/ inline-code path without its fragment", () => {
		expect(
			referenceLinks(
				"Read `references/a.md` and `references/a.md#step-2`, then `references/guides/b.md`; not references/c.md.",
			),
		).toEqual(["a.md", "guides/b.md"]);
	});
});

describe("shared reference prefixes", () => {
	test("a stacks/, memory/ or evidence/ link resolves to the shared folder, not the domain's", () => {
		expect(canonical("development", "stacks/bun-react-ts.md")).toBe(
			"references/stacks/bun-react-ts.md",
		);
		expect(canonical("design", "memory/trail.md")).toBe("references/memory/trail.md");
		expect(canonical("design", "wcag-criteria.md")).toBe("references/design/wcag-criteria.md");
		expect(canonical("research", "evidence/evidence.py")).toBe("references/evidence/evidence.py");
		expect(canonical("research", "domain.json")).toBe("references/research/domain.json");
		expect(SHARED_PREFIXES).toEqual(["stacks/", "memory/", "evidence/"]);
		expect(SHARED_PREFIXES).toEqual(VALIDATOR_SHARED_PREFIXES);
	});

	test("gen-references copies a shared profile into a consuming skill of any domain", () => {
		write("references/stacks/p.md", "# Profile\n");
		skill("development-test", "Read `references/stacks/p.md`.");
		expect(genReferences(root, { check: false })).toEqual([
			"skills/development-test/references/stacks/p.md",
		]);
		expect(read("skills/development-test/references/stacks/p.md")).toBe("# Profile\n");
		expect(genReferences(root, { check: true })).toEqual([]);
	});
});

describe("genReferences", () => {
	test("a folder link copies its files, but never what Python left behind", () => {
		write("references/evidence/evidence.py", "print(1)\n");
		write("references/evidence/reading.py", "X = 1\n");
		write("references/evidence/__pycache__/reading.cpython-314.pyc", "x");
		skill("legal-create", "Run the script in `references/evidence/`.");
		const expected = ["evidence.py", "reading.py"].map(
			(file) => `skills/legal-create/references/evidence/${file}`,
		);
		expect(genReferences(root, { check: false })).toEqual(expected);
		expect(exists("skills/legal-create/references/evidence/__pycache__")).toBe(false);
		expect(genReferences(root, { check: true })).toEqual([]);
	});

	test("copies canonical files into consumers and reports drift with --check", () => {
		write("references/design/template.md", "# Template\n");
		write("references/design/unused.md", "# Unused\n");
		skill("design-define", "Use `references/template.md` and `references/own.md`.");
		write("skills/design-define/references/own.md", "# Own\n");
		skill("design-test", "Use `references/template.md#scope`.");
		write("skills/design-test/references/template.md", "# Stale\n");
		skill("design-ideate", "No links.");
		write("skills/design-ideate/references/unused.md", "# Unused\n");
		write("skills/design-ideate/references/notes.md", "# Single consumer, unlinked\n");

		const expected = [
			"skills/design-define/references/template.md",
			"skills/design-ideate/references/unused.md",
			"skills/design-test/references/template.md",
		];
		expect(genReferences(root, { check: true }).sort()).toEqual(expected);
		expect(exists("skills/design-define/references/template.md")).toBe(false);
		expect(read("skills/design-test/references/template.md")).toBe("# Stale\n");

		expect(genReferences(root, { check: false }).sort()).toEqual(expected);
		expect(read("skills/design-define/references/template.md")).toBe("# Template\n");
		expect(read("skills/design-test/references/template.md")).toBe("# Template\n");
		expect(read("skills/design-define/references/own.md")).toBe("# Own\n");
		expect(exists("skills/design-ideate/references/unused.md")).toBe(false);
		expect(read("skills/design-ideate/references/notes.md")).toBe("# Single consumer, unlinked\n");
		expect(genReferences(root, { check: true })).toEqual([]);
	});

	test("resolves references/workflows/<name>.yml to workflows/<name>.yml", () => {
		write("workflows/design.yml", "name: design\n");
		write("workflows/legal.yml", "name: legal\n");
		write("references/singular/guide.md", "# Guide\n");
		skill("workflow", "Load `references/workflows/design.yml`.");
		write("skills/workflow/references/workflows/legal.yml", "name: legal\n");

		expect(genReferences(root, { check: false }).sort()).toEqual([
			"skills/workflow/references/workflows/design.yml",
			"skills/workflow/references/workflows/legal.yml",
		]);
		expect(read("skills/workflow/references/workflows/design.yml")).toBe("name: design\n");
		expect(exists("skills/workflow/references/workflows")).toBe(true);
		expect(exists("skills/workflow/references/workflows/legal.yml")).toBe(false);
	});

	test("removes directories it empties", () => {
		write("references/design/template.md", "# Template\n");
		skill("design-ideate", "No links.");
		write("skills/design-ideate/references/template.md", "# Template\n");
		genReferences(root, { check: false });
		expect(exists("skills/design-ideate/references")).toBe(false);
	});

	test("throws on a ../ link to another folder's references", () => {
		skill("singular-status", "Read `../workflow/references/run-log.md`.");
		expect(() => genReferences(root, { check: true })).toThrow(
			"singular-status: `../workflow/references/run-log.md` reaches outside the skill; bundle it under references/ or describe it",
		);
	});

	test("throws on a link that resolves nowhere", () => {
		skill("design-define", "Use `references/missing.md`.");
		expect(() => genReferences(root, { check: true })).toThrow(
			"design-define: `references/missing.md` resolves to neither references/design/missing.md nor a file inside the skill",
		);
	});
});

describe("the real pack", () => {
	test("is in sync with references/ and workflows/", () => {
		expect(genReferences(repoRoot, { check: true })).toEqual([]);
	});

	test("a skill with the evidence script has all it reads beside it, and no old copy", () => {
		const skills = listSkills(path.join(repoRoot, "skills"));
		const has = (name: string, file: string) =>
			existsSync(path.join(repoRoot, "skills", name, "references", file));
		expect(skills.filter(({ name }) => has(name, "evidence.py"))).toEqual([]);
		const users = skills.filter(({ name }) => has(name, "evidence/evidence.py"));
		expect(users.map(({ name }) => name)).toEqual(
			expect.arrayContaining([
				"project-management-collect",
				"project-management-create",
				"research-collect",
				"research-create",
			]),
		);
		for (const { name, domain } of users) {
			const own = path.join(repoRoot, "skills", name, "references/domain.json");
			expect(JSON.parse(readFileSync(own, "utf-8")).domain, name).toBe(domain);
			for (const file of [
				"artefact-catalogue.md",
				"evidence/reading.py",
				"evidence/artefact-index.md",
				"evidence/private-domains.json",
			]) {
				expect(has(name, file), `${name}: ${file}`).toBe(true);
			}
			// Claude Code compares a command with this rule letter by letter.
			const text = readFileSync(path.join(repoRoot, "skills", name, "SKILL.md"), "utf-8");
			const script = "${CLAUDE_SKILL_DIR}/references/evidence/evidence.py";
			expect(text, name).toContain(
				`\nallowed-tools: Bash(python3 "${script}":*), Bash(python3 ${script}:*)\n`,
			);
			expect(text, name).toContain(`\`python3 "${script}" <command>\``);
			// The permission ends with the user's next message and returns with the skill.
			expect(text, name).toMatch(
				/without a permission question until the user's next message\. After an answer from the user, invoke this skill again/,
			);
		}
	});

	test("every references/ link in every skill resolves inside that skill, with no ../ links", () => {
		for (const skill of listSkills(path.join(repoRoot, "skills"))) {
			expect(parentReferenceLinks(skill.content), skill.name).toEqual([]);
			const dir = path.dirname(skill.path);
			for (const link of referenceLinks(skill.content)) {
				expect(existsSync(path.join(dir, "references", link)), `${skill.name}: ${link}`).toBe(true);
			}
		}
	});
});
