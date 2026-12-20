// Contenu de la filière — dérivé de src/data/translations.js (source unique des
// textes). Seules les métadonnées non textuelles (numéros et jetons de couleur)
// restent définies ici. Source de référence : brochure IRISI (FST Marrakech).

import { TRANSLATIONS } from "./translations.js";

const { fr, en } = TRANSLATIONS;

export const FACTS = fr.hero.facts;

export const PILLARS = fr.overview.pillars;

const SEMESTER_META = [
  { n: "01", colorToken: "semester1" },
  { n: "02", colorToken: "semester2" },
  { n: "03", colorToken: "semester3" },
  { n: "04", colorToken: "semester4" },
  { n: "05", colorToken: "semester5" },
  { n: "06", colorToken: "semester6" },
];

const stageLine = stage => {
  if (!stage) return null;
  return stage.meta ? `${stage.title} · ${stage.meta}` : stage.title;
};

export const SEMESTERS = SEMESTER_META.map((meta, index) => {
  const semesterFr = fr.formationSection.semesters[index];
  const semesterEn = en.formationSection.semesters[index];
  const stage = stageLine(semesterFr.stage);
  const stageEn = stageLine(semesterEn.stage);
  return {
    n: meta.n,
    colorToken: meta.colorToken,
    title: semesterFr.title,
    titleEn: semesterEn.title,
    stage,
    ...(stageEn ? { stageEn } : {}),
    modules: semesterFr.modules,
    modulesEn: semesterEn.modules,
  };
});

// Sigles affichés sur les cartes fermées, où le titre complet ne tient pas.
const SHORT_LABELS = Object.fromEntries(
  [fr, en].flatMap(locale =>
    locale.formationSection.semesters.flatMap(semester =>
      semester.stage ? [[semester.stage.title, semester.stage.short]] : [],
    ),
  ),
);

// Frise du parcours : chaque semestre, suivi de son stage quand la brochure en
// prévoit un (S2, S4 et S6). Neuf entrées, dans l’ordre chronologique.
export function buildParcours(semesters = SEMESTERS, lang = "fr") {
  const isEn = lang === "en";
  const locale = TRANSLATIONS[isEn ? "en" : "fr"].formationSection;
  return semesters.flatMap(semester => {
    const semesterItem = {
      id: `semestre-${semester.n}`,
      kicker: semester.n,
      title: isEn ? semester.titleEn ?? semester.title : semester.title,
      label: `${locale.semesterShortPrefix}${Number(semester.n)}`,
      detail: isEn ? semester.modulesEn ?? semester.modules : semester.modules,
      colorToken: semester.colorToken,
      tone: "fill",
    };
    const stage = isEn ? semester.stageEn ?? semester.stage : semester.stage;
    if (!stage) return [semesterItem];

    const [title, duration] = stage.split(" · ");
    return [
      semesterItem,
      {
        id: `stage-${semester.n}`,
        kicker: locale.stageKicker,
        title,
        label: SHORT_LABELS[title] ?? title,
        meta: duration,
        detail: [],
        colorToken: semester.colorToken,
        tone: "outline",
      },
    ];
  });
}

export const CAREERS = fr.careersSection.careers;

export const ADMISSIONS = fr.admissionSection.admissions;

export const FAQ = fr.faqSection.items;

export const QUIZ = fr.orientationQuiz.quiz;

export const PROFILES = fr.orientationQuiz.profiles;
