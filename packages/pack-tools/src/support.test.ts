import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { parse } from "yaml";

/**
 * Pins what the support skills promise: no refusal for a missing earlier file and nothing lost,
 * figures that say how they were counted, text for customers apart from what stays inside, and
 * no employee scored.
 */
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const skillsRoot = path.join(repoRoot, "skills");
const body = (skill: string): string =>
	readFileSync(path.join(skillsRoot, skill, "SKILL.md"), "utf8");
const allSkills = readdirSync(skillsRoot).filter((name) =>
	existsSync(path.join(skillsRoot, name, "SKILL.md")),
);
const skillsWith = (text: string): string[] =>
	allSkills.filter((name) => body(name).includes(text));

const PHASES = [
	"support-journey-map",
	"support-taxonomy",
	"support-knowledge-base",
	"support-macros",
	"support-escalation",
	"support-service-levels",
	"support-health-review",
];

const WHICH_PROJECT =
	"**Which project.** Settle this before you append the `started` line. The project is the user's own product or company, never a customer. When the first word typed is not its name, take the project from the request or this conversation, or use the only folder in `.singularskills/support/`; when none of these gives it, ask. When `<project>` has no folder there but a similar name has, ask whether that one is meant.";

const WHAT_IS_THERE =
	"**What is already there stays.** When a file you are about to write exists, whether it is the artifact, another file in this folder or one the user names, read it first, change only what the request or newer material changes, and keep the rest. Say in your reply what you changed, and never drop a category, a policy line or a target without saying so.";

const SCRIPTS =
	"Scripts read the export where the user keeps it and write only counts, times, shares, ticket numbers and `acct-` identifiers, never ticket text, names, emails, phone numbers or raw account IDs. `acct-` identifiers go only to `private/`. None of what is forbidden stands in the script itself either; the address of an automatic sender may.";

const reference = (name: string): string =>
	readFileSync(path.join(repoRoot, "references/support", name), "utf8");
const metrics = reference("support-metrics.md");
/** Every text of the domain that a session reads. */
const domainTexts = (): [string, string][] => [
	...allSkills
		.filter((name) => name.startsWith("support-"))
		.map((name): [string, string] => [name, body(name)]),
	["support-metrics.md", metrics],
	["service-recovery.md", reference("service-recovery.md")],
];

const missing = (what: string): string =>
	`**When one is missing,** use what the user gives instead: an export, tickets, a policy, their own report or an answer. Ask once, together with any other question, for what is still needed: ${what}. When something useful can be written without the answer, write it and put the question in your reply. List what is missing under **Open questions** and never fill it with a guess. With nothing at all to build on, write no file, append the \`finished\` line of **Record the run** with \`"artifact":null\` and \`"note":"no material; nothing written"\`, say so and stop.`;

describe("a phase never refuses for a missing earlier file", () => {
	test("no support phase requires a file, and no gate is left", () => {
		const workflow = parse(readFileSync(path.join(repoRoot, "workflows/support.yml"), "utf8")) as {
			phases: { requires: string[] }[];
		};
		expect(workflow.phases.map((phase) => phase.requires)).toEqual([[], [], [], [], [], [], []]);
		const gates = allSkills.filter(
			(name) =>
				name.startsWith("support-") && existsSync(path.join(skillsRoot, name, "scripts/gate.sh")),
		);
		expect(gates).toEqual([]);
	});
	test.each([
		["support-taxonomy", "the reasons customers get in touch, or an export"],
		["support-knowledge-base", "the questions customers ask most, and what the help centre holds"],
		[
			"support-macros",
			"the situations to write for, what agents may offer, and which help desk the replies go into",
		],
		["support-escalation", "the teams, and who is on call"],
		["support-service-levels", "support hours, agents and their hours, and tickets per day"],
		["support-health-review", "a ticket export for the period"],
	])("%s works from what the user gives, and never from a guess", (skill, what) => {
		expect(body(skill)).toContain(missing(what));
	});
	test("the seven phase skills settle which project before they log or write", () => {
		expect(skillsWith(WHICH_PROJECT)).toEqual([...PHASES].sort());
	});
	test("saved replies are not held back until the voice is confirmed", () => {
		expect(body("support-macros")).not.toContain("confirm it with the user before writing macros");
	});
});

