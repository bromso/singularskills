import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
	buildPackContext,
	parseSkill,
	validatePackSkill,
	validateSkill,
} from "@singularskills/skill-validator";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { genAdapters } from "./adapters.js";
import { privateDomains } from "./domains.js";
import { isPointer, replacedBy } from "./frontmatter.js";
import { genGates } from "./gates.js";
import { privateStep } from "./skill-text.js";
import { listSkills } from "./skills.js";
import { checkWorkflows, loadWorkflows } from "./workflows.js";

// What a domain project will do to its old skills: a hidden member keeps its text and gate, a
// skill turned into an artefact becomes a pointer, and a visible command makes both artefacts.

const here = import.meta.dirname;
const repoRoot = path.resolve(here, "../../..");
const skillText = (name: string) =>
	readFileSync(path.join(repoRoot, "skills", name, "SKILL.md"), "utf-8");

const FIXERS = [
	"fix-args",
	"fix-phase-files",
	"fix-frontmatter",
	"fix-disclaimer",
	"fix-compute",
	"fix-skill-text",
];

const POINTER = `---
name: finance-ratios
description: Calculate a set of financial ratios from the statements you supply. Use when the user asks how healthy the company's numbers look. Not for a forecast; see /finance-create.
disable-model-invocation: true
metadata:
  replaced-by: finance-create ratios
---

# Ratios

This skill is now an artefact. Invoke the \`finance-create\` skill for the artefact \`ratios\`, passing on: $ARGUMENTS
`;
const COMMAND = `---
name: finance-create
description: Create a finance document from the material you supply. Use when the user asks for a report on the company's numbers.
---

# Create

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

${privateStep(privateDomains(repoRoot).filter((name) => name !== "finance"))}

## Output

The document.

End the artifact with this paragraph, verbatim:

> **Not financial or tax advice.** This artifact is generated analysis for review by a qualified accountant or financial professional before any filing, reporting or decision relies on it.
`;

let root: string;
function write(file: string, content: string): void {
	const target = path.join(root, file);
	mkdirSync(path.dirname(target), { recursive: true });
	writeFileSync(target, content);
}

