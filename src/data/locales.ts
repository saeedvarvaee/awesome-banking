export const locales = [
  { code: 'en', htmlLang: 'en', openGraphLocale: 'en_US', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'fa', htmlLang: 'fa', openGraphLocale: 'fa_IR', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' },
  { code: 'ar', htmlLang: 'ar', openGraphLocale: 'ar_SA', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
  { code: 'zh-cn', htmlLang: 'zh-CN', openGraphLocale: 'zh_CN', label: 'Simplified Chinese', nativeLabel: '简体中文', direction: 'ltr' },
  { code: 'es', htmlLang: 'es', openGraphLocale: 'es_ES', label: 'Spanish', nativeLabel: 'Español', direction: 'ltr' },
  { code: 'hi', htmlLang: 'hi', openGraphLocale: 'hi_IN', label: 'Hindi', nativeLabel: 'हिन्दी', direction: 'ltr' },
  { code: 'fr', htmlLang: 'fr', openGraphLocale: 'fr_FR', label: 'French', nativeLabel: 'Français', direction: 'ltr' },
] as const;

export type LocaleCode = (typeof locales)[number]['code'];

export function getLocale(code: string) {
  return locales.find((locale) => locale.code === code);
}

export function getLocaleDirection(code: string): 'ltr' | 'rtl' {
  return getLocale(code.toLowerCase())?.direction ?? 'ltr';
}

export function getHtmlLanguageTag(code: string): string {
  const locale = getLocale(code.toLowerCase());
  if (!locale) return 'en';
  return locale.htmlLang;
}
