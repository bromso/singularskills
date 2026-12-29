import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

/** What one domain declares in `references/<domain>/domain.json`; `evidence.py` reads a copy. */
export type Domain = {
	domain: string;
	/** `private`: nothing it writes is read by, or reported to, another domain (AGENTS.md, "Domains"). */
	git: "evidence" | "private";
	/** Whether `evidence.py keep` keeps a dated copy of every file handed over. */
	copies: boolean;
	/** Source kinds a template may ask for. */
	kinds: string[];
	/** Menu groups in order, each with its docs heading. */
	groups: Record<string, string>;
	/** What `safer-from` may count, each as [singular, plural]. */
	units: Record<string, [string, string]>;
};

const KEYS = ["domain", "git", "copies", "kinds", "groups", "units"];
/** What `evidence.py menu` can count; a domain names those it uses. */
const COUNTED = ["participants", "answers", "kinds"];

function parseDomain(raw: Partial<Domain> | null, folder: string): Domain {
	if (raw === null || typeof raw !== "object") throw new Error("not an object");
	const unknown = Object.keys(raw).find((key) => !KEYS.includes(key));
	if (unknown) throw new Error(`unknown key "${unknown}"`);
	if (raw.domain !== folder) throw new Error(`domain "${raw.domain}" is not the folder name`);
	if (raw.git !== "evidence" && raw.git !== "private") {
		throw new Error("git is evidence or private");
	}
	const { copies = false, kinds = [], groups = {}, units = {} } = raw;
	if (typeof copies !== "boolean") throw new Error("copies is true or false");
	if (!Array.isArray(kinds)) throw new Error("kinds is a list");
	const word = [...kinds, ...Object.keys(groups)].find((name) => !/^[a-z][a-z-]*$/.test(name));
	if (word) throw new Error(`"${word}" is not a lower-case word`);
	const unit = Object.keys(units).find((name) => !COUNTED.includes(name));
	if (unit) throw new Error(`units takes only ${COUNTED.join(", ")}, not "${unit}"`);
	const noPlural = Object.entries(units).find(([, names]) => names?.length !== 2);
	if (noPlural) throw new Error(`units.${noPlural[0]} is its singular and plural`);
	return { domain: folder, git: raw.git, copies, kinds, groups, units };
}

/** Every domain with a `references/<domain>/domain.json`, by name; throws `<file>: <problem>`. */
export function loadDomains(repoRoot: string): Domain[] {
	const references = path.join(repoRoot, "references");
	if (!existsSync(references)) return [];
	return readdirSync(references)
		.sort()
		.filter((folder) => existsSync(path.join(references, folder, "domain.json")))
		.map((folder) => {
			try {
				const text = readFileSync(path.join(references, folder, "domain.json"), "utf-8");
				return parseDomain(JSON.parse(text) as Partial<Domain> | null, folder);
			} catch (err) {
				throw new Error(`references/${folder}/domain.json: ${(err as Error).message}`);
			}
		});
}

/** The private domains' names, sorted: the one source of every generated privacy text. */
export function privateDomains(repoRoot: string): string[] {
	return loadDomains(repoRoot)
		.filter(({ git }) => git === "private")
		.map(({ domain }) => domain);
}
