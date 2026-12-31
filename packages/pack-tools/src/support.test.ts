import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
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
