import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLocaleRegistry } from './locale-registry.mjs';

const valid = `export const locales = [
  { code: 'en', htmlLang: 'en', openGraphLocale: 'en_US', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'fa', htmlLang: 'fa', openGraphLocale: 'fa_IR', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' },
  { code: 'ar', htmlLang: 'ar', openGraphLocale: 'ar_SA', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
  { code: 'zh-cn', htmlLang: 'zh-CN', openGraphLocale: 'zh_CN', label: 'Simplified Chinese', nativeLabel: '简体中文', direction: 'ltr' },
  { code: 'es', htmlLang: 'es', openGraphLocale: 'es_ES', label: 'Spanish', nativeLabel: 'Español', direction: 'ltr' },
  { code: 'hi', htmlLang: 'hi', openGraphLocale: 'hi_IN', label: 'Hindi', nativeLabel: 'हिन्दी', direction: 'ltr' },
  { code: 'fr', htmlLang: 'fr', openGraphLocale: 'fr_FR', label: 'French', nativeLabel: 'Français', direction: 'ltr' },
] as const;`;

test('parses the seven supported locales from a literal TypeScript registry', () => {
  assert.deepEqual(parseLocaleRegistry(valid).map((locale) => locale.code), ['en', 'fa', 'ar', 'zh-cn', 'es', 'hi', 'fr']);
});

test('rejects duplicate locale codes', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("{ code: 'ar', htmlLang: 'ar'", "{ code: 'fa', htmlLang: 'ar'")), /duplicate code/);
});

test('rejects missing RTL coverage', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("{ code: 'fa', htmlLang: 'fa', openGraphLocale: 'fa_IR', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' }", "{ code: 'fa', htmlLang: 'fa', openGraphLocale: 'fa_IR', label: 'Persian', nativeLabel: 'فارسی', direction: 'ltr' }")), /RTL locale direction/);
});

test('rejects a registry without English', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("  { code: 'en', htmlLang: 'en', openGraphLocale: 'en_US', label: 'English', nativeLabel: 'English', direction: 'ltr' },\n", '')), /include English/);
});

test('rejects a registry missing a supported locale', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("  { code: 'fr', htmlLang: 'fr', openGraphLocale: 'fr_FR', label: 'French', nativeLabel: 'Français', direction: 'ltr' },\n", '')), /exactly the seven supported locale codes/);
});

test('rejects invalid HTML language tags', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("htmlLang: 'zh-CN'", "htmlLang: 'zh-cn'")), /Invalid HTML language tag/);
});

test('rejects invalid Open Graph locale tags', () => {
  assert.throws(() => parseLocaleRegistry(valid.replace("openGraphLocale: 'zh_CN'", "openGraphLocale: 'zh-CN'")), /Invalid Open Graph locale/);
});
