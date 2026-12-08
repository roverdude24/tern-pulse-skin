import { expect, test } from "bun:test";
import { decorate } from "./pills";

test("pills take tone, icon, synonym and detail", () => {
	expect(decorate("[[Done]] x")).toBe("[\uf00c\u00a0Done](#pill-success) x");
	expect(decorate("[[failing: 3 tests]]")).toBe("[\uf00d\u00a0Failed:\u00a03\u00a0tests](#pill-error)");
	expect(decorate("[[Needs you]]")).toBe("[\uf007\u00a0Needs\u00a0you](#pill-warning)");
	expect(decorate("[[Costs money]]")).toContain("#pill-danger");
	expect(decorate("[[Whatever]]")).toBe("[Whatever](#pill-neutral)");
});

test("code stays untouched", () => {
	expect(decorate("`[[Done]]` and [[Done]]")).toBe("`[[Done]]` and [\uf00c\u00a0Done](#pill-success)");
	expect(decorate("```\n[[Done]]\n```\n[[Keep]]")).toBe("```\n[[Done]]\n```\n[\uf08d\u00a0Keep](#pill-success)");
});
