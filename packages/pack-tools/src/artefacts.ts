import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { globSync } from "glob";
import { parse } from "yaml";
import { type Domain, loadDomains, privateDomains } from "./domains.js";
import { domainOf, writeIfChanged } from "./skills.js";

/** Generated for every script: the private domains, and every artefact with its command. */
export const PRIVATE_DOMAINS = "references/evidence/private-domains.json";
export const INDEX = "references/evidence/artefact-index.md";
/** Generated per domain: one row per template, read by `evidence.py menu`. */
export const catalogueOf = (domain: string) => `references/${domain}/artefact-catalogue.md`;
/** Docs page whose tables, between the two markers, are generated. */
export const galleryOf = (domain: string) => `apps/docs/content/docs/${domain}/gallery.mdx`;

export type Template = {
	/** The skill that makes it, such as `research-create`. */
	skill: string;
	slug: string;
	title: string;
	aliases: string[];
	group: string;
	/** At least one of these source kinds is needed; with `all` empty too, no evidence is. */
	any: string[];
	all: string[];
	/** Below these numbers the artefact is offered as thin. */
	saferFrom: Record<string, number>;
};

const KEYS = ["slug", "title", "aliases", "group", "needs", "safer-from"];
const HEADINGS = [
	"What it is for",
	"When to use something else",
	"Sections",
	"Rules",
	"Common mistakes",
];
const MAX_LINES = 120;

type Raw = Record<string, unknown> & {
	needs?: Record<string, string[]>;
	"safer-from"?: Record<string, number>;
};

function kinds(value: string[] | undefined, domain: Domain): string[] {
	for (const kind of value ?? []) {
		if (!domain.kinds.includes(kind)) throw new Error(`unknown kind "${kind}"`);
	}
	return value ?? [];
}

