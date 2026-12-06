// Contenu de la filière — source : brochure IRISI (FST Marrakech).

export const FACTS = [
  { value: "6", label: "semestres" },
  { value: "30+", label: "modules" },
  { value: "3", label: "stages & PFE" },
  { value: "6", label: "métiers visés" },
];

export const PILLARS = [
  {
    title: "Objectifs",
    items: [
      "Concevoir et administrer des infrastructures complexes",
      "Maîtriser réseaux, cloud et systèmes d’information",
      "Développer des applications web et mobiles",
      "Piloter des projets en mode agile et DevOps",
    ],
  },
  {
    title: "Compétences",
    items: [
      "Administration systèmes et réseaux",
      "Bases de données et cloud computing",
      "Développement full-stack",
      "Sécurité des applications et des services",
    ],
  },
  {
    title: "Débouchés",
    items: [
      "Ingénieur réseaux",
      "Architecte cloud",
      "Consultant systèmes d’information",
      "Data / Big Data engineer",
    ],
  },
];

export const SEMESTERS = [
  {
    n: "01",
    colorToken: "semester1",
    title: "Semestre 1",
    stage: null,
    modules: [
      "Mathématique pour l’ingénieur",
      "Programmation orientée objet Java",
      "Systèmes d’exploitation",
      "Réseaux et standardisation",
      "Système d’information",
      "Systèmes de gestion de contenu (CMS)",
      "Langues étrangères (anglais / français)",
    ],
  },
  {
    n: "02",
    colorToken: "semester2",
    title: "Semestre 2",
    stage: "Stage initiation · 30 jours",
    modules: [
      "Génie logiciel et UML",
      { slug: "developpement-web-back-end" },
      { slug: "bases-de-donnees" },
      "Réseaux et protocoles",
      "Administration systèmes et réseaux",
      "Power Skills : art et culture",
      "Langues étrangères (anglais / français)",
    ],
  },
  {
    n: "03",
    colorToken: "semester3",
    title: "Semestre 3",
    stage: null,
    modules: [
      { slug: "machine-learning" },
      { slug: "developpement-web-front-end" },
      { slug: "programmation-mobile" },
      "Programmation Java et sécurité",
      "Vision par ordinateur",
      "Power Skills : intelligence artificielle et IoT",
      "Langues étrangères (français / anglais)",
    ],
  },
  {
    n: "04",
    colorToken: "semester4",
    title: "Semestre 4",
    stage: "Stage technicien · 60 jours",
    modules: [
      "Conduite de projet informatique et méthodes agiles",
      "Génie logiciel et DevOps",
      "Business intelligence et data warehouse",
      "Programmation concurrentielle",
      { slug: "virtualisation-et-cloud" },
      "Power Skills : management de projets et entreprise",
      "Langues étrangères (français / anglais)",
    ],
  },
  {
    n: "05",
    colorToken: "semester5",
    title: "Semestre 5",
    stage: null,
    modules: [
      "NLP et web analytics",
      { slug: "deep-learning-ia-generative" },
      "Gouvernance des données et big data",
      { slug: "securite-des-applications" },
      "Innovation et avancées technologiques dans les projets",
      "Power Skills : employment skills",
      "Langues étrangères (français / anglais)",
    ],
  },
  {
    n: "06",
    colorToken: "semester6",
    title: "Semestre 6",
    stage: "Projet de fin d’études",
    modules: ["Projet de fin d’études (PFE) — sujet, encadrement, soutenance."],
  },
];

// Sigles affichés sur les cartes fermées, où le titre complet ne tient pas.
const SHORT_LABELS = {
  "Stage initiation": "Init",
  "Stage technicien": "Tech",
  "Projet de fin d’études": "PFE",
};

