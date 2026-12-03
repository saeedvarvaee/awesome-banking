export const locales = [
  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', direction: 'rtl' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
  { code: 'zh-cn', label: 'Simplified Chinese', nativeLabel: '简体中文', direction: 'ltr' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', direction: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', direction: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', direction: 'ltr' },
] as const;

export type LocaleCode = (typeof locales)[number]['code'];

export function getLocale(code: string) {
  return locales.find((locale) => locale.code === code);
}
