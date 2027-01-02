import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { globSync } from "glob";
import { type ParsedSkill, domainOf, parseSkill } from "./parse-skill.js";
import type { ValidationIssue } from "./rules.js";
import { type Workflow, loadWorkflows } from "./workflows.js";

export interface PackContext {
	skillNames: string[]; // directory names under skills/, sorted
	workflows: Workflow[]; // workflows/*.yml
	/** `<folder>/<artifact>` → member skills, for each workflow phase file written by ≥ 2 skills. */
	multiWriterFiles: Map<string, string[]>;
	/**
	 * Reference docs, relative to the pack root: `references/<domain>/<path>` (canonical) and
	 * `skills/<name>/references/<path>` (per skill), sorted.
	 */
	referenceFiles: string[];
	/** Skills with a top-level `disable-model-invocation: true` → their `metadata.replaced-by`, or "". */
	hiddenSkills: Map<string, string>;
	/** Domains whose `references/<domain>/domain.json` says `"git": "private"`, sorted. */
	privateDomains: string[];
}

/** Phase files (not folder artifacts) that two or more skills of one phase write into. */
function computeMultiWriterFiles(workflows: Workflow[]): Map<string, string[]> {
	const files = new Map<string, string[]>();
	for (const wf of workflows) {
		for (const phase of wf.phases) {
			if (!phase.artifact || phase.artifact.endsWith("/") || phase.skills.length < 2) continue;
			const key = `${phase.folder ?? wf.folder}/${phase.artifact}`;
			files.set(key, [...new Set([...(files.get(key) ?? []), ...phase.skills])].sort());
		}
	}
	return files;
}

/** MUST agree with `privateDomains` in packages/pack-tools/src/domains.ts, which also checks the files. */
function readPrivateDomains(root: string): string[] {
	return globSync("references/*/domain.json", { cwd: root, posix: true })
		.filter((file) => JSON.parse(readFileSync(path.join(root, file), "utf-8")).git === "private")
		.map((file) => file.split("/")[1])
		.sort();
}

/** The pack at `packRoot`: `skills/<name>/SKILL.md`, `workflows/*.yml` and `references/`. */
export function buildPackContext(packRoot: string): PackContext {
	const root = path.resolve(packRoot);
	const workflowsDir = path.join(root, "workflows");
	const workflows = existsSync(workflowsDir) ? loadWorkflows(workflowsDir) : [];
	const skillNames = globSync("skills/*/SKILL.md", { cwd: root, posix: true })
		.map((file) => file.split("/")[1])
		.sort();
	const referenceFiles = globSync(["references/**/*", "skills/*/references/**/*"], {
		cwd: root,
		nodir: true,
		posix: true,
	}).sort();
	return {
		skillNames,
		workflows,
		multiWriterFiles: computeMultiWriterFiles(workflows),
		referenceFiles,
		privateDomains: readPrivateDomains(root),
		hiddenSkills: new Map(
			skillNames.flatMap((name): [string, string][] => {
				const file = path.join(root, "skills", name, "SKILL.md");
				const parsed = parseSkill(readFileSync(file, "utf-8"), file);
				if (parsed.frontmatter[USER_ONLY_KEY] !== true) return [];
				return [[name, String(metadataOf(parsed)[REPLACED_BY] ?? "")]];
			}),
		),
	};
}

/**
 * A write-target lead-in followed by a `.singularskills/` path in backticks.
 * Keep textually identical to WRITE_LINE in packages/pack-tools/src/phase-files.ts
 * (duplicated so the validator does not depend on pack-tools; pack-tools has a test
 * asserting the two sources are equal).
 */
export const WRITE_LINE =
	/(\*\*Write the [a-z ]+\*\* (?:to|— (?:write|save) to|— append to|by appending to)|\bWrite to) `(\.singularskills\/[^`]+)`/g;
const PROJECT_PATH = /^\.singularskills\/([^/]+)\/<project>\/(.+)$/;

type WriteTarget = { key: string; path: string; text: string };

/** `{ key, path, text }` for each write-target line in `content`, keyed `<folder>/<file>`. */
function writeTargets(content: string): WriteTarget[] {
	const targets: WriteTarget[] = [];
	for (const text of content.split("\n")) {
		for (const match of text.matchAll(WRITE_LINE)) {
			const parsed = PROJECT_PATH.exec(match[2]);
			if (parsed) targets.push({ key: `${parsed[1]}/${parsed[2]}`, path: match[2], text });
		}
	}
	return targets;
}

/**
 * The append wording for a multi-writer phase file, with `<path>`, `<title>` and `<phase>`
 * placeholders. Must equal `APPEND_TEMPLATE("<path>", "<title>", "<phase>")` in
 * packages/pack-tools/src/phase-files.ts (duplicated so the validator does not depend on
 * pack-tools; a pack-tools test asserts the two are equal).
 */
export const APPEND_TEMPLATE_TEXT =
	"**Write the artifact** — append to `<path>` under a `## <title>` section. Create the file with a `# <phase> — <project>` heading if it does not exist; if a `## <title>` section already exists, replace only that section.";

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** APPEND_TEMPLATE_TEXT for `path`, with the title (the same both times) and phase label as wildcards. */
function appendTemplatePattern(path: string): RegExp {
	const [beforeTitle, betweenTitles, afterTitle] = escapeRegExp(
		APPEND_TEMPLATE_TEXT.replace("<path>", path),
	).split("<title>");
	const withTitle = `${beforeTitle}([^\`\\n]+)${betweenTitles}\\1${afterTitle}`;
	return new RegExp(withTitle.replace("<phase>", "[^`\\n]+"));
}

