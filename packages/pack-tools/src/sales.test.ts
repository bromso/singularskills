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

const BUYER = [
	"**Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, or a discount or term discussed only on the seller's side; qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence, or a judgement or complaint about a colleague (who decides, and who does what by when, may be said); another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`.",
	"**It never misleads the buyer about where they stand.** What the seller's side has not settled is called not agreed yet: the seller will come back on it, with a date only if the user gave one, and not why. If the seller has already said yes to it, the text says that this yes is not final. A no is said plainly when the buyer has heard it or the user says that it is the answer; otherwise tell the user that the buyer is owed that no. What the product does not do is said plainly when the buyer asked for it or said that they need it.",
].join("\n\n");

const ONE_DEAL =
	"**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.";

const NEWEST =
	"**The newest statement counts.** Before you use a number, a date, a person or a scope, look for it in every source you have, also in what is said in passing in a call or a mail. Where sources differ, the buyer's newest statement counts for their side, and the user's newest for the seller's. Use it without asking about it again, and say in your reply which older one it replaces.";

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
		["sales-solution", "value-case-for-buyer"],
		["sales-close-plan", "action-plan-for-buyer"],
	])("%s keeps %s.md under its date", (skill, name) => {
		expect(body(skill)).toContain(keep(name));
	});
});

describe("text for the buyer holds nothing internal", () => {
	const forBuyer = [
		"sales-call-prep",
		"sales-close-plan",
		"sales-follow-up",
		"sales-objection",
		"sales-proposal",
		"sales-solution",
	];
	test("the six skills that write for the buyer carry the same rule", () => {
		expect(skillsWith(BUYER)).toEqual(forBuyer);
	});
	test("the proposal tells the buyer which terms apply, and keeps the limit out of the price", () => {
		expect(body("sales-proposal")).not.toContain("without mentioning the request");
		expect(body("sales-proposal")).toContain(
			"Never use the largest discount in the policy on your own",
		);
	});
	test("an approval mark always says where it goes", () => {
		const files = readdirSync(skillsRoot, { recursive: true, encoding: "utf8" })
			.filter((file) => /^sales-.*\.md$/.test(file))
			.map((file) => path.join(skillsRoot, file))
			.concat(path.join(repoRoot, "references/sales/qualification.md"));
		const loose = /marked \*\*for approval\*\*(, with who approves)?\./m;
		expect(files.filter((file) => loose.test(readFileSync(file, "utf8")))).toEqual([]);
	});
	test.each([
		["sales-solution", "value-case-for-buyer.md"],
		["sales-close-plan", "action-plan-for-buyer.md"],
	])("%s keeps its own file inside and writes %s", (skill, file) => {
		expect(body(skill)).toContain("Internal. Do not send");
		expect(body(skill)).toContain(`\`.singularskills/sales/<project>/${file}\``);
	});
	test("approvals on the seller's side stand apart from the plan the buyer sees", () => {
		expect(body("sales-close-plan")).toContain("**Our own steps**");
	});
	test.each([
		["sales-follow-up", "**To send**"],
		["sales-objection", "**To say**"],
		["sales-call-prep", "**Agenda to send**"],
	])("%s answers with the user's part first and %s last", (skill, heading) => {
		const output = body(skill).split("## Output")[1] ?? "";
		expect(output.indexOf("**For you**")).toBeGreaterThan(-1);
		expect(output.indexOf(heading)).toBeGreaterThan(output.indexOf("**For you**"));
		expect(output).toContain("nothing after it");
	});
});

describe("one deal at a time", () => {
	test("the nine skills that work on a deal carry the same rule", () => {
		expect(skillsWith(ONE_DEAL)).toEqual([
			"sales-call-prep",
			"sales-close-plan",
			"sales-deal-review",
			"sales-discovery",
			"sales-follow-up",
			"sales-objection",
			"sales-proposal",
			"sales-qualify",
			"sales-solution",
		]);
	});
	test.each(["sales-follow-up", "sales-objection", "sales-call-prep"])(
		"%s does not take the only folder there for this buyer's",
		(skill) => {
			expect(body(skill)).not.toContain("with exactly one deal folder there");
			expect(body(skill)).toContain("shows that it is this buyer's");
		},
	);
	test.each(["sales-icp", "sales-pipeline-review", "sales-win-loss"])(
		"%s never writes in a deal's folder",
		(skill) => {
			expect(body(skill)).toContain("never a deal's own folder");
		},
	);
});

describe("one record per deal, call by call", () => {
	test("discovery starts for any call or mail, not only the first discovery call", () => {
		const description = /^description: (.*)$/m.exec(body("sales-discovery"))?.[1] ?? "";
		expect(description).toMatch(/call or mail/);
		expect(description).toMatch(/promised/);
	});
	test("the record holds what changed and each promise with its state", () => {
		for (const text of [
			"**What changed**",
			"**Promises**",
			"`open`, `kept`, `overdue` or `dropped`",
			"**in confidence**",
		])
			expect(body("sales-discovery")).toContain(text);
	});
	test("nothing recorded earlier is lost when the record is rewritten", () => {
		expect(body("sales-discovery")).toContain("Carry over from the previous file");
		expect(body("sales-discovery")).toContain("earlier promises may be missing");
	});
	test.each(["sales-call-prep", "sales-pipeline-review"])("%s uses the promises", (skill) => {
		expect(body(skill)).toMatch(/`02-discovery\.md`[^\n]*overdue|overdue[^\n]*`02-discovery\.md`/);
	});
	test("the follow-up points to the record", () => {
		expect(body("sales-follow-up")).toContain("/sales-discovery");
	});
});

describe("the two neighbours that meet a deal", () => {
	test("the questionnaire gives the customer a file of its own", () => {
		const text = body("compliance-compliance-questionnaire");
		expect(text).toContain("Internal. Do not send; send `questionnaire-for-customer.md`.");
		expect(text).toContain("`.singularskills/compliance/<project>/questionnaire-for-customer.md`");
		expect(text).toContain(keep("questionnaire-for-customer"));
		expect(text).toContain("true only in part");
	});
	test("redlines to send hold no position but the ideal one", () => {
		const text = body("legal-negotiation-prep");
		expect(text).toContain('"Internal. Do not send."');
		expect(text).toContain("`.singularskills/legal/<project>/redlines-to-send.md`");
		expect(text).toContain(keep("redlines-to-send"));
		expect(text).toMatch(/redlines-to-send\.md`[^\n]*never[^\n]*compromise[^\n]*walk-away/);
	});
});

describe("an outdated fact does not reach the buyer", () => {
	test("the four skills that build on earlier facts take the newest statement", () => {
		expect(skillsWith(NEWEST)).toEqual([
			"sales-close-plan",
			"sales-follow-up",
			"sales-proposal",
			"sales-solution",
		]);
	});
	test("each price says where its quantity comes from", () => {
		expect(body("sales-proposal")).toContain("the quantity behind each price");
	});
	test("what must be settled before the proposal goes out names who can settle it", () => {
		expect(body("sales-proposal")).toContain("What must be settled before it goes out");
	});
	test("the proposal does not ask the buyer to confirm what is settled", () => {
		expect(body("sales-proposal")).toContain(
			"Take out every request to confirm something that is already settled",
		);
	});
	test("a request that was refused inside is not shown as waiting", () => {
		for (const skill of ["sales-discovery", "sales-follow-up", "sales-proposal"])
			expect(body(skill)).toContain("already refused");
	});
});
