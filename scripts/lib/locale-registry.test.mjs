import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLocaleRegistry } from './locale-registry.mjs';

const valid = `export const locales = [
  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
] as const;`;

test('parses a literal TypeScript locale registry', () => {
  assert.deepEqual(parseLocaleRegistry(valid).map((locale) => locale.code), ['en', 'fa', 'ar']);
});

test('rejects duplicate locale codes', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("  { code: 'ar'", "  { code: 'fa'")), /duplicate code/);
});

test('rejects missing RTL coverage', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("direction: 'rtl' },\n  { code: 'ar'", "direction: 'ltr' },\n  { code: 'ar'")), /RTL locale direction/);
});

test('rejects a registry without English', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },\n", '')), /include English/);
});
