import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { loadDomains, privateDomains } from "./domains.js";
import { listSkills } from "./skills.js";

const REPO = path.resolve(import.meta.dirname, "../../..");

let root: string;
beforeEach(() => {
	root = mkdtempSync(path.join(tmpdir(), "pack-tools-domains-"));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function put(folder: string, content: unknown): void {
	const dir = path.join(root, "references", folder);
	mkdirSync(dir, { recursive: true });
	const text = typeof content === "string" ? content : JSON.stringify(content);
	writeFileSync(path.join(dir, "domain.json"), text);
}

describe("loadDomains", () => {
	test("sorts them and fills in what is left out", () => {
		put("sales", { domain: "sales", git: "private" });
		put("research", {
			domain: "research",
			git: "evidence",
			copies: true,
			kinds: ["interview"],
			groups: { map: "Map how things fit" },
			units: { answers: ["answer", "answers"] },
		});
		mkdirSync(path.join(root, "references/stacks"));
		expect(loadDomains(root)).toEqual([
			{
				domain: "research",
				git: "evidence",
				copies: true,
				kinds: ["interview"],
				groups: { map: "Map how things fit" },
				units: { answers: ["answer", "answers"] },
			},
			{ domain: "sales", git: "private", copies: false, kinds: [], groups: {}, units: {} },
		]);
		expect(privateDomains(root)).toEqual(["sales"]);
	});

	test("without references/ there is none", () => {
		expect(loadDomains(root)).toEqual([]);
	});

	const legal = { domain: "legal", git: "private" };
	test.each([
		["an unknown key", { ...legal, colour: "red" }, /unknown key "colour"/],
		["another folder's name", { ...legal, domain: "sales" }, /"sales" is not the folder name/],
		["no git", { domain: "legal" }, /git is evidence or private/],
		["an unknown git", { ...legal, git: "public" }, /git is evidence or private/],
		["a kind with a capital", { ...legal, kinds: ["Contract"] }, /"Contract" is not a lower-case/],
		["a kind of two words", { ...legal, kinds: ["old contract"] }, /"old contract" is not/],
		["kinds that are no list", { ...legal, kinds: "contract" }, /kinds is a list/],
		["a unit nothing counts", { ...legal, units: { pages: ["page", "pages"] } }, /not "pages"/],
		["a unit without plural", { ...legal, units: { answers: ["answer"] } }, /singular and plural/],
		["copies in words", { ...legal, copies: "yes" }, /copies is true or false/],
		["no object", "null", /not an object/],
		["broken JSON", "{", /JSON/],
	])("refuses %s, naming the file", (_name, content, message) => {
		put("legal", content);
		expect(() => loadDomains(root)).toThrow(message);
		expect(() => loadDomains(root)).toThrow(/^references\/legal\/domain\.json: /);
	});
});

describe("the pack", () => {
	test("has nine private domains", () => {
		expect(privateDomains(REPO)).toEqual([
			"accounting",
			"bookkeeping",
			"compliance",
			"finance",
			"leadership",
			"legal",
			"sales",
			"security",
			"support",
		]);
	});

	test("every domain.json belongs to a domain with skills", () => {
		const domains = new Set(listSkills(path.join(REPO, "skills")).map((skill) => skill.domain));
		const unknown = loadDomains(REPO).filter(({ domain }) => !domains.has(domain));
		expect(unknown).toEqual([]);
	});
});