beforeEach(() => {
	root = mkdtempSync(path.join(tmpdir(), "pack-tools-hidden-"));
	write("skills/finance-ratios/SKILL.md", POINTER);
	write("skills/finance-create/SKILL.md", COMMAND);
	write("skills/finance-create/references/artefacts/ratios.md", "# Ratios\n");
	for (const name of ["design-empathize", "design-define-component"]) {
		write(`skills/${name}/SKILL.md`, skillText(name));
	}
	const member = skillText("design-define-component")
		.replace("\nmetadata:\n", "\ndisable-model-invocation: true\nmetadata:\n")
		.replace(/\n---\n/, "\n  replaced-by: finance-create\n---\n")
		.replace(
			" Otherwise continue here: a later phase runs on its own, behind its gate.",
			" Otherwise, unless the user names the file `02-define.md`, do not continue here: outside a run another skill makes this document. Invoke the `finance-create` skill with the project first, then anything else typed, without flags; with no project typed, leave it out.",
		);
	write(
		"skills/design-define-component/SKILL.md",
		member
			.replace("; cross-domain workflows run it too.", ".")
			.replace(
				'`"project":"<project>"` and no later',
				'`"project":"<project>"` and `"workflow":"design"`, and no later',
			),
	);
	write(
		"workflows/design.yml",
		[
			"name: design",
			"title: Design Thinking",
			"folder: design",
			"phases:",
			"  - { phase: 1, title: Empathize, artifact: 01-empathize.md, requires: [], skills: [design-empathize] }",
			"  - { phase: 2, title: Define, artifact: 02-define.md, requires: [01-empathize.md], skills: [design-define-component] }",
			"",
		].join("\n"),
	);
	write(".claude-plugin/plugin.json", '{ "name": "p", "version": "1.0.0", "description": "P" }');
	write("packages/pack-tools/hooks/gate-hook.sh", "#!/bin/sh\n");
	// The real members' generated text names the private domains, so this pack declares them too.
	for (const domain of privateDomains(repoRoot)) {
		const file = `references/${domain}/domain.json`;
		write(file, readFileSync(path.join(repoRoot, file), "utf-8"));
	}
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

test("every pointer of the real pack passes on what was typed", () => {
	const workflows = loadWorkflows(path.join(repoRoot, "workflows"));
	const pointers = listSkills(path.join(repoRoot, "skills")).filter((skill) =>
		isPointer(skill, workflows),
	);
	expect(pointers.length).toBeGreaterThan(0);
	for (const { name, content } of pointers) {
		expect(content, name).toContain("What was typed: $ARGUMENTS\n");
		expect(content, name).not.toContain("--skip-checks");
		expect(content, name).not.toMatch(/^## /m);
	}
});

test("the 18 old project-management names stay visible and lead to a document", () => {
	const leading = listSkills(path.join(repoRoot, "skills"))
		.map(({ name, content }) => ({ name, content, by: replacedBy(content) }))
		.filter(({ name, by }) => name.startsWith("project-management-") && by !== undefined);
	expect(leading.map(({ name, by }) => [name.slice("project-management-".length), by])).toEqual([
		[
			"blocker-resolution",
			"project-management-create escalation-brief, project-management-create raid-log",
		],
		["capacity-planning", "project-management-create capacity-plan"],
		["decision-log", "project-management-create decision-log"],
		["demo-prep", "project-management-create demo-script"],
		["dependency-map", "project-management-create dependency-map"],
		[
			"meeting-facilitator",
			"project-management-create meeting-agenda, project-management-create meeting-minutes",
		],
		["post-mortem", "project-management-create post-mortem"],
		["process-improvement", "project-management-create flow-review"],
		["product-vision", "project-management-create product-vision"],
		["release-notes", "project-management-create release-notes"],
		["risk-assessment", "project-management-create raid-log"],
		["roadmap", "project-management-create roadmap"],
		["sprint-metrics", "project-management-create sprint-report"],
		[
			"stakeholder-map",
			"project-management-create stakeholder-map, project-management-create raci-matrix",
		],
		["stakeholder-update", "project-management-create status-report"],
		["status-report", "project-management-create status-report"],
		["story-mapping", "project-management-create story-map"],
		[
			"velocity-analysis",
			"project-management-create delivery-forecast, project-management-create sprint-report",
		],
	]);
	for (const { name, content } of leading) {
		expect(content, name).not.toContain("disable-model-invocation");
		expect(content, name).toContain("`project-management-create` skill");
	}
});

test("the 29 old framework names stay visible and hand their framework to one command", () => {
	const slugs =
		"ada-wcag bank-partnership ccpa csa-star dora eaa-en301549 eu-ai-act fedramp financial-compliance gdpr hipaa hitrust intl-privacy iso22301 iso27001 iso27017 iso27018 iso27701 iso42001 kyc-aml lgpd nis2 nist-ai-rmf payment-network pci-dss soc2 uk-gdpr us-state-privacy vendor-tprm";
	const leading = listSkills(path.join(repoRoot, "skills")).filter(
		({ name, content }) =>
			name.startsWith("compliance-") && replacedBy(content) === "compliance-assess",
	);
	expect(leading.map(({ name }) => name.slice("compliance-".length)).join(" ")).toBe(slugs);
	for (const { name, content } of leading) {
		const slug = name.slice("compliance-".length);
		expect(content, name).not.toContain("disable-model-invocation");
		expect(content, name).not.toMatch(/\bscored\b/);
		expect(content, name).toContain(
			`Invoke the \`compliance-assess\` skill with the project first, then \`${slug}\`, then anything else typed, flags included; with no project typed, start with \`${slug}\`.`,
		);
		expect(existsSync(path.join(repoRoot, "skills", name, "scripts")), name).toBe(false);
		expect(existsSync(path.join(repoRoot, "skills", name, "references")), name).toBe(false);
	}
	for (const [slug, laws] of Object.entries({
		dora: ["DORA", "PSD2", "MiFID II"],
		"financial-compliance": ["SEC", "SOX", "FINRA"],
		"intl-privacy": ["PIPEDA", "Quebec Law 25", "PDPA", "APPI"],
		"payment-network": ["Nacha", "Visa", "Mastercard", "money transmitter", "FinCEN"],
	})) {
		const pointer = skillText(`compliance-${slug}`).split("\n---\n")[1];
		for (const law of laws) expect(pointer, slug).toContain(law);
		expect(pointer, slug).toContain("those that apply");
	}
});

describe("a pack with a hidden member and a pointer", () => {
	test("the validator knows both and accepts their frontmatter and shape", () => {
		const ctx = buildPackContext(root);
		expect([...ctx.hiddenSkills]).toEqual([
			["design-define-component", "finance-create"],
			["finance-ratios", "finance-create ratios"],
		]);
		for (const skill of listSkills(path.join(root, "skills"))) {
			const parsed = parseSkill(skill.content, skill.path);
			expect(validateSkill(parsed).errors, skill.name).toEqual([]);
			const rules = validatePackSkill(parsed, ctx).map((issue) => issue.rule);
			// The two design skills name neighbours and references this small pack does not have.
			const missing = ["skill-ref-exists", "reference-resolvable"];
			expect(
				rules.filter((rule) => !missing.includes(rule)),
				skill.name,
			).toEqual([]);
		}
		expect(
			checkWorkflows(
				loadWorkflows(path.join(root, "workflows")),
				listSkills(path.join(root, "skills")),
			),
		).toEqual([]);
	});

	test.each(FIXERS)("%s leaves every skill as it is", (fixer) => {
		const cli = path.join(repoRoot, "packages/pack-tools/dist/cli.js");
		const args = [cli, fixer, path.join(root, "skills"), "--check"];
		const { status, stdout, stderr } = spawnSync("node", args, { encoding: "utf-8" });
		expect({ status, stdout, stderr }).toEqual({ status: 0, stdout: "", stderr: "" });
	});

	test("the member keeps its gate, the pointer gets none, and both get a Gemini wrapper", () => {
		genGates(root, loadWorkflows(path.join(root, "workflows")), { check: false });
		expect(existsSync(path.join(root, "skills/design-define-component/scripts/gate.sh"))).toBe(
			true,
		);
		expect(existsSync(path.join(root, "skills/finance-ratios/scripts"))).toBe(false);
		const written = genAdapters(root, { check: false });
		for (const name of ["design-define-component", "finance-ratios"]) {
			expect(written).toContain(`adapters/gemini/commands/${name}.toml`);
		}
	});
});

describe("what the project-management commands must go on saying", () => {
	const read = (file: string) =>
		readFileSync(path.join(repoRoot, "skills", `project-management-${file}`), "utf-8");
	test.each([
		// A named file must not hide that another export was overwritten.
		["create/SKILL.md", "every time, also when the user names others"],
		// Pasted minutes count as a source, so the menu can offer the document.
		["create/SKILL.md", "pastes material such as a transcript"],
		// The files the older skills read are read here too.
		["create/SKILL.md", "read the numbered files (`00-initiate.md` to `04-improve.md`)"],
		["create/SKILL.md", "`decision-log.md` and `capacity-planning.md`"],
		["collect/SKILL.md", "such as `02-sprint.md` or `03-review.md`, is a `tracker`"],
		// A client's report is not what the steering group last heard.
		["create/SKILL.md", "for the same readers, with a date after `sent:`"],
		["create/SKILL.md", "\nreaders: <who it is for>\n"],
		// Private also when a team's own template says nothing about it.
		[
			"create/SKILL.md",
			"The stakeholder map and the escalation brief, also from a team's own template",
		],
		// Words the user typed are kept nowhere else.
		["create/SKILL.md", "Add to that file when it exists; never replace it"],
		["collect/SKILL.md", "Add to the file when it exists, never replace it"],
		["collect/SKILL.md", "Write it, if it is missing, before `told/`, `sources.md`"],
		["create/references/artefacts/delivery-forecast.md", "neither finished, open nor added"],
		["create/references/artefacts/delivery-forecast.md", "none for when they were created"],
		["create/references/artefacts/raid-log.md", "keeps its number and its impact"],
		["create/references/artefacts/sprint-report.md", "changed estimates are a term of their own"],
	])("%s: %s", (file, sentence) => {
		expect(read(file)).toContain(sentence);
	});
});
