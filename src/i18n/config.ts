// Two languages: English at the root, Indonesian under /id/.
//
// The default locale carries no prefix, so every English address the site
// already had stays exactly where it was. Adding a third language later means
// one more entry here and one more folder of copy.

export const LOCALES = ['en', 'id'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** What each language calls itself, for the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  id: 'Bahasa Indonesia',
};

/** The `lang` attribute and the hreflang value. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: 'en',
  id: 'id',
};

/** Which language a page belongs to, read off its own address. */
export function localeOf(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (LOCALES as readonly string[]).includes(seg ?? '') && seg !== DEFAULT_LOCALE
    ? (seg as Locale)
    : DEFAULT_LOCALE;
}

/** The same page in another language. Pass the English path. */
export function localised(path: string, locale: Locale): string {
  return locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;
}

/** Strip the language prefix, giving the English path back. */
export function neutralPath(pathname: string): string {
  const locale = localeOf(pathname);
  if (locale === DEFAULT_LOCALE) return pathname;
  const rest = pathname.slice(locale.length + 1);
  return rest.startsWith('/') ? rest : `/${rest}`;
}
