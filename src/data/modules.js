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
  },
];

export const findModule = slug => FEATURED_MODULES.find(module => module.slug === slug);
