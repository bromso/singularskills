import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import { parse } from "yaml";

/**
 * Pins what the sales skills promise a seller: no refusal for a missing earlier file, no lost
 * version, nothing internal in text for the buyer, and one deal at a time.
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

const WHICH_DEAL =
	"**Which deal.** Settle this before you append the `started` line. When the first word typed is not a deal's name (nothing was typed, or it begins the notes), take the deal from the request, the notes or this conversation; when they do not show it, ask, and list the folders in `.singularskills/sales/` except `playbook`. When `<project>` has no folder there but a similar name has, ask whether that one is meant. A name with no similar folder is a new deal: say so in your reply.";

const keep = (name: string): string =>
	`first move it to \`${name}-<date>.md\` (today's date as \`YYYY-MM-DD\`; if that name is taken, add \`-2\`, \`-3\` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it.`;

describe("a phase never refuses for a missing earlier file", () => {
	test("no sales phase requires a file, and no gate is left", () => {
		const workflow = parse(readFileSync(path.join(repoRoot, "workflows/sales.yml"), "utf8")) as {
			phases: { requires: string[] }[];
		};
		expect(workflow.phases.map((phase) => phase.requires)).toEqual([[], [], [], [], [], []]);
		const gates = allSkills.filter(
			(name) =>
				name.startsWith("sales-") && existsSync(path.join(skillsRoot, name, "scripts/gate.sh")),
		);
		expect(gates).toEqual([]);
	});
	test.each(["sales-solution", "sales-proposal", "sales-close-plan"])(
		"%s works from what the user gives, and never from a guess",
		(skill) => {
			expect(body(skill)).toContain("When one is missing, use what the user gives instead");
			expect(body(skill)).toContain("nothing from the buyer; nothing written");
			expect(body(skill)).toContain("read its **What changed** first");
		},
	);
	test("qualify reads the deal's record when a call was written up first", () => {
		expect(body("sales-qualify")).toContain("02-discovery.md` in full when it exists");
	});
	test("the six phase skills settle which deal before they log or write", () => {
		expect(skillsWith(WHICH_DEAL)).toEqual([
			"sales-close-plan",
			"sales-deal-review",
			"sales-discovery",
			"sales-proposal",
			"sales-qualify",
			"sales-solution",
		]);
	});
	test("the conductor does not offer an unwritten phase for approval as written", () => {
		expect(body("workflow")).toContain("no member wrote it");
	});
});

describe("an older version is kept", () => {
	test.each([
		["sales-qualify", "01-qualify"],
		["sales-discovery", "02-discovery"],
		["sales-solution", "03-solution"],
		["sales-proposal", "04-proposal"],
		["sales-proposal", "proposal-for-buyer"],
		["sales-close-plan", "05-close"],
	])("%s keeps %s.md under its date", (skill, name) => {
		expect(body(skill)).toContain(keep(name));
	});
});
