import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { writeIfChanged } from "./skills.js";

/** Repo-relative folder of the artefact templates: one `<slug>.md` per artefact. */
export const TEMPLATES = "skills/research-create/references/artefacts";
/** Generated: one row per template, read by `evidence.py menu`. */
export const CATALOGUE = "references/research/artefact-catalogue.md";
/** Docs page whose tables, between the two markers, are generated. */
export const GALLERY = "apps/docs/content/docs/research/gallery.mdx";

/** Groups in menu order, with the docs heading of each. */
const GROUPS = {
	before: "Before you have data",
	understand: "Understand what you have",
	map: "Map how things fit",
	decide: "Decide what to do",
} as const;
type Group = keyof typeof GROUPS;
const KINDS = [
	"interview",
	"usability",
	"diary",
	"survey",
	"metrics",
	"support",
	"desk",
	"internal",
] as const;
type Kind = (typeof KINDS)[number];
const THRESHOLDS = ["participants", "answers", "kinds"] as const;
type Threshold = (typeof THRESHOLDS)[number];

export type Template = {
	slug: string;
	title: string;
	aliases: string[];
	group: Group;
	/** At least one of these source kinds is needed; with `all` empty too, no evidence is. */
	any: Kind[];
	all: Kind[];
	/** Below these numbers the artefact is offered as thin. */
	saferFrom: Partial<Record<Threshold, number>>;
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

function kinds(value: string[] | undefined): Kind[] {
	for (const kind of value ?? []) {
		if (!(KINDS as readonly string[]).includes(kind)) throw new Error(`unknown kind "${kind}"`);
	}
	return (value ?? []) as Kind[];
}

/** The template in `content`; throws with what is wrong. `stem` is its file name without `.md`. */
function parseTemplate(content: string, stem: string): Template {
	const block = /^---\n([\s\S]*?)\n---\n/.exec(content)?.[1];
	if (!block) throw new Error("no frontmatter");
	const raw = parse(block) as Raw;
	const unknown = Object.keys(raw).find((key) => !KEYS.includes(key));
	if (unknown) throw new Error(`unknown key "${unknown}"`);
	if (raw.slug !== stem) throw new Error(`slug "${raw.slug}" is not the file name`);
	if (typeof raw.title !== "string") throw new Error("no title");
	if (!Object.hasOwn(GROUPS, String(raw.group))) throw new Error(`unknown group "${raw.group}"`);
	const needs = raw.needs ?? {};
	if (Object.keys(needs).some((key) => key !== "any" && key !== "all")) {
		throw new Error("needs takes only any and all");
	}
	const saferFrom = raw["safer-from"] ?? {};
	for (const [key, value] of Object.entries(saferFrom)) {
		if (!(THRESHOLDS as readonly string[]).includes(key) || !Number.isInteger(value)) {
			throw new Error(`safer-from takes whole numbers for ${THRESHOLDS.join(", ")}`);
		}
	}
	const headings = Array.from(content.matchAll(/^## (.+)$/gm), (match) => match[1].trim());
	const missing = HEADINGS.find((heading) => !headings.includes(heading));
	if (missing) throw new Error(`no "## ${missing}" section`);
	if (content.split("\n").length > MAX_LINES) {
		throw new Error(`longer than ${MAX_LINES} lines`);
	}
	return {
		slug: stem,
		title: raw.title,
		aliases: (raw.aliases as string[] | undefined) ?? [],
		group: raw.group as Group,
		any: kinds(needs.any),
		all: kinds(needs.all),
		saferFrom,
	};
}

/** Every template in `dir`, in group order and then by title; throws `<file>: <problem>`. */
export function loadTemplates(dir: string): Template[] {
	const names = new Map<string, string>();
	const templates = readdirSync(dir)
		.filter((file) => file.endsWith(".md"))
		.sort()
		.map((file) => {
			try {
				const template = parseTemplate(
					readFileSync(path.join(dir, file), "utf-8"),
					path.basename(file, ".md"),
				);
				const own = [template.slug, template.title, ...template.aliases];
				for (const name of new Set(own.map((n) => n.toLowerCase()))) {
					const other = names.get(name);
					if (other) throw new Error(`"${name}" is also a name of ${other}`);
					names.set(name, file);
				}
				return template;
			} catch (err) {
				throw new Error(`${file}: ${(err as Error).message}`);
			}
		});
	const order = Object.keys(GROUPS);
	return templates.sort(
		(a, b) =>
			order.indexOf(a.group) - order.indexOf(b.group) || a.title.localeCompare(b.title, "en"),
	);
}

const list = (values: readonly string[]) => values.join(", ") || "–";
const saferText = (template: Template) =>
	list(Object.entries(template.saferFrom).map(([key, value]) => `${key} ${value}`));
const row = (values: string[]) => `| ${values.join(" | ")} |`;

function catalogue(templates: Template[]): string {
	const rows = templates.map((t) =>
		row([t.slug, t.title, t.group, list(t.any), list(t.all), saferText(t), list(t.aliases)]),
	);
	return `# Artefact catalogue

Generated by \`pack-tools gen-artefacts\` from the templates of \`research-create\`; do not edit.

| Slug | Title | Group | Needs one of | Needs all of | Safer from | Aliases |
| --- | --- | --- | --- | --- | --- | --- |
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

function galleryTables(templates: Template[]): string {
	return Object.entries(GROUPS)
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

/**
 * Checks every template and writes the catalogue and, when the page exists, the docs gallery.
 * Returns the repo-relative paths that change (with `check`, that would change; nothing is
 * written). A pack without templates has nothing to generate.
 */
export function genArtefacts(repoRoot: string, { check }: { check: boolean }): string[] {
	const dir = path.join(repoRoot, TEMPLATES);
	if (!existsSync(dir)) return [];
	const templates = loadTemplates(dir);
	const outputs = [{ file: CATALOGUE, content: catalogue(templates) }];
	const gallery = path.join(repoRoot, GALLERY);
	if (existsSync(gallery)) {
		const page = readFileSync(gallery, "utf-8");
		if (!MARKERS.test(page)) throw new Error("gallery.mdx: the artefacts markers are missing");
		const tables = galleryTables(templates);
		const content = page.replace(MARKERS, (_all, start, end) => `${start}\n\n${tables}\n\n${end}`);
		outputs.push({ file: GALLERY, content });
	}
	return outputs
		.filter(({ file, content }) => {
			const target = path.join(repoRoot, file);
			if (existsSync(target) && readFileSync(target, "utf-8") === content) return false;
			if (!check) {
				mkdirSync(path.dirname(target), { recursive: true });
				writeIfChanged(target, content);
			}
			return true;
		})
		.map(({ file }) => file);
}
