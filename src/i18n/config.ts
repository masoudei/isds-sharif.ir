export const LOCALES = ['fa', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fa';

export const LOCALE_META = {
  fa: { label: 'فارسی', short: 'FA', dir: 'rtl', htmlLang: 'fa' },
  en: { label: 'English', short: 'EN', dir: 'ltr', htmlLang: 'en' },
} as const;

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fa';
}

export function getLocaleFromUrl(url: URL): Locale {
  return getLocaleFromPath(url.pathname);
}

export function localizePath(path: string, lang: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'fa') return clean;
  return clean === '/' ? '/en/' : `/en/${clean.replace(/^\/+/, '')}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const base =
    pathname === '/en' || pathname === '/en/'
      ? '/'
      : pathname.startsWith('/en/')
        ? pathname.slice(3)
        : pathname;
  return localizePath(base || '/', target);
}

export function localeAlternates(pathname: string): { fa: string; en: string } {
  const fa = switchLocalePath(pathname, 'fa');
  return { fa, en: localizePath(fa, 'en') };
}
