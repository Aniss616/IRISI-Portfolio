export const LANG_STORAGE_KEY = 'irisi-lang';
export const DEFAULT_LANG = 'fr';

const LANG_PREFIX = /^\/(en|fr)(?=\/|$)/;

export function langFromPath(pathname = '') {
  const match = pathname.match(LANG_PREFIX);
  return match ? match[1] : null;
}

export function stripLangPrefix(pathname = '/') {
  const match = pathname.match(LANG_PREFIX);
  if (!match) return pathname || '/';
  return pathname.slice(match[0].length) || '/';
}

export function pathForLang(pathname, lang) {
  const clean = stripLangPrefix(pathname);
  const prefix = lang === 'en' ? '/en' : '/fr';
  return clean === '/' ? `${prefix}/` : `${prefix}${clean.startsWith('/') ? clean : `/${clean}`}`;
}

export function localizePath(to, currentPathname) {
  if (typeof to !== 'string' || !to.startsWith('/') || to.startsWith('//')) return to;
  const [path] = to.match(/^([^?#]*)(.*)$/) || [to];
  const currentLang = langFromPath(currentPathname);
  if (!currentLang || langFromPath(path)) return to;
  const split = to.match(/^([^?#]*)(.*)$/);
  const pathname = split[1] || '/';
  const suffix = split[2] || '';
  return pathname === '/' ? `/${currentLang}/${suffix}` : `/${currentLang}${pathname}${suffix}`;
}

export function readSavedLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' || saved === 'fr' ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function writeSavedLang(lang) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang === 'en' ? 'en' : 'fr');
  } catch {
    /* stockage refusé : le choix reste porté par l’URL */
  }
}

export function resolveLang(pathname, saved = readSavedLang()) {
  return langFromPath(pathname) ?? (saved === 'en' ? 'en' : 'fr');
}
