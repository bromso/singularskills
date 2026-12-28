import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

/**
 * Pins dated legal facts and safety text in the shipped files, so an outdated one cannot return
 * unnoticed. The sources are in docs/superpowers/plans/2026-12-28-corrections-facts.md.
 */
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

const skillBody = (name: string): string =>
	readFileSync(path.join(repoRoot, "skills", name, "SKILL.md"), "utf8");

/** Every Markdown file a user can meet: the skills, their references and the docs site. */
function shipped(): { file: string; text: string }[] {
	return ["skills", "references", "apps/docs/content"].flatMap((root) =>
		readdirSync(path.join(repoRoot, root), { recursive: true, encoding: "utf8" })
			.filter((file) => /\.mdx?$/.test(file))
			.map((file) => ({
				file: path.join(root, file),
				text: readFileSync(path.join(repoRoot, root, file), "utf8"),
			})),
	);
}

describe("EU AI Act", () => {
	const body = () => skillBody("compliance-eu-ai-act");
	test("gives the dates of Regulation (EU) 2026/1744", () => {
		for (const text of ["2026/1744", "2 Dec 2027", "2 Aug 2028", "2 Aug 2026", "2 Dec 2026"])
			expect(body()).toContain(text);
	});
	test("no shipped file has the old high-risk dates", () => {
		const old = /Annex III: Aug(ust)? 2026|Annex I: Aug(ust)? 2027/;
		const hits = shipped().filter((f) => old.test(f.text));
		expect(hits.map((f) => f.file)).toEqual([]);
	});
	test("transparency duties name their article", () => {
		for (const text of ["Art 50(1)", "Art 50(2)", "Art 50(4)"]) expect(body()).toContain(text);
	});
	test("asks whether the user is provider or deployer", () => {
		expect(body()).toMatch(/provider or deployer/i);
		expect(body()).toContain("Art 26");
	});
});

describe("California", () => {
	test.each(["compliance-ccpa", "legal-ccpa-compliance"])(
		"%s has both dated thresholds",
		(name) => {
			expect(skillBody(name)).toContain("$26,625,000");
			expect(skillBody(name)).toContain("$28,488,750 from 1 January 2027");
			expect(skillBody(name)).not.toMatch(/\$25( million|M)/);
			expect(skillBody(name)).not.toMatch(/households(,| or|\/)\s?(or )?devices/);
		},
	);
});

describe("standards", () => {
	const DOMAINS = "A&A AIS BCR CCC CEK DCS DSP GRC HRS IAM IPY I&S LOG SEF STA TVM UEM".split(" ");
	test("CSA STAR scores the 17 domains of CCM v4.1", () => {
		const body = skillBody("compliance-csa-star");
		const codes = [...body.matchAll(/^ {3}- \*\*[^*]*\(([A-Z&]{3})[;)]/gm)].map((m) => m[1]);
		expect(codes.sort()).toEqual([...DOMAINS].sort());
		expect(body).toContain("all 17 domains");
	});
	test("ISO 27701 follows the 2025 edition", () => {
		const body = skillBody("compliance-iso27701");
		for (const text of ["27701:2025", "Clauses 4-10", "Table A.1", "Table A.2", "Table A.3"])
			expect(body).toContain(text);
		expect(body).not.toMatch(/Annex B|Clauses 5-8/);
	});
	test.each([
		["compliance-iso27017", "27017:2026"],
		["compliance-iso27018", "27018:2025"],
	])("%s says that a newer edition exists", (name, edition) => {
		expect(skillBody(name)).toContain(edition);
	});
});

describe("breach deadlines", () => {
	const table = () =>
		readFileSync(path.join(repoRoot, "references/compliance/breach-deadlines.md"), "utf8");
	const REGIMES = [
		"GDPR",
		"UK GDPR",
		"NIS2",
		"DORA",
		"Cyber Resilience Act",
		"HIPAA",
		"FTC Safeguards Rule",
		"SEC Form 8-K",
		"SEC Regulation S-P",
		"US banking",
		"California",
		"New York",
		"Texas",
		"Payment cards",
		"Contracts",
	];
	test.each(REGIMES)("has a complete row for %s", (regime) => {
		const row = table()
			.split("\n")
			.find((line) => line.startsWith(`| **${regime}**`));
		expect(row, regime).toBeDefined();
		const cells = (row as string)
			.split("|")
			.slice(1, -1)
			.map((cell) => cell.trim());
		expect(cells).toHaveLength(8);
		expect(cells.every((cell) => cell !== "")).toBe(true);
	});
	test("a proposed change is not presented as law", () => {
		expect(table()).toMatch(/96 hours[^\n]*not law/i);
	});
	test("no shipped file has the old starting points", () => {
		const old = [
			/varies 30-90 days/,
			/GLBA — 36 hours/,
			/Form 8-K, 4 business days for material/,
			/Within 24 hours \|$/m,
		];
		const hits = shipped().flatMap((f) =>
			old.filter((re) => re.test(f.text)).map((re) => `${f.file}: ${re}`),
		);
		expect(hits).toEqual([]);
	});
});

describe("breach notification stands alone", () => {
	const body = () => skillBody("compliance-breach-notification");
	test("has no gate and no workflow", () => {
		const gate = "skills/compliance-breach-notification/scripts/gate.sh";
		expect(existsSync(path.join(repoRoot, gate))).toBe(false);
		expect(body()).not.toMatch(/^ {2}workflow:|--skip-checks|\*\*Part of a workflow\.\*\*/m);
	});
	test("a live breach is kept out of git and out of the run log", () => {
		expect(body()).toContain(".singularskills/compliance/<project>/incidents/<date>-<slug>.md");
		expect(body()).toMatch(/\.gitignore[^\n]*`\*`/);
		expect(body()).toMatch(/append nothing to `\.singularskills\/log\.jsonl`/);
	});
	test("reads the deadline table and sends people to counsel first", () => {
		expect(body()).toContain("`references/breach-deadlines.md`");
		expect(body()).toMatch(/counsel/i);
		expect(body().search(/counsel/i)).toBeLessThan(body().search(/what went wrong|cause/i));
	});
});