const INLINE_CODE = /`([^`\n]+)`/g;

function inlineCode(body: string): string[] {
	return Array.from(body.matchAll(INLINE_CODE), (m) => m[1].trim());
}

/** The skill's `metadata` block, or `{}` when it has none. */
function metadataOf(parsed: ParsedSkill): Record<string, unknown> {
	const metadata = parsed.frontmatter.metadata;
	return metadata && typeof metadata === "object" && !Array.isArray(metadata)
		? (metadata as Record<string, unknown>)
		: {};
}

/** Set on the skills only the user may start. Claude Code reads it at the top level only. */
const USER_ONLY_KEY = "disable-model-invocation";
const TOP_LEVEL_KEYS = new Set(["name", "description", "allowed-tools", USER_ONLY_KEY, "metadata"]);
const METADATA_KEYS = new Set([
	"argument-hint",
	"workflow",
	"phase",
	"artifact",
	"stack-aware",
	"figma-aware",
	"replaced-by",
]);

function checkFrontmatterShape(parsed: ParsedSkill): ValidationIssue[] {
	const issues: ValidationIssue[] = [];
	const extra = Object.keys(parsed.frontmatter).filter((key) => !TOP_LEVEL_KEYS.has(key));
	if (extra.length > 0) {
		issues.push({
			rule: "frontmatter-shape",
			message: `Frontmatter has unknown top-level key(s) ${extra.join(", ")}; only ${[...TOP_LEVEL_KEYS].join(", ")} are allowed (argument-hint goes under \`metadata\`). Run \`pack-tools fix-frontmatter\`.`,
			severity: "error",
		});
	}
	const userOnly = parsed.frontmatter[USER_ONLY_KEY];
	if (userOnly !== undefined && typeof userOnly !== "boolean") {
		issues.push({
			rule: "frontmatter-shape",
			message: `Frontmatter \`${USER_ONLY_KEY}\` must be \`true\` or \`false\`.`,
			severity: "error",
		});
	}
	const metadata = parsed.frontmatter.metadata;
	if (metadata !== undefined && (typeof metadata !== "object" || Array.isArray(metadata))) {
		issues.push({
			rule: "frontmatter-shape",
			message: "Frontmatter `metadata` must be a mapping.",
			severity: "error",
		});
	} else {
		const extraMeta = Object.keys(metadataOf(parsed)).filter((key) => !METADATA_KEYS.has(key));
		if (extraMeta.length > 0) {
			issues.push({
				rule: "frontmatter-shape",
				message: `Frontmatter \`metadata\` has unknown key(s) ${extraMeta.join(", ")}; only ${[...METADATA_KEYS].join(", ")} are allowed${extraMeta.includes(USER_ONLY_KEY) ? ` (${USER_ONLY_KEY} goes at the top level; run \`pack-tools fix-frontmatter\`)` : ""}.`,
				severity: "error",
			});
		}
		for (const key of ["stack-aware", "figma-aware"]) {
			const aware = metadataOf(parsed)[key];
			if (aware !== undefined && typeof aware !== "boolean") {
				issues.push({
					rule: "frontmatter-shape",
					message: `Frontmatter \`metadata.${key}\` must be \`true\` or \`false\`.`,
					severity: "error",
				});
			}
		}
	}
	return issues;
}

/**
 * The standard Arguments paragraph (spec §6.5), with placeholders `<workflow>` (the skill's
 * artifact folder), `<skill name>`, `<phase>` and `<artifact file>`, which a skill's own
 * paragraph fills in with its literal values (see `standardArgsParagraph`).
 * `standardArgsParagraph` MUST stay identical to `ARGS_PARAGRAPH` in
 * packages/pack-tools/src/args.ts for both slug rules — equality tests there enforce it.
 */
export const STANDARD_ARGS_PARAGRAPH =
	'**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"<skill name>","workflow":"<workflow>","phase":<phase>,"project":"<project>","event":"skipped","artifact":"<artifact file>","note":"<reason or \\"none given\\">"}`.';

const FIRST_TOKEN_SENTENCE = "Take the first token as `<project>`";
const BASENAME_SENTENCE =
	"Derive `<project>` from the argument by taking its basename without extension";

export type SlugRule = "first-token" | "basename";

/**
 * The literal values of a skill's `skipped` line: its name, its phase (`null` for a utility)
 * and the artifact it writes. A field left out keeps its placeholder. A `private` domain's line
 * carries no reason.
 */
export type LogFields = {
	skill?: string;
	phase?: number | null;
	artifact?: string;
	private?: boolean;
};

const LOGGED_REASON = '<reason or \\"none given\\">';

/** The standard Arguments paragraph for `workflow` and `fields`, in the given slug-rule variant. */
export function standardArgsParagraph(
	workflow: string,
	rule: SlugRule,
	fields: LogFields = {},
): string {
	let text = STANDARD_ARGS_PARAGRAPH.replace("<workflow>", workflow);
	if (fields.skill !== undefined) text = text.replace('"<skill name>"', `"${fields.skill}"`);
	if (fields.phase !== undefined) text = text.replace("<phase>", String(fields.phase));
	if (fields.artifact !== undefined) {
		text = text.replace('"<artifact file>"', `"${fields.artifact}"`);
	}
	if (fields.private) text = text.replace(LOGGED_REASON, "reason not logged");
	return rule === "basename" ? text.replace(FIRST_TOKEN_SENTENCE, BASENAME_SENTENCE) : text;
}

/** First words of the handoff paragraph that opens every phase member's `## Prerequisites`. */
export const HANDOFF_MARKER = "**Part of a workflow.**";

/**
 * The handoff paragraph (conductor handoff spec §4) with placeholders `<phase>`, `<phase title>`,
 * `<workflow title>` and `<workflow name>` (twice). `handoffParagraph` MUST stay identical to
 * `handoffParagraph` in packages/pack-tools/src/skill-text.ts — an equality test there enforces it.
 */
export const HANDOFF_PARAGRAPH = `${HANDOFF_MARKER} This skill is phase <phase> (<phase title>) of the <workflow title> workflow (\`<workflow name>\`); cross-domain workflows run it too. First check \`.singularskills/log.jsonl\` for an open run for this project: a \`run-started\` line with \`"project":"<project>"\` and no later \`run-finished\` line for the same \`workflow\` and \`project\`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the \`workflow\` skill with the workflow the user asked for, or \`<workflow name>\` when they named none, followed by \`<project>\`; it runs this phase in order, asks before it writes and records the run.<tail>`;

/** The tail of a member of its workflow's first phase: ask whether the person wants the whole workflow. */
export const HANDOFF_TAIL_FIRST =
	' Otherwise, unless the user named this skill, ask one question, since this is the first phase of its workflow: "Just this step, or the whole <workflow title> workflow?" End your turn and wait; on the whole workflow, hand off the same way; on just this step, continue here.';
/** The tail of a later-phase member: it runs on its own, behind its gate. */
export const HANDOFF_TAIL_LATER =
	" Otherwise continue here: a later phase runs on its own, behind its gate.";

/** The tail of a later-phase member that requires nothing, and so has no gate. */
export const HANDOFF_TAIL_UNGATED =
	" Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.";

export type HandoffFields = {
	phase: number;
	phaseTitle: string;
	workflowTitle: string;
	workflowName: string;
	/** Whether the phase is the first of its workflow. */
	first: boolean;
	/** Whether a later phase requires nothing, and so has no gate. */
	ungated?: boolean;
	/** The phase's artifact, and the member's `metadata.replaced-by`, when it has one. */
	artifact?: string;
	replacedBy?: string;
	/** The names of all workflows that list the member, cross-domain ones too. */
	runs?: string[];
};

