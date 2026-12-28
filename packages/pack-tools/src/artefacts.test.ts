import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import { CATALOGUE, GALLERY, TEMPLATES, genArtefacts, loadTemplates } from "./artefacts.js";

let root: string;
beforeEach(() => {
	root = mkdtempSync(path.join(tmpdir(), "pack-tools-artefacts-"));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

function put(file: string, content: string): void {
	const target = path.join(root, file);
	mkdirSync(path.dirname(target), { recursive: true });
	writeFileSync(target, content);
}
const HEADINGS = [
	"What it is for",
	"When to use something else",
	"Sections",
	"Rules",
	"Common mistakes",
];
const body = (headings = HEADINGS) => headings.map((h) => `## ${h}\n\nText.\n`).join("\n");
const template = (slug: string, front: string, text = body()) =>
	put(`${TEMPLATES}/${slug}.md`, `---\nslug: ${slug}\n${front}\n---\n\n${text}`);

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
const load = () => loadTemplates(path.join(root, TEMPLATES));

test("the catalogue has one row per template, in group order", () => {
	three();
	expect(genArtefacts(root, { check: false })).toEqual([CATALOGUE]);
	const rows = readFileSync(path.join(root, CATALOGUE), "utf-8")
		.split("\n")
		.filter((line) => line.startsWith("|"));
	expect(rows).toEqual([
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
	expect(genArtefacts(root, { check: true })).toEqual([CATALOGUE]);
	expect(() => readFileSync(path.join(root, CATALOGUE))).toThrow();
});

test("the docs gallery table is replaced between its markers", () => {
	three();
	put(GALLERY, "Before\n\n{/* artefacts:start */}\nold\n{/* artefacts:end */}\n\nAfter\n");
	expect(genArtefacts(root, { check: false })).toEqual([CATALOGUE, GALLERY]);
	const page = readFileSync(path.join(root, GALLERY), "utf-8");
	expect(page).toContain("| Personas | `personas` |");
	expect(page).not.toContain("old");
	expect(page.startsWith("Before\n") && page.endsWith("After\n")).toBe(true);
	put(GALLERY, "no markers");
	expect(() => genArtefacts(root, { check: true })).toThrow(/gallery\.mdx: .*markers/);
});

test("without templates there is nothing to generate", () => {
	expect(genArtefacts(root, { check: false })).toEqual([]);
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
		`${TEMPLATES}/p.md`,
		`---\n${front.includes("slug:") ? "" : "slug: p\n"}${front}\n---\n\n${text}`,
	);
	expect(load).toThrow(message);
	expect(load).toThrow(/^p\.md: /);
});

test("two templates cannot share a name", () => {
	three();
	template("other", "title: Other\naliases: [swot]\ngroup: decide");
	expect(load).toThrow(/"swot" is also/);
});
