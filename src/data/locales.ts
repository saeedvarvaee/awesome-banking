export const locales = [
  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
  { code: 'zh-cn', label: 'Simplified Chinese', nativeLabel: '简体中文', direction: 'ltr' },
] as const;

export type LocaleCode = (typeof locales)[number]['code'];

export function getLocale(code: string) {
  return locales.find((locale) => locale.code === code);
}
