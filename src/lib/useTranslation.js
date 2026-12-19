import { TRANSLATIONS } from "../data/translations.js";
import { useLang } from "./useLang.js";

export function getTranslations(lang = 'fr') {
  return lang === 'en' ? TRANSLATIONS.en : TRANSLATIONS.fr;
}

export function useTranslation() {
  const { lang } = useLang();
  return getTranslations(lang);
}
