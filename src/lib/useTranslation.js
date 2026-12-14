import { TRANSLATIONS } from "../data/translations.js";

export function getTranslations(pathname) {
  const isEn = typeof window !== 'undefined' ? window.location.pathname.startsWith('/en') : pathname?.startsWith('/en');
  return isEn ? TRANSLATIONS.en : TRANSLATIONS.fr;
}
