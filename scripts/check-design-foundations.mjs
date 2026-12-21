import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/foundations-v2.css", import.meta.url), "utf8");
const globalPath = new URL("../src/styles/global.css", import.meta.url);
const tokensPath = new URL("../src/styles/tokens.css", import.meta.url);
const designPath = new URL("../DESIGN.md", import.meta.url);

assert.ok(existsSync(tokensPath), "The current token source must remain present.");
assert.ok(existsSync(designPath), "The project design contract must remain present.");
for (const token of [
  "--ab-ds-brand-navy-950",
  "--ab-ds-glass-light-bg",
  "--ab-ds-glass-dark-bg",
  "--ab-ds-font-rtl",
  "--ab-ds-font-cjk",
  "--ab-ds-font-devanagari",
  "--ab-ds-domain-indigo",
  "--ab-ds-breakpoint-navigation"
]) {
  assert.ok(css.includes(token), `Missing DS-01 token: ${token}`);
}
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /\[data-ab-ds-surface="dark"\]/);
assert.doesNotMatch(css, /(^|\n)\s*(?:body|html|header|nav|main|img|a|button)\s*\{/);

const globalCss = readFileSync(globalPath, "utf8");
assert.doesNotMatch(globalCss, /foundations-v2\.css/, "DS-01 must remain opt-in and visually inert.");
assert.match(globalCss, /tokens\.css/, "Existing tokens must remain the active foundation.");

console.log("DS-01 foundation contract: PASS");