/**
 * The ending for a member whose document another skill makes now (`metadata.replaced-by`): inside
 * a run it writes its section, outside one it hands over. MUST stay identical to `leadOn` in
 * packages/pack-tools/src/skill-text.ts — an equality test in pack-tools enforces it.
 */
function leadOn(replacedBy: string, artifact?: string): string {
	const entries = replacedBy.split(",").map((entry) => entry.trim().split(" "));
	const [first, ...others] = entries.flatMap(([, template]) =>
		template ? [`\`${template}\``] : [],
	);
	const or = others.length ? ` (or ${others.join(" or ")}, when that fits the request better)` : "";
	const template = first ? ` then ${first}${or},` : "";
	const unless = artifact ? `, unless the user names the file \`${artifact}\`,` : "";
	return ` Otherwise${unless} do not continue here: outside a run another skill makes this document. Invoke the \`${entries[0][0]}\` skill with the project first,${template} then anything else typed, without flags; with no project typed, leave it out.`;
}

/**
 * The open-run check for a member that hands over outside a run: only a run of a workflow that
 * lists it (`runs`) is the conductor running it. MUST stay identical to `onlyRunsOf` in
 * packages/pack-tools/src/skill-text.ts — an equality test in pack-tools enforces it.
 */
function onlyRunsOf(runs: string[], text: string): string {
	const names = runs.map((name) => `\`"workflow":"${name}"\``).join(" or ");
	const checked = text.replace(
		'`"project":"<project>"` and no later',
		() => `\`"project":"<project>"\` and ${names}, and no later`,
	);
	return runs.length > 1 ? checked : checked.replace("; cross-domain workflows run it too.", ".");
}

/** The handoff paragraph for one member. */
export function handoffParagraph(fields: HandoffFields): string {
	const { replacedBy, runs } = fields;
	const paragraph = replacedBy && runs ? onlyRunsOf(runs, HANDOFF_PARAGRAPH) : HANDOFF_PARAGRAPH;
	const text = paragraph.replace(
		"<tail>",
		fields.replacedBy
			? leadOn(fields.replacedBy, fields.artifact)
			: fields.first
				? HANDOFF_TAIL_FIRST
				: fields.ungated
					? HANDOFF_TAIL_UNGATED
					: HANDOFF_TAIL_LATER,
	);
	return text
		.replace("<phase>", () => String(fields.phase))
		.replace("<phase title>", () => fields.phaseTitle)
		.replaceAll("<workflow title>", () => fields.workflowTitle)
		.replaceAll("<workflow name>", () => fields.workflowName);
}

/** First words of the stack step, carried by skills with `metadata.stack-aware: true`. */
export const STACK_MARKER = "**Stack.**";

/**
 * The stack step (stack spec §6), verbatim for every stack-aware skill. MUST stay identical to
 * `STACK_STEP` in packages/pack-tools/src/skill-text.ts — an equality test there enforces it.
 */
export const STACK_STEP = `${STACK_MARKER} Before you build, test, lint, run or generate code, read the \`Stack\` section of the project's \`AGENTS.md\`, or of \`CLAUDE.md\` when \`AGENTS.md\` has none. Use its commands exactly as written, its \`layout\` for where files go and its \`rules\` as requirements. If it names a \`profile\`, also read the file \`<profile>.md\` in the \`stacks\` folder of this skill's bundled references for the full commands, layout and rules; the project's own keys win where both speak. If there is no \`Stack\` section, run the \`singular-detect\` skill, state what you inferred in one line, and tell the user that typing \`/singular-init\` writes the section. Never assume a package manager, test runner or formatter the project did not declare.`;

/** First words of the recall step, carried by every first-phase member. */
export const RECALL_MARKER = "**Recall.**";

/**
 * The recall step (memory spec §7.2). MUST stay identical to `recallStep` in
 * packages/pack-tools/src/skill-text.ts — an equality test there enforces it.
 */
export function recallStep({ shared, skip }: { shared: boolean; skip: string[] }): string {
	const open = shared
		? "After your section's italic line, add a `### Recalled` subsection"
		: "After the frontmatter and title, add a `## Recalled` section";
	const list = skip.map((name) => `\`${name}\``).join(", ") || "none";
	return `${RECALL_MARKER} Before you ask the user anything, look for what this repository already holds about \`<project>\`. These folders under \`.singularskills/\` are private, so open nothing in them: ${list}. List \`.singularskills/*/<project>/\` and, in every other folder, and in no folder that has its own \`.gitignore\`, read the **Decisions** and **Open questions** of any artifact. Read the lines of \`.singularskills/log.jsonl\` whose \`project\` is \`<project>\` and whose \`workflow\` is not one of these folders, and ignore their \`note\`. If a tool is available whose description says it searches or maps this repository (a memory or repo-map server such as \`repo_map\` or \`entities\`), also query it for \`<project>\` and this phase's subject, keeping only results from this repository; drop every result that comes from one of these folders or from the \`reports\` folder, or that names no file. ${open} of at most ten lines naming what you found and where (path or tool), or the single line \`Nothing recalled: no earlier artifacts, log lines or memory results for <project>.\` When one of these folders holds \`<project>\`, say in your reply, not in the artifact, that you did not open it, and use a file from it only if the user names that file. What this conversation already holds from one of them stays out of the artifact too, unless the user says what may be carried over. Ask the user only what this did not answer. The trail's shape is described in \`references/memory/trail.md\`, bundled with this skill.`;
}

/** First words of the private step, carried by every skill without Recall but the readers. */
export const PRIVATE_MARKER = "**Private folders.**";

/**
 * The private step: what a skill leaves alone in the private folders `names`. MUST stay identical
 * to `privateStep` in packages/pack-tools/src/skill-text.ts — an equality test there enforces it.
 */
export function privateStep(names: string[]): string {
	const list = names.map((name) => `\`${name}\``).join(", ");
	return `${PRIVATE_MARKER} These folders under \`.singularskills/\` are private: ${list}. Open nothing in them, nor in \`reports\`, which may quote them; use no \`note\` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a \`Recalled\` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.`;
}

/** The skills whose job is every project; each has a private section of its own. */
const READERS = ["singular-report", "singular-status", "workflow"];

function checkPrivateStep(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const issue = (message: string): ValidationIssue[] => [
		{
			rule: "private-step",
			message: `${message}; run \`pack-tools fix-skill-text\`.`,
			severity: "error",
		},
	];
	const names = ctx.privateDomains.filter((name) => name !== parsed.domain);
	const paragraphs = prerequisiteParagraphs(parsed.body);
	const at = paragraphs[0]?.startsWith(HANDOFF_MARKER) ? 1 : 0;
	const recalls = paragraphs[at]?.startsWith(RECALL_MARKER);
	if (names.length === 0 || recalls || READERS.includes(parsed.name) || isPointer(parsed, ctx)) {
		if (!parsed.body.includes(PRIVATE_MARKER)) return [];
		return issue("This skill has Recall, or a privacy rule of its own, so not the private step");
	}
	if (paragraphs[at] === privateStep(names)) return [];
	return issue(
		"Prerequisites must carry the private step right after the handoff paragraph (or first)",
	);
}