// Frise du parcours : chaque semestre, suivi de son stage quand la brochure en
// prévoit un (S2, S4 et S6). Neuf entrées, dans l’ordre chronologique.
export function buildParcours(semesters = SEMESTERS) {
  return semesters.flatMap(semester => {
    const semesterItem = {
      id: `semestre-${semester.n}`,
      kicker: semester.n,
      title: semester.title,
      label: `S${Number(semester.n)}`,
      detail: semester.modules,
      colorToken: semester.colorToken,
      tone: "fill",
    };
    if (!semester.stage) return [semesterItem];

    const [title, duration] = semester.stage.split(" · ");
    return [
      semesterItem,
      {
        id: `stage-${semester.n}`,
        kicker: "Stage",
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

export const CAREERS = [
  { title: "Ingénieur réseaux", desc: "Conçoit, déploie et exploite les infrastructures." },
  { title: "Administrateur systèmes et réseaux", desc: "Garantit la disponibilité et la sécurité du SI." },
  { title: "Architecte cloud", desc: "Dimensionne des plateformes virtualisées et élastiques." },
  { title: "Consultant systèmes d’information", desc: "Accompagne la transformation numérique des organisations." },
  { title: "Développeur full-stack", desc: "Réalise des applications web complètes et sécurisées." },
  { title: "Data / Big Data engineer", desc: "Industrialise la collecte et le traitement des données." },
];

export const ADMISSIONS = [
  {
    title: "Première année",
    body: "Ouverte aux titulaires de deux années préparatoires, d’un DEUG, d’un DEUST ou d’une licence en informatique.",
    detail: "Sélection : dossier, test écrit et entretien.",
  },
  {
    title: "Passerelles en deuxième année",
    body: "Licence en sécurité, cybersécurité ou développement ; ou validation de la première année du cycle ingénieur SIT.",
    detail: "Sélection : dossier, test et entretien.",
  },
];

export const FAQ = [
  {
    q: "Quel est le rythme de la formation ?",
    a: "Trois ans, six semestres, avec des modules techniques, des langues et des Power Skills à chaque semestre.",
  },
  {
    q: "Quels stages sont prévus ?",
    a: "Un stage d’initiation de 30 jours fin S2, un stage technicien de 60 jours fin S4, puis le projet de fin d’études au S6.",
  },
  {
    q: "Quels diplômes sont acceptés ?",
    a: "Deux années préparatoires, un DEUG, un DEUST ou une licence en informatique. Des passerelles existent vers la deuxième année.",
  },
  {
    q: "Comment se passe la sélection ?",
    a: "Sur dossier, puis un test écrit (programmation, bases de données, réseaux, logique) et un entretien.",
  },
  {
    q: "Quel métier à la sortie ?",
    a: "Ingénieur réseaux, architecte cloud, développeur full-stack ou data engineer, selon les modules et les stages choisis.",
  },
];

export const QUIZ = [
  {
    q: "Quel problème avez-vous envie de résoudre ?",
    options: [
      { label: "Un réseau qui lâche à 3 h du matin", profile: "reseau" },
      { label: "Une plateforme à dimensionner pour la charge", profile: "cloud" },
      { label: "Un jeu de données illisible à faire parler", profile: "data" },
      { label: "Une application que personne n’arrive à utiliser", profile: "dev" },
    ],
  },
  {
    q: "Votre outil de prédilection ?",
    options: [
      { label: "Le terminal et l’analyse de trafic", profile: "reseau" },
      { label: "Les conteneurs et l’infrastructure as code", profile: "cloud" },
      { label: "Python et les notebooks", profile: "data" },
      { label: "L’éditeur de code et un framework web", profile: "dev" },
    ],
  },
  {
    q: "Dans un projet d’équipe, vous êtes…",
    options: [
      { label: "Celui qui monte et sécurise la maquette technique", profile: "reseau" },
      { label: "Celui qui automatise le déploiement", profile: "cloud" },
      { label: "Celui qui mesure, modélise et explique", profile: "data" },
      { label: "Celui qui livre l’interface et les fonctionnalités", profile: "dev" },
    ],
  },
  {
    q: "Ce qui vous motive le plus ?",
    options: [
      { label: "La disponibilité et la robustesse des services", profile: "reseau" },
      { label: "L’élasticité et le coût maîtrisé", profile: "cloud" },
      { label: "Prédire avant que l’événement n’arrive", profile: "data" },
      { label: "Livrer vite quelque chose d’utile", profile: "dev" },
    ],
  },
  {
    q: "Le module qui vous attire le plus ?",
    options: [
      { label: "Réseaux et protocoles", profile: "reseau" },
      { label: "Virtualisation et cloud computing", profile: "cloud" },
      { label: "Deep learning et IA générative", profile: "data" },
      { label: "Développement web front-end", profile: "dev" },
    ],
  },
];

export const PROFILES = {
  reseau: {
    name: "Réseau",
    metier: "Ingénieur réseaux",
    desc: "Vous aimez les systèmes qui doivent tenir debout : routage, protocoles, supervision et sécurité des infrastructures.",
    modules: ["Réseaux et protocoles", "Administration systèmes et réseaux", "Sécurité des applications et des services"],
  },
  cloud: {
    name: "Cloud",
    metier: "Architecte cloud",
    desc: "Vous pensez en plateformes : virtualisation, conteneurs, automatisation et coût maîtrisé des environnements.",
    modules: ["Virtualisation et cloud computing", "Génie logiciel et DevOps", "Systèmes d’exploitation"],
  },
  data: {
    name: "Données",
    metier: "Data / Big Data engineer",
    desc: "Vous transformez les volumes bruts en décisions : modèles, entrepôts de données et industrialisation des traitements.",
    modules: ["Gouvernance des données et big data", "Business intelligence et data warehouse", "Machine learning & reinforcement learning"],
  },
  dev: {
    name: "Développement",
    metier: "Développeur full-stack",
    desc: "Vous construisez le produit : du back-end au front-end, avec des méthodes agiles et du code maintenable.",
    modules: ["Développement web back-end", "Développement web front-end", "Génie logiciel et UML"],
  },
};