describe("nothing already there is lost", () => {
	test("six phase skills change only what was asked for", () => {
		expect(skillsWith(WHAT_IS_THERE)).toEqual(PHASES.slice(0, 6).sort());
	});
	test("each period's health review is kept, and an older month never replaces a newer one", () => {
		const text = body("support-health-review");
		expect(text).toContain("when it ends later, leave it");
		expect(text).toContain(
			"Only a review of this same period that you wrote earlier in this conversation is replaced without being moved.",
		);
	});
});

describe("the account script reads the exports people have", () => {
	let dir = "";
	beforeAll(() => {
		dir = mkdtempSync(path.join(tmpdir(), "support-acct-"));
		const code = /```python\n([\s\S]*?)```/.exec(metrics)?.[1] ?? "";
		writeFileSync(path.join(dir, "acct.py"), code);
	});
	afterAll(() => rmSync(dir, { recursive: true, force: true }));
	const run = (content: string | Buffer) => {
		writeFileSync(path.join(dir, "export.csv"), content);
		return spawnSync("python3", ["-I", "acct.py", "export.csv", "account_id"], {
			cwd: dir,
			encoding: "utf8",
		});
	};
	test.each([
		["a comma file", "ticket,account_id\n1,1042\n"],
		["a byte-order mark with the ID first", "\uFEFFaccount_id,ticket\n1042,1\n"],
		[
			"semicolons and Windows letters",
			Buffer.from("ticket;city;account_id\n1;Malmö, Skåne;1042\n", "latin1"),
		],
		["a number that a spreadsheet wrote", "ticket,account_id\n1,1042.0\n"],
	])("%s", (_name, content) => {
		const result = run(content);
		expect(result.stderr).toBe("0 rows without an account ID\n");
		expect(result.stdout).toBe("acct-216da54b 1042\n");
	});
	test("a ticket without an account ID never becomes an account", () => {
		const result = run("ticket,account_id\n1,1042\n2,\n");
		expect(result.stdout).toBe("acct-216da54b 1042\n");
		expect(result.stderr).toBe("1 row without an account ID\n");
	});
});

describe("figures say how they were counted", () => {
	test.each([
		"Which files",
		"First reply",
		"Clock",
		"Time zone",
		"Waiting for the customer",
		"Reopened tickets",
		"Merged, duplicate, spam and test tickets, and those the team opened with no customer behind them",
		"Which tickets belong to the period",
		"No reply yet, or still open",
		"Share within target",
		"Backlog",
		"Which target",
		"Changed or unknown counting: categories, priorities, targets, or an earlier report that does not say how it counted",
		"Periods of different length",
		"90th percentile",
		"Other rating scales",
		"Active customers",
		"Tickets without an account ID",
		"Category",
		"A contact about cancelling",
		"Fastest growth",
	])("one reading for: %s", (question) => {
		const section = /## How to count\n([\s\S]*?)\n## /.exec(metrics)?.[1] ?? "";
		expect(section).toContain(`| ${question} | `);
	});
	test("no definition contradicts the table", () => {
		for (const old of [
			"now − created",
			"Times are in business hours unless",
			"their priority's target",
		])
			expect(metrics).not.toContain(old);
	});
	test("the health review records its readings, and next month follows them", () => {
		const text = body("support-health-review");
		for (const part of [
			"**How it was measured**",
			"**Open work**",
			"health.py`",
			"`python3 -I`",
			"rows read",
			"never per agent",
			"do not wait for answers",
		])
			expect(text).toContain(part);
		expect(text).not.toContain("write the review as a list of what to measure");
	});
	test("open work names no colleague", () => {
		const section = /## Open work\n([\s\S]*?)\n## /.exec(metrics)?.[1] ?? "";
		expect(section).toContain("Name at most ten");
		expect(section).toContain("No colleague's name stands in the file");
	});
	test("four skills let a script read the export, and say what it may write", () => {
		expect(skillsWith(SCRIPTS)).toEqual([
			"support-health-review",
			"support-journey-map",
			"support-service-levels",
			"support-taxonomy",
		]);
	});
	test("no article is said to remove the contacts it is about", () => {
		for (const [name, text] of domainTexts())
			expect(text, name).not.toMatch(/deflect|would prevent/i);
	});
});
