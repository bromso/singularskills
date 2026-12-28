import { readFileSync, readdirSync } from "node:fs";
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
