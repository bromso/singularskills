import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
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

/** The checked facts that `compliance-assess` prints for a framework. */
const NOTES = path.join(repoRoot, "skills/compliance-assess/references/frameworks");
const note = (slug: string): string => readFileSync(path.join(NOTES, `${slug}.md`), "utf8");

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
	const body = () => note("eu-ai-act");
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
	test.each([
		["the note", () => note("ccpa")],
		["legal-ccpa-compliance", () => skillBody("legal-ccpa-compliance")],
	])("%s has both dated thresholds", (_, text) => {
		expect(text()).toContain("$26,625,000");
		expect(text()).toContain("$28,488,750 from 1 January 2027");
		expect(text()).not.toMatch(/\$25( million|M)/);
		expect(text()).not.toMatch(/households(,| or|\/)\s?(or )?devices/);
	});
});

describe("standards", () => {
	const DOMAINS = "A&A AIS BCR CCC CEK DCS DSP GRC HRS IAM IPY I&S LOG SEF STA TVM UEM".split(" ");
	test("CSA STAR scores the 17 domains of CCM v4.1", () => {
		const body = note("csa-star");
		const codes = [...body.matchAll(/^- \*\*[^*]*\(([A-Z&]{3})[;)]/gm)].map((m) => m[1]);
		expect(codes.sort()).toEqual([...DOMAINS].sort());
		expect(body).toContain("all 17 domains");
	});
	test("ISO 27701 follows the 2025 edition", () => {
		const body = note("iso27701");
		for (const text of ["27701:2025", "Clauses 4-10", "Table A.1", "Table A.2", "Table A.3"])
			expect(body).toContain(text);
		expect(body).not.toMatch(/Annex B|Clauses 5-8/);
	});
	test.each([
		["iso27017", "ISO/IEC 27017:2026 has replaced the 2015 edition"],
		["iso27018", "ISO/IEC 27018:2025 has replaced the 2019 edition"],
	])("%s says that a newer edition exists", (slug, sentence) => {
		expect(note(slug)).toContain(sentence);
	});
});

describe("the notes of compliance-assess", () => {
	const FACTS: Record<string, string[]> = {
		ccpa: ["100,000", "45 calendar days", "15 business days", "$8,547", "1 April 2028"],
		"csa-star": ["Level 3", "207 controls", "STAR for AI"],
		dora: ["within 4 hours", "noon", "PSD2"],
		"eu-ai-act": ["2 Aug 2030", "Art 73", "7%", "Art 27", "Art 5(1a)", "AI literacy"],
		"financial-compliance": ["within four business days"],
		gdpr: ["within 72 hours"],
		hipaa: ["60 calendar days", "500 or more", "more than 500 residents", "business associates"],
		iso27017: ["27017:2026"],
		iso27018: ["27018:2025"],
		iso27701: ["they come from a published summary", "31 October 2028", "27706:2025"],
		nis2: [
			"2024/2690",
			"early warning",
			"Trust service providers: 24 hours",
			"one month",
			"progress report",
		],
		"uk-gdpr": ["within 72 hours", "5A"],
	};
	test("there is one for each framework with checked facts, and no other", () => {
		const files = Object.keys(FACTS).map((slug) => `${slug}.md`);
		expect(readdirSync(NOTES).sort()).toEqual(files.sort());
	});
	test.each(Object.entries(FACTS))("%s keeps its facts and its date", (slug, facts) => {
		const first = "Checked on 2026-12-28. Confirm at the source before relying on it.\n";
		expect(note(slug).startsWith(first)).toBe(true);
		for (const fact of facts) expect(note(slug)).toContain(fact);
		expect(note(slug)).not.toContain("This skill follows");
	});
});

