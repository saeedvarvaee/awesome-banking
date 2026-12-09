import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const globalCss = readFileSync(new URL('../../src/styles/global.css', import.meta.url), 'utf8');

const hasToken = (name) => new RegExp('(^|\\n)\\s*--' + name + '\\s*:', 'm').test(css);
const tokenValue = (name) => {
  const match = css.match(new RegExp('(^|\\n)\\s*--' + name + '\\s*:\\s*([^;]+);', 'm'));
  return match?.[2]?.trim() ?? null;
};

test('design token foundation defines primitive and semantic color roles', () => {
  const required = [
    'primitive-color-ink-navy',
    'primitive-color-deep-slate',
    'primitive-color-paper',
    'primitive-color-warm-white',
    'primitive-color-muted-gold',
    'primitive-color-link-blue',
    'color-surface-canvas',
    'color-surface-primary',
    'color-surface-elevated',
    'color-text-primary',
    'color-text-secondary',
    'color-text-muted',
    'color-border-default',
    'color-action-primary',
    'color-action-accent',
    'color-focus-ring',
    'color-status-success',
    'color-status-warning',
    'color-status-danger',
  ];
  for (const name of required) assert.equal(hasToken(name), true, 'Missing token: --' + name);
});

test('legacy stylesheet contracts remain available with the original link color', () => {
  for (const name of ['color-ink', 'color-slate', 'color-panel', 'color-paper', 'color-warm', 'color-gold', 'color-muted', 'color-border', 'color-link', 'font-sans', 'font-mono', 'content-width', 'reading-width', 'page-gutter', 'space-section']) {
    assert.equal(hasToken(name), true, 'Missing compatibility token: --' + name);
  }
  assert.equal(tokenValue('color-link'), '#356AE6');
});

test('shared typography, spacing, shape, motion and layout scales are present', () => {
  for (const name of [
    'font-family-latin', 'font-family-rtl', 'font-family-cjk', 'font-family-mono',
    'type-size-body', 'type-size-h1', 'type-line-body',
    'space-0', 'space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6', 'space-8', 'space-10', 'space-12', 'space-16', 'space-20', 'space-24',
    'radius-sm', 'radius-md', 'radius-lg', 'radius-xl',
    'shadow-sm', 'shadow-md', 'shadow-lg',
    'motion-duration-fast', 'motion-duration-standard', 'motion-duration-slow',
    'z-header', 'z-dropdown', 'z-overlay',
  ]) {
    assert.equal(hasToken(name), true, 'Missing foundation token: --' + name);
  }
});

test('Tailwind theme bridge keeps the existing public color utilities', () => {
  for (const name of ['color-ink', 'color-slate', 'color-panel', 'color-paper', 'color-warm', 'color-gold', 'color-muted', 'color-border', 'color-link']) {
    assert.equal(hasToken(name), true, 'Missing @theme color: --' + name);
  }
});

test('global document foundation consumes semantic tokens', () => {
  for (const contract of [
    'background: var(--color-surface-canvas)',
    'color: var(--color-text-primary)',
    'font-family: var(--font-sans)',
    'line-height: var(--type-line-body)',
    'background: var(--color-surface-primary)',
    'color: var(--color-action-accent)',
  ]) {
    assert.equal(globalCss.includes(contract), true, 'Global styles must consume ' + contract);
  }
});