/** The template in `content` of `skill`'s `<stem>.md`; throws with what is wrong. */
function parseTemplate(content: string, stem: string, skill: string, domain: Domain): Template {
	const block = /^---\n([\s\S]*?)\n---\n/.exec(content)?.[1];
	if (!block) throw new Error("no frontmatter");
	const raw = parse(block) as Raw;
	const unknown = Object.keys(raw).find((key) => !KEYS.includes(key));
	if (unknown) throw new Error(`unknown key "${unknown}"`);
	if (raw.slug !== stem) throw new Error(`slug "${raw.slug}" is not the file name`);
	if (typeof raw.title !== "string") throw new Error("no title");
	if ([raw.title, ...((raw.aliases as string[] | undefined) ?? [])].some((n) => n.includes("|"))) {
		throw new Error('a title or alias with "|" would break the tables made from it');
	}
	if (!Object.hasOwn(domain.groups, String(raw.group)))
		throw new Error(`unknown group "${raw.group}"`);
	const needs = raw.needs ?? {};
	if (Object.keys(needs).some((key) => key !== "any" && key !== "all")) {
		throw new Error("needs takes only any and all");
	}
	const saferFrom = raw["safer-from"] ?? {};
	for (const [key, value] of Object.entries(saferFrom)) {
		if (!Object.hasOwn(domain.units, key) || !Number.isInteger(value)) {
			throw new Error(`safer-from takes whole numbers for ${Object.keys(domain.units).join(", ")}`);
		}
	}
	const headings = Array.from(content.matchAll(/^## (.+)$/gm), (match) => match[1].trim());
	const missing = HEADINGS.find((heading) => !headings.includes(heading));
	if (missing) throw new Error(`no "## ${missing}" section`);
	if (content.split("\n").length > MAX_LINES) {
		throw new Error(`longer than ${MAX_LINES} lines`);
	}
	return {
		skill,
		slug: stem,
		title: raw.title,
		aliases: (raw.aliases as string[] | undefined) ?? [],
		group: raw.group as string,
		any: kinds(needs.any, domain),
		all: kinds(needs.all, domain),
		saferFrom,
	};
}

const FOLDER = "references/artefacts";

/**
 * `name` in the form in which two names are compared: case, Unicode form, spaces and hyphens do
 * not matter. MUST agree with `same_name` in references/evidence/evidence.py;
 * `__fixtures__/same-names.json` tests both.
 */
export function sameName(name: string): string {
	return name
		.normalize("NFC")
		.toLowerCase()
		.replace(/[\s-]+/g, " ")
		.trim();
}

/**
 * Every template of the pack, by the domain of the skill that holds it, in group order and then by
 * title. Throws `<skill>/<file>: <problem>`, also when two artefacts share a name in any domain.
 */
export function loadTemplates(repoRoot: string): Map<Domain, Template[]> {
	const domains = loadDomains(repoRoot);
	const found = new Map<Domain, Template[]>();
	const names = new Map<string, string>();
	for (const file of globSync(`skills/*/${FOLDER}/*.md`, { cwd: repoRoot, posix: true }).sort()) {
		const skill = file.split("/")[1];
		const stem = path.basename(file, ".md");
		try {
			const domain = domains.find(({ domain }) => domain === domainOf(skill));
			if (!domain) throw new Error(`references/${domainOf(skill)}/domain.json is missing`);
			const content = readFileSync(path.join(repoRoot, file), "utf-8");
			const template = parseTemplate(content, stem, skill, domain);
			const own = [template.slug, template.title, ...template.aliases];
			for (const [key, name] of new Map(own.map((n) => [sameName(n), n]))) {
				const other = names.get(key);
				if (other) throw new Error(`"${name}" is also a name of ${other}`);
				names.set(key, `${skill}/${stem}.md`);
			}
			found.set(domain, [...(found.get(domain) ?? []), template]);
		} catch (err) {
			throw new Error(`${skill}/${stem}.md: ${(err as Error).message}`);
		}
	}
	for (const [{ groups }, templates] of found) {
		const order = Object.keys(groups);
		templates.sort(
			(a, b) =>
				order.indexOf(a.group) - order.indexOf(b.group) || a.title.localeCompare(b.title, "en"),
		);
	}
	return found;
}

const list = (values: readonly string[]) => values.join(", ") || "–";
const saferText = (template: Template) =>
	list(Object.entries(template.saferFrom).map(([key, value]) => `${key} ${value}`));
const row = (values: string[]) => `| ${values.join(" | ")} |`;

function catalogue(templates: Template[]): string {
	const makers = [...new Set(templates.map((t) => `\`${t.skill}\``))].sort().join(" and ");
	const rows = templates.map((t) =>
		row([t.slug, t.title, t.group, list(t.any), list(t.all), saferText(t), list(t.aliases)]),
	);
	return `# Artefact catalogue

Generated by \`pack-tools gen-artefacts\` from the templates of ${makers}; do not edit.

| Slug | Title | Group | Needs one of | Needs all of | Safer from | Aliases |
| --- | --- | --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
}

function index(templates: Template[]): string {
	const rows = [...templates]
		.sort((a, b) => a.title.localeCompare(b.title, "en"))
		.map((t) => row([t.slug, t.title, list(t.aliases), `/${t.skill}`]));
	return `# Artefact index

Generated by \`pack-tools gen-artefacts\` from every template in the pack; do not edit.

| Slug | Title | Other names | Command |
| --- | --- | --- | --- |
${rows.join("\n")}
`;
}

function needsText(template: Template): string {
	const parts = [
		template.any.length > 0 ? `one of: ${template.any.join(", ")}` : "",
		template.all.length > 0 ? `all of: ${template.all.join(", ")}` : "",
	].filter(Boolean);
	return parts.join("; ") || "nothing";
}

function galleryTables(templates: Template[], domain: Domain): string {
	return Object.entries(domain.groups)
		.map(([group, heading]) => ({
			heading,
			rows: templates
				.filter((t) => t.group === group)
				.map((t) => row([t.title, `\`${t.slug}\``, needsText(t), saferText(t)])),
		}))
		.filter(({ rows }) => rows.length > 0)
		.map(
			({ heading, rows }) =>
				`### ${heading}\n\n| Artefact | Name to type | Needs | Safer from |\n| --- | --- | --- | --- |\n${rows.join("\n")}`,
		)
		.join("\n\n");
}

const MARKERS = /(\{\/\* artefacts:start \*\/\})[\s\S]*?(\{\/\* artefacts:end \*\/\})/;

/** `galleryOf(domain)` with its tables renewed, or nothing when the domain has no such page. */
function gallery(repoRoot: string, domain: Domain, templates: Template[]) {
	const file = galleryOf(domain.domain);
	const target = path.join(repoRoot, file);
	if (!existsSync(target)) return [];
	const page = readFileSync(target, "utf-8");
	if (!MARKERS.test(page)) throw new Error(`${file}: the artefacts markers are missing`);
	const tables = galleryTables(templates, domain);
	return [
		{
			file,
			content: page.replace(MARKERS, (_all, start, end) => `${start}\n\n${tables}\n\n${end}`),
		},
	];
}

/**
 * Checks every domain.json and template, and writes the list of private domains, the index of all
 * artefacts and, per domain, its catalogue and (when the page exists) its docs gallery. Returns
 * the repo-relative paths that change (with `check`, that would change; nothing is written). A
 * pack without any domain.json has nothing to generate.
 */
export function genArtefacts(repoRoot: string, { check }: { check: boolean }): string[] {
	const found = loadTemplates(repoRoot);
	if (loadDomains(repoRoot).length === 0) return [];
	// Without a template left, a domain's old catalogue would go on offering what cannot be made.
	const emptied = loadDomains(repoRoot)
		.filter(({ domain }) => ![...found.keys()].some((other) => other.domain === domain))
		.filter(({ domain }) => existsSync(path.join(repoRoot, catalogueOf(domain))));
	const outputs: { file: string; content?: string }[] = [
		{
			file: PRIVATE_DOMAINS,
			content: `${JSON.stringify(privateDomains(repoRoot), null, "\t")}\n`,
		},
		{ file: INDEX, content: index([...found.values()].flat()) },
		...[...found].flatMap(([domain, templates]) => [
			{ file: catalogueOf(domain.domain), content: catalogue(templates) },
			...gallery(repoRoot, domain, templates),
		]),
		...emptied.flatMap((domain) => [
			{ file: catalogueOf(domain.domain) },
			...gallery(repoRoot, domain, []),
		]),
	];
	return outputs
		.filter(({ file, content }) => {
			const target = path.join(repoRoot, file);
			if (existsSync(target) && readFileSync(target, "utf-8") === content) return false;
			if (!check && content === undefined) rmSync(target);
			else if (!check && content !== undefined) {
				mkdirSync(path.dirname(target), { recursive: true });
				writeIfChanged(target, content);
			}
			return true;
		})
		.map(({ file }) => file);
}
