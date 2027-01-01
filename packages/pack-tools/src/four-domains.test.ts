import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import { parse } from "yaml";

/** Pins what the branding, ops, development and coaching skills promise. */
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const skillsRoot = path.join(repoRoot, "skills");
const read = (file: string): string => readFileSync(path.join(repoRoot, file), "utf8");
const body = (skill: string): string => read(`skills/${skill}/SKILL.md`);
const four = readdirSync(skillsRoot)
	.filter((name) => /^(branding|ops|development|coaching)-/.test(name))
	.sort();
const skillsWith = (text: string): string[] => four.filter((name) => body(name).includes(text));
const COACHING = [
	"coaching-a11y",
	"coaching-code",
	"coaching-copy",
	"coaching-strategy",
	"coaching-ux",
];
const PROJECT_IN = [
	"branding-discover",
	"branding-guidelines",
	"branding-strategy",
	"branding-verbal",
	"branding-visual",
	"development-build",
	"development-plan",
	"development-review",
	"development-test",
	"ops-alert-audit",
	"ops-alerting",
	"ops-incident-review",
	"ops-on-call",
	"ops-reliability-review",
	"ops-runbooks",
	"ops-service-inventory",
	"ops-slos",
];
const SUBJECT: Record<string, string> = {
	branding: "the brand, a client's too, never a competitor, an agency or a person",
	ops: "the system that is run; a service or a journey that belongs to a system with a folder goes in that folder",
	development: "the feature or the change, never the repository",
};
const OPS_ALL = four.filter((n) => n.startsWith("ops-"));
const WHAT: Record<string, string> = {
	"branding-strategy":
		"who the brand is for, what it offers them, and what the owner has already decided",
	"branding-verbal": "who reads the texts, and two or three of the brand's own texts",
	"branding-visual": "the logo, colours and typefaces in use, and where they are used",
	"branding-guidelines": "the brand's own rules, wherever they are written",
	"ops-slos": "what users do that must work, and past request counts",
	"ops-alerting": "the target, and the monitoring tool",
	"ops-runbooks":
		"the alerts that page today, the most common incidents, the deploy tool, and which role to call",
	"ops-on-call": "how many are in the rotation, in which time zones, and the hours to cover",
	"ops-reliability-review":
		"the targets, what was agreed to happen when they are missed, and counts of good and valid events",
	"development-build": "the plan, or what to build",
};
const WHICH_PROJECT =
	"**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is <subject>. When the first word typed is not its name, use the only folder in `.singularskills/<folder>/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.";
const MISSING =
	"**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: <what>. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer.";
const KEEP = "When the file exists, read it first and keep what this request does not change.";
const KEEP_IN = [
	"branding-audit",
	"branding-discover",
	"branding-guidelines",
	"branding-strategy",
	"branding-verbal",
	"branding-visual",
	"development-plan",
	"development-test",
	"ops-alert-audit",
	"ops-alerting",
	"ops-incident-review",
	"ops-on-call",
	"ops-runbooks",
	"ops-service-inventory",
	"ops-slos",
];
const WHAT_IS_REVIEWED =
	"**What is reviewed, and where the report goes.** When neither the request nor this conversation says what to review, ask once. In a workflow `<project>` is the run's project, and a new report goes above the old one, whatever that was about. Otherwise it is the name of the file, folder or page, without its ending. When the report already there is about another path (its `Reviewed:` line tells, otherwise its text), leave it alone and put as many parent folders first as it takes to tell them apart (`auth-index`). A new date or commit of the same path is the same report. When the user names a file for the report, write it there instead.";
const EARLIER_REPORTS =
	"**The report belongs to the author.** Before you write under `.singularskills/coaching/<project>/`, write `.gitignore` there with the single line `*` if it is missing, also when older reports already lie there. Open an earlier report by its path, since a search may not list it. Begin with `Reviewed: <path or address>, <date>, <commit or version, if it has one>`, then what has been taken up since last time and what has come back, then the new review; the earlier report stays below, word for word apart from a secret. Say last in your reply that the report exists only here and that `/singular-report`, and git where there is one, leave it out; when `git ls-files` lists it, say instead that git goes on taking it. In a file the user named, say only whether git takes that file.";

describe("nothing refused, nothing lost", () => {
	test("there are 28 skills", () => expect(four).toHaveLength(28));
	test("no phase requires a file, and no gate is left", () => {
		for (const name of ["branding", "ops", "development"]) {
			const { phases } = parse(read(`workflows/${name}.yml`)) as {
				phases: { requires: string[] }[];
			};
			expect(
				phases.flatMap((p) => p.requires),
				name,
			).toEqual([]);
		}
		expect(four.filter((n) => existsSync(path.join(skillsRoot, n, "scripts/gate.sh")))).toEqual([]);
	});
	test("no refusal", () => {
		const refuses = /has not been completed for|No plan exists for|No brand guidelines found/;
		expect(four.filter((n) => refuses.test(body(n)))).toEqual([]);
	});
	test("WHICH PROJECT in exactly its 17", () => {
		expect(PROJECT_IN).toHaveLength(17);
		expect(skillsWith("**Which project.**")).toEqual(PROJECT_IN);
		for (const n of PROJECT_IN) {
			const domain = n.split("-")[0];
			expect(body(n), n).toContain(
				WHICH_PROJECT.replace("<subject>", SUBJECT[domain]).replace("<folder>", domain),
			);
		}
	});
	test("MISSING in exactly the ten, each with its own words", () => {
		expect(Object.keys(WHAT)).toHaveLength(10);
		expect(skillsWith("**When an earlier file is missing,**")).toEqual(Object.keys(WHAT).sort());
		for (const [n, what] of Object.entries(WHAT))
			expect(body(n), n).toContain(MISSING.replace("<what>", what));
	});
	test("KEEP in exactly its 15", () => {
		expect(KEEP_IN).toHaveLength(15);
		expect(skillsWith(KEEP)).toEqual(KEEP_IN);
	});
	test("nothing is asked twice", () => {
		expect(Object.keys(WHAT).filter((n) => /ask once/i.test(body(n)))).toEqual([]);
		expect(OPS_ALL.filter((n) => body(n).includes("with several, ask which"))).toEqual([]);
	});
	test("WHAT IS REVIEWED and EARLIER REPORTS in the five coaching skills", () => {
		expect(skillsWith(WHAT_IS_REVIEWED)).toEqual(COACHING);
		expect(skillsWith(EARLIER_REPORTS)).toEqual(COACHING);
		expect(COACHING.filter((n) => body(n).includes("--skip-checks"))).toEqual([]);
	});
	test("the conductor gives a rebrand its own name", () => {
		expect(body("workflow")).toContain("**A new identity for a brand that already has a folder**");
	});
	test("the trail names coaching", () => {
		expect(read("references/memory/trail.md")).toContain("`coaching/<project>/`");
	});
});