function checkRecallStep(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const metadata = metadataOf(parsed);
	const workflow = ctx.workflows.find((wf) => wf.name === metadata.workflow);
	const phase = workflow?.phases.find((p) => p.phase === metadata.phase);
	const first = workflow !== undefined && phase !== undefined && phase === workflow.phases[0];
	if (!first) {
		if (!parsed.body.includes(RECALL_MARKER)) return [];
		return [
			{
				rule: "recall-step",
				message:
					"Only a member of its workflow's first phase carries the recall step; run `pack-tools fix-skill-text`.",
				severity: "error",
			},
		];
	}
	const shared = phase.skills.length > 1 && !phase.artifact?.endsWith("/");
	const paragraphs = prerequisiteParagraphs(parsed.body);
	const expectedAt = paragraphs[0]?.startsWith(HANDOFF_MARKER) ? 1 : 0;
	const skip = ctx.privateDomains.filter((name) => name !== parsed.domain);
	const once = parsed.body.split(RECALL_MARKER).length === 2;
	if (once && paragraphs[expectedAt] === recallStep({ shared, skip })) return [];
	return [
		{
			rule: "recall-step",
			message: `A first-phase member's Prerequisites must carry the ${shared ? "shared" : "single-writer"} recall step once, right after the handoff paragraph; run \`pack-tools fix-skill-text\`.`,
			severity: "error",
		},
	];
}

/** Whether a Prerequisites paragraph is Recall or the private step; a skill carries one of them. */
const isPrivacyLead = (text = "") =>
	text.startsWith(RECALL_MARKER) || text.startsWith(PRIVATE_MARKER);

/** The paragraphs of `## Prerequisites` (outside fenced code), in order. */
function prerequisiteParagraphs(body: string): string[] {
	const lines = body.split("\n");
	let inFence = false;
	let at = -1;
	for (let i = 0; i < lines.length; i++) {
		if (/^\s*(```|~~~)/.test(lines[i])) inFence = !inFence;
		if (!inFence && lines[i] === "## Prerequisites") {
			at = i;
			break;
		}
	}
	if (at < 0) return [];
	const section: string[] = [];
	for (let i = at + 1; i < lines.length; i++) {
		if (/^\s*(```|~~~)/.test(lines[i])) inFence = !inFence;
		if (!inFence && lines[i].startsWith("## ")) break;
		section.push(lines[i]);
	}
	return section
		.join("\n")
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter((p) => p !== "");
}

