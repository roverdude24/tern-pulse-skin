// omp extension: draws `[[Word]]` in assistant replies as a pill in Tern.
// Tern's CSS cannot match text, so each pill becomes a link `[icon Word](#pill-<tone>)` and the PULSE skin
// styles `.md a[href^='#pill-']`. Vocabulary, icons and synonyms follow pi-emphasis (github.com/johnlindquist/pi-emphasis).
// Stored messages keep the original Markdown; only the drawn text changes.

const TONES: Record<string, string[]> = {
	danger: ["costs money", "destructive", "irreversible"],
	error: ["failed", "blocked", "broken", "unsafe", "fail", "failing", "error", "rejected", "down"],
	warning: ["needs you", "decision", "unverified", "partial", "skipped", "in progress", "pending", "at risk", "needs review", "waiting", "review", "todo", "stale", "draft"],
	success: ["done", "passed", "observed", "fixed", "live", "recommended", "keep", "pass", "ready", "merged", "safe", "verified", "shipped", "ok", "approved", "complete", "completed", "finished", "healthy"],
	mode: ["brainstorm", "investigate", "preview", "implement", "qualify"],
	owner: ["owned", "shared", "foreign"],
};
const CHECK = "\uf00c", CROSS = "\uf00d", CLOCK = "\uf017";
const ICONS: Record<string, string> = {
	done: CHECK, passed: CHECK, verified: CHECK, ready: CHECK,
	observed: "\uf06e", recommended: "\uf005", fixed: "\uf0ad", live: "\uf135", shipped: "\uf135", approved: "\uf164",
	failed: CROSS, rejected: CROSS, blocked: "\uf05e", broken: "\uf127", unsafe: "\uf132", down: "\uf063",
	"needs you": "\uf007", decision: "\uf126", unverified: "\uf128", "at risk": "\uf071",
	"in progress": "\uf110", pending: CLOCK, partial: "\uf042", skipped: "\uf04e",
	inferred: "\uf0eb", new: "\uf067", changed: "\uf040", optional: "\uf10c", "costs money": "\uf155",
	destructive: "\uf1f8", irreversible: "\uf023", review: "\uf06e", stale: "\uf1da", draft: "\uf044", safe: "\uf132",
	brainstorm: "\uf0eb", investigate: "\uf002", preview: "\uf06e", implement: "\uf0ad", qualify: "\uf0c3",
	owned: "\uf007", shared: "\uf0c0", foreign: "\uf023",
	keep: "\uf08d", merged: "\uf126", healthy: "\uf004", todo: "\uf0ae",
};
const SYNONYMS: Record<string, string> = {
	complete: "Done", completed: "Done", ok: "Done", finished: "Done", pass: "Passed",
	fail: "Failed", failing: "Failed", error: "Failed", waiting: "Pending", "needs review": "Review",
};
const KNOWN = [...new Set([...Object.values(TONES).flat(), ...Object.keys(ICONS), ...Object.keys(SYNONYMS)])].sort((a, b) => b.length - a.length);

/** `[[Passed 12/12]]` → `[<icon> Passed 12/12](#pill-success)`; an unknown word gets the neutral tone and no icon. */
export function pill(label: string): string {
	const text = label.replace(/\s+/g, " ").trim();
	const lower = text.toLowerCase();
	const known = KNOWN.find((k) => lower === k || (lower.startsWith(k) && /[ :]/.test(lower[k.length])));
	const canonical = known && SYNONYMS[known];
	const key = (canonical || known || lower).toLowerCase();
	const word = canonical ? canonical + text.slice(known!.length) : text;
	const tone = Object.keys(TONES).find((t) => TONES[t].includes(key)) ?? "neutral";
	const icon = ICONS[key];
	return `[${icon ? `${icon}\u00a0` : ""}${word.replace(/ /g, "\u00a0")}](#pill-${tone})`;
}

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const PILL = /\[\[([^\[\]\n]{1,32})\]\]/g;

/** Rewrites every pill outside fenced code and inline code spans. */
export function decorate(markdown: string): string {
	let fence: string | undefined;
	return markdown
		.split("\n")
		.map((line) => {
			const open = line.match(FENCE)?.[1];
			if (fence) {
				if (open && open[0] === fence[0] && open.length >= fence.length) fence = undefined;
				return line;
			}
			if (open) {
				fence = open;
				return line;
			}
			return line
				.split(/(`+[^`]*`+)/)
				.map((part, i) => (i % 2 ? part : part.replace(PILL, (_, label: string) => pill(label))))
				.join("");
		})
		.join("\n");
}

export default function pills(pi: { registerAssistantTextRenderer(fn: (ctx: { text: string }) => string): void }) {
	pi.registerAssistantTextRenderer(({ text }) => decorate(text));
}
