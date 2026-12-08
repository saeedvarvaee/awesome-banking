import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLocaleRegistry } from './locale-registry.mjs';

const valid = `export const locales = [
  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
  { code: 'zh-cn', label: 'Simplified Chinese', nativeLabel: '简体中文', direction: 'ltr' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', direction: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', direction: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', direction: 'ltr' },
] as const;`;

test('parses the seven supported locales from a literal TypeScript registry', () => {
  assert.deepEqual(parseLocaleRegistry(valid).map((locale) => locale.code), ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']);
});

test('rejects duplicate locale codes', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("{ code: 'ar'", "{ code: 'fa'")), /duplicate code/);
});

test('rejects missing RTL coverage', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("{ code: 'fa', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' }", "{ code: 'fa', label: 'Persian', nativeLabel: 'فارسی', direction: 'ltr' }")), /RTL locale direction/);
});

test('rejects a registry without English', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },\n", '')), /include English/);
});

test('rejects a registry missing a supported locale', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("  { code: 'fr', label: 'French', nativeLabel: 'Français', direction: 'ltr' },\n", '')), /exactly the seven supported locale codes/);
});