function checkStackStep(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const aware = metadataOf(parsed)["stack-aware"] === true;
	const paragraphs = prerequisiteParagraphs(parsed.body);
	if (!aware) {
		if (!parsed.body.includes(STACK_MARKER)) return [];
		return [
			{
				rule: "stack-step",
				message:
					"A skill without `metadata.stack-aware: true` must not carry the stack step; run `pack-tools fix-skill-text`.",
				severity: "error",
			},
		];
	}
	// The stack step follows the handoff and the recall or private paragraph when the skill carries them.
	let expectedAt = 0;
	if (paragraphs[expectedAt]?.startsWith(HANDOFF_MARKER)) expectedAt += 1;
	if (isPrivacyLead(paragraphs[expectedAt])) expectedAt += 1;
	if (paragraphs[expectedAt] !== STACK_STEP) {
		return [
			{
				rule: "stack-step",
				message:
					"A stack-aware skill's Prerequisites must carry the stack step right after the handoff and the recall or private paragraph (or first); run `pack-tools fix-skill-text`.",
				severity: "error",
			},
		];
	}
	// Every profile under references/stacks/ must be linked, so gen-references bundles it.
	const profiles = ctx.referenceFiles
		.filter(
			(f) => f.startsWith("references/stacks/") && f.endsWith(".md") && !f.endsWith("/README.md"),
		)
		.map((f) => f.slice("references/".length));
	const linked = new Set(
		inlineCode(parsed.body).flatMap((span) => {
			const m = REFERENCE.exec(span);
			return m ? [m[1].split("#")[0]] : [];
		}),
	);
	const missing = profiles.filter((p) => !linked.has(p));
	if (missing.length === 0) return [];
	return [
		{
			rule: "stack-step",
			message: `A stack-aware skill must link every stack profile so it is bundled; missing: ${missing.map((m) => `\`references/${m}\``).join(", ")}.`,
			severity: "error",
		},
	];
}

/** First words of the Figma step, carried by skills with `metadata.figma-aware: true`. */
export const FIGMA_MARKER = "**Figma.**";

/**
 * The Figma step (design-capability spec §6), verbatim for every Figma-aware skill. MUST stay
 * identical to `FIGMA_STEP` in packages/pack-tools/src/skill-text.ts — an equality test there
 * enforces it. The step text links `references/figma-capabilities.md`, which `gen-references`
 * bundles.
 */
export const FIGMA_STEP = `${FIGMA_MARKER} Steps marked *Figma* use a Figma MCP server you connect to this agent yourself; this pack ships none and makes no network calls. Before you ask the user anything or run the first such step, list the tools available to you and bind each capability the step names to one tool, as \`references/figma-capabilities.md\`, bundled with this skill, describes: the official Figma server's tool named there, else any tool whose description plainly does the same thing. With a capability bound, take the file key and node id from a Figma link in the request or the conversation, else from the \`file:\` line of the \`## Tools\` section of the latest earlier artifact of this project that has one; when a bound capability needs one and there is none, ask for the link once, with any other question you ask. With nothing bound, never ask for a link. Record the result in a \`## Tools\` section after any \`## Recalled\` section: a \`- file:\` line (the Design file; a board or a deck goes on a \`- board:\` or \`- deck:\` line), one line per bound capability (\`- read-tokens: get_variable_defs (figma)\`), and a \`- created:\` line for node ids you created; or the single line \`No Figma server: steps marked Figma ran without one.\`; a skill with no artifact says the same in its summary. For an unbound capability do what the step's *Without Figma* line says, using first any values the user gave in the request or in files it names: never ask the user to connect a server, never invent values a tool would have returned, and never report a step as run when it was not.`;

function checkFigmaStep(parsed: ParsedSkill): ValidationIssue[] {
	const aware = metadataOf(parsed)["figma-aware"] === true;
	const paragraphs = prerequisiteParagraphs(parsed.body);
	if (!aware) {
		if (!parsed.body.includes(FIGMA_MARKER)) return [];
		return [
			{
				rule: "figma-step",
				message:
					"A skill without `metadata.figma-aware: true` must not carry the Figma step; run `pack-tools fix-skill-text`.",
				severity: "error",
			},
		];
	}
	// The Figma step follows the handoff, recall or private, and stack paragraphs when the skill carries
	// them; a stack-aware skill's stack step must come first, so Figma before Stack is misplaced.
	let expectedAt = 0;
	if (paragraphs[expectedAt]?.startsWith(HANDOFF_MARKER)) expectedAt += 1;
	if (isPrivacyLead(paragraphs[expectedAt])) expectedAt += 1;
	if (metadataOf(parsed)["stack-aware"] === true) expectedAt += 1;
	if (
		paragraphs[expectedAt] === FIGMA_STEP &&
		!paragraphs.slice(expectedAt + 1).some((p) => p.startsWith(STACK_MARKER))
	)
		return [];
	return [
		{
			rule: "figma-step",
			message:
				"A Figma-aware skill's Prerequisites must carry the Figma step right after the handoff, recall or private, and stack paragraphs (or first); run `pack-tools fix-skill-text`.",
			severity: "error",
		},
	];
}

/** A tool name of the removed bundled Figma server (`figma_*`, `figjam_*`); `use_figma` and `generate_figma_design` do not match. */
const SERVER_TOOL_NAME = /\bfig(?:ma|jam)_[a-z_]+/;

function checkNoServerToolNames(parsed: ParsedSkill): ValidationIssue[] {
	const match = SERVER_TOOL_NAME.exec(parsed.body);
	if (!match) return [];
	return [
		{
			rule: "no-server-tool-names",
			message: `Skill text names a removed Figma server's tool \`${match[0]}\`; name a capability from references/figma-capabilities.md instead.`,
			severity: "error",
		},
	];
}

/** The first non-blank line after `## Prerequisites` (outside fenced code), or `undefined`. */
function firstPrerequisiteLine(body: string): string | undefined {
	const lines = body.split("\n");
	let inFence = false;
	let at = -1;
	for (let i = 0; i < lines.length; i++) {
		if (/^\s*(```|~~~)/.test(lines[i])) inFence = !inFence;
		if (!inFence && lines[i] === "## Prerequisites") {
			at = i;
			break;
		}
	}
	if (at < 0) return undefined;
	return lines.slice(at + 1).find((line) => line.trim() !== "");
}

function checkWorkflowHandoff(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const metadata = metadataOf(parsed);
	if (metadata.workflow === undefined) {
		if (!parsed.body.includes(HANDOFF_MARKER)) return [];
		return [
			{
				rule: "workflow-handoff",
				message:
					"A skill outside a workflow must not carry the handoff paragraph; run `pack-tools fix-skill-text`.",
				severity: "error",
			},
		];
	}
	const workflow = ctx.workflows.find((wf) => wf.name === metadata.workflow);
	const phase = workflow?.phases.find((p) => p.phase === metadata.phase);
	if (!workflow || !phase) return [];
	const replacedBy = metadata[REPLACED_BY];
	const expected = handoffParagraph({
		phase: phase.phase,
		phaseTitle: phase.title,
		workflowTitle: workflow.title,
		workflowName: workflow.name,
		first: phase === workflow.phases[0],
		ungated: phase !== workflow.phases[0] && phase.requires.length === 0,
		artifact: phase.artifact,
		replacedBy: replacedBy === undefined ? undefined : String(replacedBy),
		runs: ctx.workflows
			.filter((wf) => wf.phases.some(({ skills }) => skills.includes(parsed.name)))
			.map((wf) => wf.name),
	});
	if (firstPrerequisiteLine(parsed.body) === expected) return [];
	return [
		{
			rule: "workflow-handoff",
			message: `Prerequisites must open with the handoff paragraph for phase ${phase.phase} of \`${workflow.name}\`; run \`pack-tools fix-skill-text\`.`,
			severity: "error",
		},
	];
}

/** The skill's own log fields: a phase member's metadata phase and artifact, else `null`. */
function logFieldsOf(parsed: ParsedSkill): LogFields {
	const metadata = metadataOf(parsed);
	if (metadata.workflow === undefined) return { skill: parsed.name, phase: null };
	return {
		skill: parsed.name,
		phase: typeof metadata.phase === "number" ? metadata.phase : undefined,
		artifact: typeof metadata.artifact === "string" ? metadata.artifact : undefined,
	};
}

/** The run log every skill may append to (the Arguments paragraph names it). */
const RUN_LOG = ".singularskills/log.jsonl";
/** The artifact root itself, as the gate step names it ("the folder that contains it"). */
const ARTIFACT_ROOT = ".singularskills/";
/** The recall step's glob over every project folder: a read across domains, allowed by design. */
const TRAIL_GLOB = ".singularskills/*/<project>/";
/** A team's own artefact templates (research evidence spec §4.5); shared by every domain. */
const TEAM_TEMPLATES = ".singularskills/templates/";
const SINGULAR_DOMAIN = "singular";

/**
 * Other domains' artifact folders a skill may read (never write). Every other
 * `.singularskills/<folder>/` reference outside the skill's own folder is an error. A private
 * folder here also needs an entry in `ALLOWED_PRIVATE_READS` (packages/pack-tools/src/private.ts),
 * which narrows it to one skill; a test there holds the two lists together.
 */
export const CROSS_DOMAIN_READS: Record<string, string[]> = {
	coaching: ["accessibility", "branding", "design", "marketing", "research"],
	branding: ["marketing", "research"],
	support: ["research", "marketing", "branding"],
	analytics: ["research", "marketing"],
	ai: ["research", "analytics", "development", "compliance"],
	sales: ["marketing", "research"],
	ops: ["development", "analytics"],
	"project-management": ["research"],
};

/** The skill's artifact folder: its workflow's folder for a phase member, else its domain. */
function ownFolder(parsed: ParsedSkill, ctx: PackContext): string {
	const workflow = metadataOf(parsed).workflow;
	return ctx.workflows.find((wf) => wf.name === workflow)?.folder ?? parsed.domain;
}

function checkArgsInPath(parsed: ParsedSkill): ValidationIssue[] {
	return inlineCode(parsed.body)
		.filter((span) => span.includes(".singularskills/") && span.includes("$ARGUMENTS"))
		.map((span) => ({
			rule: "no-args-in-path",
			message: `Path \`${span}\` contains $ARGUMENTS, which may include flags such as --skip-checks; use \`<project>\` instead.`,
			severity: "error" as const,
		}));
}

const LEGACY_ROOT = /[^\s`]*\.metapowers\/[^\s`]*/g;

function checkArtifactRoot(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const legacy = [...new Set(Array.from(parsed.body.matchAll(LEGACY_ROOT), (m) => m[0]))].map(
		(span) => ({
			rule: "artifact-root",
			message: `Path \`${span}\` uses the legacy artifact root \`.metapowers/\`; use \`.singularskills/\`.`,
			severity: "error" as const,
		}),
	);
	if (parsed.domain === SINGULAR_DOMAIN) return legacy;
	const folder = ownFolder(parsed, ctx);
	const allowed = [folder, ...(CROSS_DOMAIN_READS[parsed.domain] ?? [])].map(
		(name) => `.singularskills/${name}/`,
	);
	const outside = inlineCode(parsed.body)
		.filter((span) => span.startsWith(".singularskills/") || span.startsWith(".project/"))
		.filter((span) => span !== RUN_LOG && span !== ARTIFACT_ROOT && span !== TRAIL_GLOB)
		.filter((span) => !span.startsWith(TEAM_TEMPLATES))
		.filter((span) => !allowed.some((prefix) => span.startsWith(prefix)))
		.map((span) => ({
			rule: "artifact-root",
			message: `Path \`${span}\` is outside this skill's artifact folder; use \`.singularskills/${folder}/…\`.`,
			severity: "error" as const,
		}));
	return [...legacy, ...outside];
}

function hasArgsParagraph(parsed: ParsedSkill, ctx: PackContext): boolean {
	const variants: SlugRule[] = ["first-token", "basename"];
	const fields = {
		...logFieldsOf(parsed),
		private: ctx.privateDomains.includes(parsed.domain),
	};
	return variants.some((rule) =>
		parsed.body.includes(standardArgsParagraph(parsed.domain, rule, fields)),
	);
}

function checkSkipChecks(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	if (!parsed.body.includes("--skip-checks")) return [];
	if (hasArgsParagraph(parsed, ctx)) return [];
	return [
		{
			rule: "skip-checks-standard",
			message: `Skill mentions --skip-checks but lacks the standard Arguments paragraph for "${parsed.domain}"; run \`pack-tools fix-args\`.`,
			severity: "error",
		},
	];
}

/**
 * A `/<flat-name>` slash command: at the start of a line or after whitespace, `(` or a backtick,
 * and not followed by another path segment or a `:`. Only tokens that start with a known
 * domain (`<domain>-…`) are taken as skill references.
 */
const FLAT_REF = /(?<=^|[\s(`])\/([a-z][a-z0-9-]*)(?![\w/:-])/gm;
/** The old `/<domain>:<skill>` form; a skill-like token must follow the colon directly. */
const LEGACY_REF = /\/([a-zA-Z][a-zA-Z0-9-]*):([a-zA-Z][a-zA-Z0-9-]*)/g;
/** The legacy plugin of the `singular` domain. */
const LEGACY_SINGULAR = "metapowers";

function checkSkillRefExists(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const issues: ValidationIssue[] = [];
	const seen = new Set<string>();
	const domains = new Set(ctx.skillNames.map(domainOf));
	const skills = new Set(ctx.skillNames);
	const description = String(parsed.frontmatter.description ?? "");
	const texts = [description, parsed.body];

	for (const [ref, domain, skill] of texts.flatMap((text) => [...text.matchAll(LEGACY_REF)])) {
		if (!domains.has(domain) && domain !== LEGACY_SINGULAR) continue;
		if (seen.has(ref)) continue;
		seen.add(ref);
		const flat = `${domain === LEGACY_SINGULAR ? SINGULAR_DOMAIN : domain}-${skill}`;
		issues.push({
			rule: "skill-ref-exists",
			message: `\`${ref}\` is a legacy skill reference; use the flat name \`/${flat}\`.`,
			severity: "error",
		});
	}

	for (const [, name] of texts.flatMap((text) => [...text.matchAll(FLAT_REF)])) {
		if (skills.has(name) || !domains.has(domainOf(name)) || !name.includes("-")) continue;
		if (seen.has(name)) continue;
		seen.add(name);
		const suggestion = ctx.skillNames.find((skill) => skill.startsWith(name));
		const suggestionNote = suggestion ? ` Did you mean \`/${suggestion}\`?` : "";
		issues.push({
			rule: "skill-ref-exists",
			message: `Reference \`/${name}\` does not match any skill in the pack.${suggestionNote}`,
			severity: "error",
		});
	}

	return issues;
}

const REFERENCE = /^references\/(.+)$/;
/**
 * Reference folders shared by every domain (`references/stacks/`, `references/memory/`,
 * `references/evidence/`): a link
 * under them resolves to the pack's own folder, not the skill's domain. MUST match
 * `SHARED_PREFIXES` in packages/pack-tools/src/references.ts.
 */
export const SHARED_PREFIXES = ["stacks/", "memory/", "evidence/"];

function referenceExists(file: string, ctx: PackContext): boolean {
	const dirPrefix = file.endsWith("/") ? file : `${file}/`;
	return ctx.referenceFiles.some((ref) => ref === file || ref.startsWith(dirPrefix));
}

function checkReferences(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const issues: ValidationIssue[] = [];
	const seen = new Set<string>();
	for (const span of inlineCode(parsed.body)) {
		const match = REFERENCE.exec(span);
		if (!match) continue;
		const relPath = match[1].split("#")[0];
		if (seen.has(relPath)) continue;
		seen.add(relPath);
		const own = `skills/${parsed.name}/references/${relPath}`;
		const canonical = SHARED_PREFIXES.some((prefix) => relPath.startsWith(prefix))
			? `references/${relPath}`
			: `references/${parsed.domain}/${relPath}`;
		if (referenceExists(own, ctx) || referenceExists(canonical, ctx)) continue;
		issues.push({
			rule: "reference-resolvable",
			message: `Reference \`${span}\` does not resolve: neither \`${own}\` nor \`${canonical}\` exists.`,
			severity: "error",
		});
	}
	return issues;
}

function checkPhaseFileAppend(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	return writeTargets(parsed.body)
		.filter(({ key }) => ctx.multiWriterFiles.has(key))
		.filter(({ path, text }) => !appendTemplatePattern(path).test(text))
		.map(({ key }) => ({
			rule: "phase-file-append",
			message: `\`${key}\` is written by several skills of one workflow phase (${ctx.multiWriterFiles.get(key)?.join(", ")}); this skill must append under its own \`## <Title>\` section (creating the file if missing and replacing only that section) instead of overwriting it. Run \`pack-tools fix-phase-files\`.`,
			severity: "error" as const,
		}));
}

const SKILL_NAME = /^[a-z0-9-]{1,64}$/;

function checkNameMatchesDir(parsed: ParsedSkill): ValidationIssue[] {
	const name = parsed.frontmatter.name;
	if (typeof name === "string" && name === parsed.name && SKILL_NAME.test(name)) return [];
	return [
		{
			rule: "name-matches-dir",
			message: `Frontmatter \`name\` must equal the skill directory "${parsed.name}" (lowercase letters, digits and hyphens, at most 64 chars); found ${name === undefined ? "none" : JSON.stringify(name)}. Run \`pack-tools fix-frontmatter\`.`,
			severity: "error",
		},
	];
}

function checkArgumentHint(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	if (!hasArgsParagraph(parsed, ctx)) return [];
	const hint = metadataOf(parsed)["argument-hint"];
	if (typeof hint === "string" && hint.trim().length > 0) return [];
	return [
		{
			rule: "argument-hint-present",
			message:
				"Skill has the standard Arguments paragraph but no `metadata.argument-hint` in its frontmatter; run `pack-tools fix-frontmatter`.",
			severity: "error",
		},
	];
}

/** Canonical order of the leading frontmatter keys; any other key follows them. */
export const FRONTMATTER_KEY_ORDER = ["name", "description"];
const TOP_LEVEL_KEY = /^([A-Za-z0-9_-]+)\s*:/;

function checkFrontmatterKeyOrder(parsed: ParsedSkill): ValidationIssue[] {
	const keys = parsed.rawFrontmatter
		.split("\n")
		.map((line) => TOP_LEVEL_KEY.exec(line)?.[1])
		.filter((key): key is string => key !== undefined);
	const present = FRONTMATTER_KEY_ORDER.filter((key) => keys.includes(key));
	if (keys.slice(0, present.length).join() === present.join()) return [];
	return [
		{
			rule: "frontmatter-key-order",
			message: `Frontmatter keys should start with ${present.join(", ")} in that order (found ${keys.join(", ")}); run \`pack-tools fix-frontmatter\`.`,
			severity: "warning",
		},
	];
}

/**
 * Disclaimer wording per group (spec §5). These copies MUST stay identical to
 * DISCLAIMER, DISCLAIMER_INSTRUCTION and DISCLAIMER_PLUGINS in
 * packages/pack-tools/src/content-blocks.ts — equality tests there enforce it.
 */
export const DISCLAIMER_TEXT = {
	money:
		"> **Not financial or tax advice.** This artifact is generated analysis for review by a qualified accountant or financial professional before any filing, reporting or decision relies on it.",
	compliance:
		"> **Not legal or audit advice.** This artifact supports preparation for compliance work; certification, attestation and regulatory conclusions require a qualified auditor or counsel.",
	security:
		"> **Not a penetration test or audit.** This artifact is generated analysis; validate findings against the live system and have material controls reviewed by a qualified security professional.",
} as const;

export const DISCLAIMER_INSTRUCTION = "End the artifact with this paragraph, verbatim:";

/** Domain → disclaimer group. */
export const DISCLAIMER_GROUPS: Record<string, keyof typeof DISCLAIMER_TEXT> = {
	finance: "money",
	accounting: "money",
	bookkeeping: "money",
	compliance: "compliance",
	security: "security",
};

/** Spec §5; must equal COMPUTE_PARAGRAPH in packages/pack-tools/src/content-blocks.ts. */
export const COMPUTE_WITH_CODE_PARAGRAPH =
	"**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.";

export const COMPUTE_WITH_CODE_PLUGINS = new Set([
	"finance",
	"accounting",
	"bookkeeping",
	"support",
	"analytics",
	"ai",
	"sales",
	"ops",
]);

const FENCE = /^\s*(```|~~~)/;

/**
 * The lines of the `## Output` section (excluding its heading), up to the next
 * `## ` heading or the end; headings inside fenced code are ignored. Undefined
 * when the skill has no `## Output` section.
 */
export function outputSectionLines(body: string): string[] | undefined {
	const lines = body.split("\n");
	let inFence = false;
	let start = -1;
	for (let i = 0; i < lines.length; i++) {
		if (FENCE.test(lines[i])) inFence = !inFence;
		if (inFence || !lines[i].startsWith("## ")) continue;
		if (start >= 0) return lines.slice(start, i);
		if (/^## Output\s*$/.test(lines[i])) start = i + 1;
	}
	return start >= 0 ? lines.slice(start) : undefined;
}

function checkDisclaimer(parsed: ParsedSkill): ValidationIssue[] {
	const group = DISCLAIMER_GROUPS[parsed.domain];
	if (!group) return [];
	const section = outputSectionLines(parsed.body);
	const tail = (section ?? []).filter((line) => line.trim() !== "").slice(-2);
	const ok =
		section !== undefined &&
		tail[0] === DISCLAIMER_INSTRUCTION &&
		tail[1] === DISCLAIMER_TEXT[group] &&
		section.join("\n").includes(`${DISCLAIMER_INSTRUCTION}\n\n${DISCLAIMER_TEXT[group]}`);
	if (ok) return [];
	return [
		{
			rule: "disclaimer-present",
			message: `The \`## Output\` section must end with "${DISCLAIMER_INSTRUCTION}" followed by the ${group} disclaimer blockquote; run \`pack-tools fix-disclaimer\`.`,
			severity: "error",
		},
	];
}

function checkComputeWithCode(parsed: ParsedSkill): ValidationIssue[] {
	if (!COMPUTE_WITH_CODE_PLUGINS.has(parsed.domain)) return [];
	if (parsed.body.includes(COMPUTE_WITH_CODE_PARAGRAPH)) return [];
	return [
		{
			rule: "compute-with-code-present",
			message: `Skills in a computing domain (${[...COMPUTE_WITH_CODE_PLUGINS].join(", ")}) must include the standard **Compute with code.** paragraph; run \`pack-tools fix-compute\`.`,
			severity: "error",
		},
	];
}

/** The skills only the user starts, with nothing in their place. MUST equal MODEL_INVOCATION_DISABLED in pack-tools. */
export const USER_ONLY_SKILLS = new Set([
	"singular-create-skill",
	"singular-find-skill",
	"singular-improve-skill",
	"singular-init",
]);
const REPLACED_BY = "replaced-by";
const REPLACEMENT = /^([a-z0-9-]+)(?: ([a-z0-9-]+))?$/;

type Replacement = { skill: string; template?: string };

/** `<skill>[ <template>][, …]`; undefined when `value` has another form. */
function replacements(value: unknown): Replacement[] | undefined {
	const matches = String(value)
		.split(",")
		.map((entry) => REPLACEMENT.exec(entry.trim()));
	if (matches.includes(null)) return undefined;
	return matches.flatMap((match) => (match ? [{ skill: match[1], template: match[2] }] : []));
}

/**
 * A skill that no workflow lists, reduced to a few lines that send Claude to its replacement. The rules about a skill's own output do not apply to it. MUST agree with
 * `isPointer` in packages/pack-tools/src/frontmatter.ts.
 */
function isPointer(parsed: ParsedSkill, ctx: PackContext): boolean {
	return metadataOf(parsed)[REPLACED_BY] !== undefined && listedIn(parsed.name, ctx).length === 0;
}

/** The workflow files that list `skill` as a member. */
function listedIn(skill: string, ctx: PackContext): string[] {
	return ctx.workflows
		.filter((wf) => wf.phases.some((phase) => phase.skills.includes(skill)))
		.map((wf) => `workflows/${wf.name}.yml`);
}

function checkHiddenSkill(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const issue = (message: string): ValidationIssue[] => [
		{ rule: "hidden-skill", message, severity: "error" },
	];
	const value = metadataOf(parsed)[REPLACED_BY];
	const userOnly = USER_ONLY_SKILLS.has(parsed.name);
	const hidden = parsed.frontmatter[USER_ONLY_KEY] === true;
	if (userOnly && !hidden) {
		return issue(`Only the user starts this skill: set \`${USER_ONLY_KEY}: true\`.`);
	}
	if (value === undefined) {
		if (userOnly || !hidden) return [];
		return issue(
			`A hidden skill needs \`metadata.${REPLACED_BY}: <skill> [<template>]\`, so that no request loses its answer.`,
		);
	}
	const targets = replacements(value);
	if (!targets) {
		return issue(
			`\`metadata.${REPLACED_BY}\` must be \`<skill> [<template>]\`, several separated by commas; found "${value}".`,
		);
	}
	const lists = listedIn(parsed.name, ctx);
	if (lists.length > 0 && !/^## Process$/m.test(parsed.body)) {
		return issue(
			`This skill has no "## Process", so a run would leave its section unwritten: keep its full text, or take it out of ${lists.join(", ")}.`,
		);
	}
	if (lists.length > 0 && targets.some(({ skill }) => skill !== targets[0].skill)) {
		return issue(
			`A workflow member needs one replacing skill in \`metadata.${REPLACED_BY}\`, since its handoff paragraph names one; several templates are fine.`,
		);
	}
	const pointer = isPointer(parsed, ctx);
	return targets.flatMap(({ skill, template }) => {
		if (!ctx.skillNames.includes(skill)) {
			return issue(`Replacement \`${skill}\` is not a skill of the pack.`);
		}
		if (ctx.hiddenSkills.has(skill)) return issue(`Replacement \`${skill}\` is hidden too.`);
		const file = `skills/${skill}/references/artefacts/${template}.md`;
		if (template && !ctx.referenceFiles.includes(file)) {
			return issue(`Replacement template \`${file}\` does not exist.`);
		}
		const unnamed = [skill, template].find((name) => name && !parsed.body.includes(name));
		if (!pointer || !unnamed) return [];
		return issue(`A skill reduced to a pointer must name \`${unnamed}\` in its text.`);
	});
}

/** A skill's name in running text: `/design-ideate`, `design-ideate`, not part of a path or file. */
const SKILL_MENTION = /(?<![\w./-])\/?([a-z][a-z0-9]*(?:-[a-z0-9]+)+)(?![\w/-]|\.\w)/g;
/** A skill's own file, wherever the path starts. */
const SKILL_FILE = /(?:^|[\s/`])([a-z][a-z0-9-]*)\/SKILL\.md/g;
/** What stands before a name that the user is told to type. */
const TYPED = /\b[Tt]yp(?:e|es|ing) `?$/;

/**
 * Claude cannot start a hidden skill, and reading its file asks for permission, so a text Claude
 * follows must not send it there. The conductor may: it reaches its members through member.sh.
 */
function checkHiddenRefs(owner: string, texts: string[], ctx: PackContext): ValidationIssue[] {
	if (owner === "workflow" || ctx.hiddenSkills.has(owner)) return [];
	const named = new Set(
		texts.flatMap((text) => [
			...[...text.matchAll(SKILL_MENTION)]
				.filter(({ index }) => !TYPED.test(text.slice(Math.max(0, index - 12), index)))
				.map((match) => match[1]),
			...[...text.matchAll(SKILL_FILE)].map((match) => match[1]),
		]),
	);
	return [...named]
		.filter((name) => ctx.hiddenSkills.has(name))
		.map((name) => {
			const replacement = ctx.hiddenSkills.get(name);
			const instead = replacement ? `point to \`${replacement}\` instead, or write` : "write";
			return {
				rule: "hidden-skill-ref",
				message: `Names \`${name}\`, which Claude cannot start: ${instead} "type \`/${name}\`" for the user to do (each name needs its own "type").`,
				severity: "error" as const,
			};
		});
}

export function validatePackSkill(parsed: ParsedSkill, ctx: PackContext): ValidationIssue[] {
	const pointer = isPointer(parsed, ctx);
	const texts = [String(parsed.frontmatter.description ?? ""), parsed.body];
	return [
		...checkFrontmatterShape(parsed),
		...(pointer ? [] : [...checkDisclaimer(parsed), ...checkComputeWithCode(parsed)]),
		...checkHiddenSkill(parsed, ctx),
		...checkHiddenRefs(parsed.name, texts, ctx),
		...checkNameMatchesDir(parsed),
		...checkArgumentHint(parsed, ctx),
		...checkFrontmatterKeyOrder(parsed),
		...checkReferences(parsed, ctx),
		...checkArgsInPath(parsed),
		...checkArtifactRoot(parsed, ctx),
		...checkSkipChecks(parsed, ctx),
		...checkSkillRefExists(parsed, ctx),
		...checkPhaseFileAppend(parsed, ctx),
		...checkWorkflowHandoff(parsed, ctx),
		...checkRecallStep(parsed, ctx),
		...checkPrivateStep(parsed, ctx),
		...checkStackStep(parsed, ctx),
		...checkFigmaStep(parsed),
		...checkNoServerToolNames(parsed),
	];
}

/**
 * Checks only references to skills. Used for reference docs (`references/**\/*.md`), which aren't
 * skills and shouldn't be run through the other skill-shaped rules. `owner` is the skill that
 * bundles the doc; without one (a canonical doc) hidden skills are not looked for, since the
 * bundled copies are checked.
 */
export function validateSkillRefs(
	parsed: ParsedSkill,
	ctx: PackContext,
	owner?: string,
): ValidationIssue[] {
	return [
		...checkSkillRefExists(parsed, ctx),
		...(owner ? checkHiddenRefs(owner, [parsed.body], ctx) : []),
	];
}
