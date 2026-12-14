// Modules mis en avant dans le carrousel « Modules à la une ».
// `colors` = dégradé du poster : deux teintes de la palette, une par module.
export const FEATURED_MODULES = [
  {
    slug: "developpement-web-back-end",
    code: "MOD 10",
    name: "Développement web back-end",
    semester: "Semestre 2",
    description:
      "Construire les services qui portent une application : routes, authentification, accès aux données et mise en ligne.",
    topics: ["API REST et conventions HTTP", "Authentification et sessions", "Accès aux bases de données", "Tests et déploiement"],
    colorTokens: ["primary", "accentSecondary"],
    en: {
      name: "Back-end Web Development",
      semester: "Semester 2",
      description: "Build the services behind an application: routes, authentication, data access and deployment.",
      topics: ["REST APIs and HTTP conventions", "Authentication and sessions", "Database access", "Testing and deployment"],
    },
  },
  {
    slug: "developpement-web-front-end",
    code: "MOD 17",
    name: "Développement web front-end",
    semester: "Semestre 3",
    description:
      "Transformer une maquette en interface : composants, états, accessibilité et performance côté navigateur.",
    topics: ["Composants et état applicatif", "Mise en page responsive", "Accessibilité et sémantique", "Performance et outillage"],
    colorTokens: ["primary", "accentWarm"],
    en: {
      name: "Front-end Web Development",
      semester: "Semester 3",
      description: "Turn a mockup into an interface: components, state, accessibility and browser performance.",
      topics: ["Components and application state", "Responsive layout", "Accessibility and semantics", "Performance and tooling"],
    },
  },
  {
    slug: "machine-learning",
    code: "MOD 16",
    name: "Machine learning & reinforcement learning",
    semester: "Semestre 3",
    description:
      "Faire apprendre un modèle à partir de données : préparation, entraînement, évaluation et limites.",
    topics: ["Apprentissage supervisé", "Évaluation et sur-apprentissage", "Apprentissage par renforcement", "Mise en production d'un modèle"],
    colorTokens: ["accentSecondary", "primary"],
    en: {
      name: "Machine Learning & Reinforcement Learning",
      semester: "Semester 3",
      description: "Train a model from data: preparation, training, evaluation and limits.",
      topics: ["Supervised learning", "Evaluation and overfitting", "Reinforcement learning", "Putting a model into production"],
    },
  },
  {
    slug: "deep-learning-ia-generative",
    code: "MOD 31",
    name: "Deep learning & IA générative",
    semester: "Semestre 5",
    description:
      "Réseaux profonds, modèles génératifs et grands modèles de langage : principes, entraînement et usages.",
    topics: ["Réseaux convolutifs et récurrents", "Transformers et attention", "Modèles génératifs", "Fine-tuning et évaluation"],
    colorTokens: ["accentWarm", "primary"],
    en: {
      name: "Deep Learning & Generative AI",
      semester: "Semester 5",
      description: "Deep networks, generative models and large language models: principles, training and uses.",
      topics: ["Convolutional and recurrent networks", "Transformers and attention", "Generative models", "Fine-tuning and evaluation"],
    },
  },
  {
    slug: "virtualisation-et-cloud",
    code: "MOD 27",
    name: "Virtualisation et cloud computing",
    semester: "Semestre 4",
    description:
      "Passer d'un serveur physique à une plateforme élastique : hyperviseurs, conteneurs, orchestration et coûts.",
    topics: ["Hyperviseurs et machines virtuelles", "Conteneurs et orchestration", "Réseaux et stockage cloud", "Coûts et dimensionnement"],
    colorTokens: ["accentSecondary", "textTertiary"],
    en: {
      name: "Virtualization and Cloud Computing",
      semester: "Semester 4",
      description: "Move from a physical server to an elastic platform: hypervisors, containers, orchestration and costs.",
      topics: ["Hypervisors and virtual machines", "Containers and orchestration", "Cloud networking and storage", "Costs and sizing"],
    },
  },
  {
    slug: "bases-de-donnees",
    code: "MOD 11",
    name: "Bases de données",
    semester: "Semestre 2",
    description:
      "Modéliser, interroger et garantir la cohérence des données qui font tourner les applications.",
    topics: ["Modèle relationnel et normalisation", "SQL et optimisation de requêtes", "Transactions et concurrence", "NoSQL et choix de stockage"],
    colorTokens: ["accentWarm", "accentSecondary"],
    en: {
      name: "Databases",
      semester: "Semester 2",
      description: "Model, query and guarantee the consistency of the data that runs applications.",
      topics: ["Relational model and normalization", "SQL and query optimization", "Transactions and concurrency", "NoSQL and storage choices"],
    },
  },
  {
    slug: "securite-des-applications",
    code: "MOD 33",
    name: "Sécurité des applications et des services",
    semester: "Semestre 5",
    description:
      "Penser la sécurité dès la conception : menaces, chiffrement, durcissement et gestion des identités.",
    topics: ["Menaces et modèles d'attaque", "Chiffrement et gestion des secrets", "Durcissement des services", "Audit et réponse à incident"],
    colorTokens: ["textTertiary", "primary"],
    en: {
      name: "Application and Service Security",
      semester: "Semester 5",
      description: "Build security in from the design stage: threats, encryption, hardening and identity management.",
      topics: ["Threats and attack models", "Encryption and secret management", "Service hardening", "Audit and incident response"],
    },
  },
  {
    slug: "programmation-mobile",
    code: "MOD 18",
    name: "Programmation mobile",
    semester: "Semestre 3",
    description:
      "Concevoir une application mobile complète : navigation, stockage local, réseau et publication.",
    topics: ["Navigation et cycle de vie", "Stockage local et synchronisation", "Consommation d'API", "Publication et distribution"],
    colorTokens: ["primary", "textTertiary"],
    en: {
      name: "Mobile Programming",
      semester: "Semester 3",
      description: "Design a complete mobile application: navigation, local storage, networking and publishing.",
      topics: ["Navigation and lifecycle", "Local storage and synchronization", "API consumption", "Publishing and distribution"],
    },
  },
];

export const localizeModule = (module, lang = 'fr') => {
  if (!module || lang !== 'en' || !module.en) return module;
  return { ...module, ...module.en, lang };
};

export const localizeModules = (lang = 'fr') => FEATURED_MODULES.map(module => localizeModule(module, lang));

export const findModule = (slug, lang = 'fr') =>
  localizeModule(FEATURED_MODULES.find(module => module.slug === slug), lang);
