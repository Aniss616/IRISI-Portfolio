// Modules mis en avant dans le carrousel « Modules à la une ».
// Les textes (FR + EN) vivent dans src/data/translations.js ; seules les
// métadonnées non textuelles (slug, code, couleurs) restent ici.
// `colorTokens` = dégradé du poster : deux teintes de la palette, une par module.

import { TRANSLATIONS } from "./translations.js";

const MODULE_META = [
  { slug: "developpement-web-back-end", code: "MOD 10", colorTokens: ["primary", "accentSecondary"] },
  { slug: "developpement-web-front-end", code: "MOD 17", colorTokens: ["primary", "accentWarm"] },
  { slug: "machine-learning", code: "MOD 16", colorTokens: ["accentSecondary", "primary"] },
  { slug: "deep-learning-ia-generative", code: "MOD 31", colorTokens: ["accentWarm", "primary"] },
  { slug: "virtualisation-et-cloud", code: "MOD 27", colorTokens: ["accentSecondary", "textTertiary"] },
  { slug: "bases-de-donnees", code: "MOD 11", colorTokens: ["accentWarm", "accentSecondary"] },
  { slug: "securite-des-applications", code: "MOD 33", colorTokens: ["textTertiary", "primary"] },
  { slug: "programmation-mobile", code: "MOD 18", colorTokens: ["primary", "textTertiary"] },
];

export const FEATURED_MODULES = MODULE_META.map(({ slug, code, colorTokens }) => {
  const { fr, en } = TRANSLATIONS;
  const moduleFr = fr.modules[slug];
  const moduleEn = en.modules[slug];
  return {
    slug,
    code,
    name: moduleFr.name,
    semester: moduleFr.semester,
    description: moduleFr.description,
    topics: moduleFr.topics,
    colorTokens,
    en: {
      name: moduleEn.name,
      semester: moduleEn.semester,
      description: moduleEn.description,
      topics: moduleEn.topics,
    },
  };
});

export const localizeModule = (module, lang = 'fr') => {
  if (!module || lang !== 'en' || !module.en) return module;
  return { ...module, ...module.en, lang };
};

export const localizeModules = (lang = 'fr') => FEATURED_MODULES.map(module => localizeModule(module, lang));

export const findModule = (slug, lang = 'fr') =>
  localizeModule(FEATURED_MODULES.find(module => module.slug === slug), lang);
