import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import {
	INDEX,
	PRIVATE_DOMAINS,
	catalogueOf,
	galleryOf,
	genArtefacts,
	loadTemplates,
	sameName,
} from "./artefacts.js";

const CATALOGUE = catalogueOf("research");
const GALLERY = galleryOf("research");
const RESEARCH = {
	domain: "research",
	git: "evidence",
	kinds: ["interview", "diary", "survey", "desk", "internal"],
	groups: { before: "Before", understand: "Understand", decide: "Decide" },
	units: {
		participants: ["participant", "participants"],
		answers: ["answer", "answers"],
		kinds: ["kind", "kinds"],
	},
};
const LEGAL = {
	domain: "legal",
	git: "private",
	kinds: ["contract"],
	groups: { review: "Review" },
};

let root: string;
beforeEach(() => {
	root = mkdtempSync(path.join(tmpdir(), "pack-tools-artefacts-"));
	domain(RESEARCH);
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function put(file: string, content: string): void {
	const target = path.join(root, file);
	mkdirSync(path.dirname(target), { recursive: true });
	writeFileSync(target, content);
}
const domain = (value: { domain: string }) =>
	put(`references/${value.domain}/domain.json`, JSON.stringify(value));
const read = (file: string) => readFileSync(path.join(root, file), "utf-8");
const table = (file: string) =>
	read(file)
		.split("\n")
		.filter((line) => line.startsWith("|"));

const HEADINGS = [
	"What it is for",
	"When to use something else",
	"Sections",
	"Rules",
	"Common mistakes",
];
const body = (headings = HEADINGS) => headings.map((h) => `## ${h}\n\nText.\n`).join("\n");
const template = (slug: string, front: string, { text = body(), skill = "research-create" } = {}) =>
	put(
		`skills/${skill}/references/artefacts/${slug}.md`,
		`---\nslug: ${slug}\n${front}\n---\n\n${text}`,
	);

function three(): void {
	template(
		"swot-analysis",
		"title: SWOT analysis\naliases: [SWOT]\ngroup: decide\nneeds:\n  any: [desk, internal]\nsafer-from:\n  kinds: 2",
	);
	template(
		"personas",
		"title: Personas\naliases: [user personas]\ngroup: understand\nneeds:\n  any: [interview, diary]\n  all: [survey]\nsafer-from:\n  participants: 5\n  answers: 30",
	);
	template("research-plan", "title: Research plan\naliases: []\ngroup: before");
}
const load = () => loadTemplates(root);

test("the catalogue has one row per template, in group order", () => {
	three();
	expect(genArtefacts(root, { check: false })).toEqual([PRIVATE_DOMAINS, INDEX, CATALOGUE]);
	expect(table(CATALOGUE)).toEqual([
		"| Slug | Title | Group | Needs one of | Needs all of | Safer from | Aliases |",
		"| --- | --- | --- | --- | --- | --- | --- |",
		"| research-plan | Research plan | before | – | – | – | – |",
		"| personas | Personas | understand | interview, diary | survey | participants 5, answers 30 | user personas |",
		"| swot-analysis | SWOT analysis | decide | desk, internal | – | kinds 2 | SWOT |",
	]);
	expect(genArtefacts(root, { check: true })).toEqual([]);
});

test("check reports drift and writes nothing", () => {
	three();
	expect(genArtefacts(root, { check: true })).toEqual([PRIVATE_DOMAINS, INDEX, CATALOGUE]);
	for (const file of [PRIVATE_DOMAINS, INDEX, CATALOGUE]) expect(() => read(file)).toThrow();
});

test("the docs gallery table is replaced between its markers", () => {
	three();
	put(GALLERY, "Before\n\n{/* artefacts:start */}\nold\n{/* artefacts:end */}\n\nAfter\n");
	expect(genArtefacts(root, { check: false })).toContain(GALLERY);
	const page = read(GALLERY);
	expect(page).toContain("| Personas | `personas` |");
	expect(page).not.toContain("old");
	expect(page.startsWith("Before\n") && page.endsWith("After\n")).toBe(true);
	put(GALLERY, "no markers");
	expect(() => genArtefacts(root, { check: true })).toThrow(/gallery\.mdx: .*markers/);
});

test("without a domain.json or a template there is nothing to generate", () => {
	rmSync(path.join(root, "references"), { recursive: true });
	expect(genArtefacts(root, { check: false })).toEqual([]);
});

test("the last template of a domain takes its catalogue and gallery rows with it", () => {
	three();
	put(GALLERY, "Before\n\n{/* artefacts:start */}\n{/* artefacts:end */}\n");
	genArtefacts(root, { check: false });
	rmSync(path.join(root, "skills/research-create"), { recursive: true });
	expect(genArtefacts(root, { check: true })).toEqual([INDEX, CATALOGUE, GALLERY]);
	expect(read(CATALOGUE)).toContain("personas");
	expect(genArtefacts(root, { check: false })).toEqual([INDEX, CATALOGUE, GALLERY]);
	expect(() => read(CATALOGUE)).toThrow();
	expect(read(GALLERY)).not.toContain("Personas");
	expect(genArtefacts(root, { check: true })).toEqual([]);
});

test.each([
	["a title", "title: Win | loss\naliases: []\ngroup: decide"],
	["another name", 'title: Win loss\naliases: ["win | loss"]\ngroup: decide'],
])("%s that would break the tables is refused", (_name, front) => {
	template("win-loss", front);
	expect(load).toThrow(/research-create\/win-loss\.md: .*"\|"/);
});

describe("several domains", () => {
	const contract =
		"title: Contract review\naliases: [redline]\ngroup: review\nneeds:\n  any: [contract]";

	test("each has its own catalogue, kinds and groups; one more leaves research as it was", () => {
		three();
		genArtefacts(root, { check: false });
		const before = read(CATALOGUE);
		domain(LEGAL);
		template("contract-review", contract, { skill: "legal-create" });
		expect(genArtefacts(root, { check: false })).toEqual([
			PRIVATE_DOMAINS,
			INDEX,
			catalogueOf("legal"),
		]);
		expect(read(CATALOGUE)).toBe(before);
		expect(read(catalogueOf("legal"))).toContain("from the templates of `legal-create`;");
		expect(table(catalogueOf("legal"))[2]).toBe(
			"| contract-review | Contract review | review | contract | – | – | redline |",
		);
	});

	test("the index lists every artefact with its command, and the private domains have a file", () => {
		three();
		domain(LEGAL);
		template("contract-review", contract, { skill: "legal-create" });
		genArtefacts(root, { check: false });
		expect(table(INDEX)).toEqual([
			"| Slug | Title | Other names | Command |",
			"| --- | --- | --- | --- |",
			"| contract-review | Contract review | redline | /legal-create |",
			"| personas | Personas | user personas | /research-create |",
			"| research-plan | Research plan | – | /research-create |",
			"| swot-analysis | SWOT analysis | SWOT | /research-create |",
		]);
		expect(JSON.parse(read(PRIVATE_DOMAINS))).toEqual(["legal"]);
	});

	test("a kind of another domain is refused", () => {
		domain(LEGAL);
		template("p", "title: P\ngroup: decide\nneeds:\n  any: [contract]");
		expect(load).toThrow(/unknown kind "contract"/);
	});

	test("templates of a domain without domain.json are refused", () => {
		template("contract-review", contract, { skill: "legal-create" });
		expect(() => genArtefacts(root, { check: true })).toThrow(
			"legal-create/contract-review.md: references/legal/domain.json is missing",
		);
		rmSync(path.join(root, "references"), { recursive: true });
		expect(() => genArtefacts(root, { check: true })).toThrow(/legal\/domain\.json is missing/);
	});

	test("a name is unique across the pack", () => {
		three();
		domain(LEGAL);
		template("other", "title: Other\naliases: [user-Personas]\ngroup: review", {
			skill: "legal-create",
		});
		expect(load).toThrow(
			'research-create/personas.md: "user personas" is also a name of legal-create/other.md',
		);
	});
});

test.each([
	["a slug that is not the file name", "title: P\ngroup: decide\nslug: other", body(), /slug/],
	["an unknown group", "title: P\ngroup: maybe", body(), /group "maybe"/],
	["an unknown kind", "title: P\ngroup: decide\nneeds:\n  any: [gossip]", body(), /kind "gossip"/],
	["an unknown key", "title: P\ngroup: decide\nneed: x", body(), /unknown key "need"/],
	["a bad threshold", "title: P\ngroup: decide\nsafer-from:\n  people: 5", body(), /safer-from/],
	["a missing heading", "title: P\ngroup: decide", body(HEADINGS.slice(1)), /What it is for/],
	["a long file", "title: P\ngroup: decide", `${body()}${"\n".repeat(120)}`, /120 lines/],
])("%s is refused, naming the file", (_name, front, text, message) => {
	put(
		"skills/research-create/references/artefacts/p.md",
		`---\n${front.includes("slug:") ? "" : "slug: p\n"}${front}\n---\n\n${text}`,
	);
	expect(load).toThrow(message);
	expect(load).toThrow(/^research-create\/p\.md: /);
});

describe("the same name", () => {
	const names: Record<"same" | "different", [string, string][]> = JSON.parse(
		readFileSync(path.join(import.meta.dirname, "__fixtures__/same-names.json"), "utf-8"),
	);
	test.each(names.same)("%j and %j are one name", (a, b) => {
		expect(sameName(a)).toBe(sameName(b));
		template("other", `title: ${JSON.stringify(a)}\ngroup: decide`);
		template("another", `title: ${JSON.stringify(b)}\ngroup: decide`);
		expect(load).toThrow(/is also a name of/);
	});
	test.each(names.different)("%j and %j are two names", (a, b) => {
		expect(sameName(a)).not.toBe(sameName(b));
	});
});

test("the pack's project-management templates: 19, of which four need something", () => {
	const repo = path.resolve(import.meta.dirname, "../../..");
	const found = [...loadTemplates(repo)].find(([{ domain }]) => domain === "project-management");
	const templates = found?.[1] ?? [];
	expect(templates.length).toBe(19);
	const needs = templates
		.filter(({ any, all, saferFrom }) => [...any, ...all, ...Object.keys(saferFrom)].length > 0)
		.map(({ slug, any, all }) => [slug, any, all]);
	expect(needs.sort()).toEqual([
		["delivery-forecast", [], ["tracker"]],
		["flow-review", [], ["tracker"]],
		["meeting-minutes", [], ["meeting"]],
		["sprint-report", [], ["tracker"]],
	]);
	// A name an old skill had finds its document.
	const names = new Map(
		templates.flatMap((t) => [t.slug, t.title, ...t.aliases].map((n) => [sameName(n), t.slug])),
	);
	expect(names.get("risk assessment")).toBe("raid-log");
	expect(names.get("velocity analysis")).toBe("delivery-forecast");
	expect(names.get("sprint metrics")).toBe("sprint-report");
	expect(names.get("blocker resolution")).toBe("escalation-brief");
	expect(names.get("capacity planning")).toBe("capacity-plan");
	expect(names.get("meeting facilitation")).toBe("meeting-agenda");
	expect(names.get("demo prep")).toBe("demo-script");
	expect(names.get("process improvement")).toBe("flow-review");
});