describe("breach deadlines", () => {
	const table = () =>
		readFileSync(path.join(repoRoot, "references/compliance/breach-deadlines.md"), "utf8");
	/** Each rule with a limit its entry must state, so that neither the entry nor the number goes missing. */
	const REGIMES: [regime: string, limit: string][] = [
		["GDPR", "within 72 hours"],
		["GDPR (processor)", "no number of hours"],
		["UK GDPR", "within 72 hours"],
		["NIS2", "early warning within 24 hours"],
		["DORA", "within 4 hours of classification"],
		["Cyber Resilience Act", "arly warning within 24 hours"],
		["UK NIS Regulations", "no later than 72 hours"],
		["Listed companies (EU and UK)", "As soon as possible"],
		["HIPAA", "60 calendar days"],
		["FTC Health Breach Notification Rule", "60 calendar days"],
		["FTC Safeguards Rule", "no later than 30 days"],
		["SEC Form 8-K", "Within four business days"],
		["SEC Form 6-K", "Promptly"],
		["SEC Regulation S-P", "no later than 30 days"],
		["US banking", "no later than 36 hours"],
		["California", "Residents within 30 calendar days"],
		["New York", "within 30 days"],
		["Texas", "within 60 days"],
		["Data held for someone else (US states)", "ithin 24 hours in Georgia"],
		["Payment cards", "Visa within 3 calendar days"],
		["Contracts", "As each agreement says"],
		["Switzerland", "within 24 hours"],
		["EU telecoms", "within 24 hours"],
		["UK PECR", "within 72 hours"],
		["UK financial firms", "within 4 hours"],
		["Credit unions (NCUA)", "no later than 72 hours"],
		["US defense contractors", "Within 72 hours"],
		["California health facilities", "15 business days"],
	];
	const LABELS = [
		"Applies to",
		"Clock starts",
		"Deadline",
		"Tell",
		"Exceptions and late filing",
		"Source",
		"Checked",
	];
	/** The entries by name, each with its labelled lines. */
	const entries = () =>
		new Map(
			table()
				.split(/^(?=##+ )/m)
				.filter((block) => block.startsWith("### "))
				.map((block) => [
					block.slice(4, block.indexOf("\n")),
					new Map([...block.matchAll(/^- \*\*([^*:]+):\*\* (.+)$/gm)].map((m) => [m[1], m[2]])),
				]),
		);
	const field = (regime: string, label: string) => entries().get(regime)?.get(label) ?? "";
	test.each(REGIMES)("has the limit for %s", (regime, limit) => {
		expect(field(regime, "Deadline")).toContain(limit);
	});
	test("every entry has all seven lines", () => {
		const incomplete = [...entries()].filter(
			([, lines]) => LABELS.some((label) => !lines.get(label)) || lines.size !== LABELS.length,
		);
		expect(entries().size).toBeGreaterThanOrEqual(REGIMES.length);
		expect(incomplete.map(([name]) => name)).toEqual([]);
	});
	test("no line is long enough for a reading tool to cut it", () => {
		const long = table()
			.split("\n")
			.filter((line) => line.length > 1900);
		expect(long.map((line) => line.slice(0, 60))).toEqual([]);
	});
	test("the GDPR follows the establishment, not only where people live", () => {
		for (const regime of ["GDPR", "UK GDPR"])
			expect(field(regime, "Applies to")).toMatch(
				/established in the .*wherever the affected people live/,
			);
	});
	test("without an EU establishment every member state's authority is told", () => {
		expect(field("GDPR", "Tell")).toContain(
			"the authority of every member state where affected people live",
		);
	});
	test("encrypted data counts when the key was taken too", () => {
		expect(field("California", "Applies to")).toContain("encrypted and the key");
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

describe("security incident help", () => {
	const body = () => skillBody("security-incident-response");
	const live = () => {
		const start = body().indexOf("## If an incident may be happening now");
		return start < 0 ? "" : body().slice(start, body().indexOf("## Prerequisites"));
	};
	/** Runs the shipped gate hook for a `Write` of `file` in a project without any artifact. */
	function runHook(file: string): number | null {
		const project = mkdtempSync(path.join(tmpdir(), "pack-tools-incident-"));
		try {
			const input = JSON.stringify({
				tool_name: "Write",
				tool_input: { file_path: path.join(project, file), content: "x" },
			});
			const hook = path.join(repoRoot, "adapters/claude/gate-hook.sh");
			return spawnSync("bash", [hook], { input, encoding: "utf-8" }).status;
		} finally {
			rmSync(project, { recursive: true, force: true });
		}
	}
	test("comes before the gate", () => {
		expect(live().length).toBeGreaterThan(400);
		expect(live()).not.toContain("gate.sh");
	});
	test("isolates before powering off, and keeps evidence", () => {
		expect(live()).toMatch(/isolate[\s\S]*last resort/i);
		expect(live()).toMatch(/\.gitignore[^\n]*`\*`/);
		expect(live()).toContain("/compliance-breach-notification");
	});
	test("the description covers an attack in progress", () => {
		expect(body()).toMatch(/^description: .*happening now/m);
	});
	test("the hook lets the incident file through without 00-govern.md, but not the plan", () => {
		expect(runHook(".singularskills/security/acme/incidents/2026-12-28-login.md")).toBe(0);
		expect(runHook(".singularskills/security/acme/04-respond.md")).toBe(2);
	});
});

describe("sales proposal", () => {
	const body = () => skillBody("sales-proposal");
	test("writes the buyer's text to its own file", () => {
		expect(body()).toContain("`.singularskills/sales/<project>/proposal-for-buyer.md`");
		expect(body()).toContain("`proposal-for-buyer-<date>.md`");
	});
	test("says what the buyer's file never holds", () => {
		expect(body()).toMatch(/never holds[^\n]*discount limit[^\n]*approv/i);
	});
	test("04-proposal.md is internal and keeps what the close plan reads", () => {
		expect(body()).toMatch(
			/04-proposal\.md`[^\n]*internal[^\n]*options[^\n]*price[^\n]*next steps/i,
		);
	});
});

describe("incident files stay where they belong", () => {
	test("the shared report leaves live incident folders out", () => {
		expect(skillBody("singular-report")).toMatch(
			/skip `reports\/`, and every `incidents\/` folder under `security\/` or `compliance\/`/,
		);
	});
	test("the review after an incident reads its timeline and asks counsel before causes", () => {
		const body = skillBody("security-lessons-learned");
		expect(body).toContain("`.singularskills/security/<project>/incidents/`");
		expect(body).toMatch(/counsel[^\n]*before[^\n]*cause/i);
	});
	test("the live section says what the review afterwards needs", () => {
		const body = skillBody("security-incident-response");
		expect(body).toMatch(/\/security-lessons-learned[^\n]*`00-govern\.md`[^\n]*`--skip-checks`/);
		expect(body).not.toContain("has playbooks by type");
	});
	test("an account that cannot be disabled gets a new password at once", () => {
		expect(skillBody("security-incident-response")).toMatch(
			/cannot be disabled[^\n]*change its password now from a clean device/,
		);
	});
	test.each([
		"compliance-gap-analysis",
		"compliance-compliance-score",
		"compliance-compliance-reporting",
	])("%s reads the breach readiness check", (name) => {
		expect(skillBody(name)).toContain("`.singularskills/compliance/<project>/breach-readiness.md`");
	});
});

describe("breach notification does not look complete when it is not", () => {
	const body = () => skillBody("compliance-breach-notification");
	test("asks where the company is established, not only where people live", () => {
		expect(body()).toMatch(/in which countries the company is established/);
	});
	test("asks about rules for special kinds of company in one question", () => {
		expect(body()).toContain("**Only for certain kinds of company**");
	});
	test("names every country the file does not cover", () => {
		expect(body()).toMatch(/not covered here[^\n]*local counsel/);
	});
});
