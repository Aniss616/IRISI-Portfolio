// Source unique de tous les textes affichés sur le site (FR + EN).
//
// Règles d'édition :
// - Chaque clé existe dans `fr` et dans `en`, avec exactement la même structure.
// - Ne pas traduire les clés, les `id` d'ancre, les `slug` de module, ni les
//   valeurs `profile` du quiz.
// - Les titres peuvent contenir \n : TechHeading dessine chaque ligne séparément.
// - Dans `formationSection.semesters`, garder l'ordre des six semestres et les
//   entrées `{ slug }` telles quelles ; `stage` vaut `null` ou
//   `{ title, short, meta? }`. `short` est le sigle affiché sur les cartes fermées.
// - Dans `modules`, les clés sont les slugs des routes : ne pas les renommer.
//   Le code (MOD …) et les couleurs restent dans `src/data/modules.js`.
// - Dans `orientationQuiz`, les clés de `profiles` doivent rester identiques aux
//   valeurs `profile` des options.
// - Les gabarits utilisent des jetons entre accolades : `{label}`, `{current}`,
//   `{total}`, `{index}`, `{name}`. Ne pas modifier ces jetons.
// - Ne pas inventer de fait académique, d'admission, institutionnel ou de contact :
//   la source de référence est `public/brochure-irisi.pdf`.

export const TRANSLATIONS = {
  fr: {
    // Référencement — titre de l’onglet et meta description (voir aussi index.html via vite.config.js).
    meta: {
      title: "IRISI — Ingénierie en Réseaux Informatique et Systèmes d'Information · FST Marrakech",
      description: "Filière du cycle ingénieur IRISI : réseaux, systèmes d'information, cloud, données et intelligence artificielle. FST Marrakech — Université Cadi Ayyad.",
    },
    // Interface générale : accessibilité, chargement, langue et thème.
    skipLink: "Aller au contenu",
    loading: "Chargement de la page…",
    navLabel: "Navigation principale",
    folder: { ariaLabelTemplate: "Dossier {label}", fallbackLabel: "Dossier" },
    langToggle: {
      label: "Passer en anglais",
      title: "Passer en anglais",
      text: "EN",
    },
    themeToggle: {
      label: "Thème sombre",
      toLight: "Passer au thème clair",
      toDark: "Passer au thème sombre",
    },
    // Pied de page.
    footer: {
      brand: "IRISI",
      navLabel: "Liens de pied de page",
      institution: "FST Marrakech, Université Cadi Ayyad.",
      disclaimer: "Portfolio étudiant — non officiel",
    },
    // Pages d’erreur et fiches module.
    notFoundPage: {
      eyebrow: "Page introuvable",
      title: "Cette page n’existe pas.",
      backHome: "← Retour à l’accueil",
    },
    modulePage: {
      notFoundEyebrow: "Module introuvable",
      notFoundTitle: "Ce module n’existe pas.",
      backToModules: "← Retour aux modules",
      featuredLink: "← Modules à la une",
      syllabus: "Au programme",
      seeSemesters: "Voir les six semestres",
      posterGenerated: "poster généré",
      simplifiedPreview: "aperçu simplifié",
      nextModule: "Module suivant",
      quiz: {
        label: "Mini quiz",
        title: "Quiz d'exercice",
        hint: "5 questions · le score s'affiche à la fin",
        submit: "Valider",
        next: "Question suivante",
        correct: "Bonne réponse.",
        incorrect: "Réponse incorrecte.",
        score: "Score final",
        open: "Ouvrir le quiz",
        close: "Fermer",
        questionPrefix: "Question",
        previous: "Précédent",
        resultEyebrow: "Résultat",
        correctAnswer: "Réponse correcte :",
        restart: "Refaire le quiz",
      },
    },
    // Appel à l’action dessiné sur les posters canvas des modules.
    poster: {
      cta: "VOIR LE MODULE  →",
    },
    // Navigation et contenu de la page d’accueil.
    nav: [
      {
        id: "filiere",
        label: "La filière",
      },
      {
        id: "formation",
        label: "Formation",
      },
      {
        id: "modules",
        label: "Modules",
      },
      {
        id: "metiers",
        label: "Métiers",
      },
      {
        id: "faq",
        label: "FAQ",
      },
      {
        id: "admission",
        label: "Admission",
      },
      {
        id: "club",
        label: "Club CSC",
      },
      {
        id: "contact",
        label: "Contact",
      },
    ],
    hero: {
      eyebrow: "Cycle ingénieur · FST Marrakech · Semestres 1 à 6",
      title: "Ingénierie en Réseaux\nInformatique & Systèmes\nd’Information",
      description: "Concevoir, déployer et sécuriser les infrastructures réseau, le cloud et les systèmes d’information de demain.",
      cta: "Découvrir la filière",
      facts: [
        {
          value: "6",
          label: "semestres",
        },
        {
          value: "30+",
          label: "modules",
        },
        {
          value: "3",
          label: "stages & PFE",
        },
        {
          value: "6",
          label: "métiers visés",
        },
      ],
    },
    overview: {
      eyebrow: "La filière en bref",
      title: "Former des ingénieurs\nqui relient les systèmes\naux usages.",
      intro: "Le programme IRISI forme des ingénieurs spécialisés dans les réseaux informatiques et les systèmes d’information : concevoir et administrer des infrastructures complexes, maîtriser les technologies de pointe — réseaux, bases de données, cloud, middleware — et piloter des projets en méthodes agiles et DevOps.",
      pillars: [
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
      ],
    },
    modulesSection: {
      eyebrow: "Sélection",
      title: "Modules à la une.",
      description: "Les huit modules qui portent le métier, du back-end à l’IA générative. Glissez la rangée, cliquez une carte pour l’ouvrir.",
      swipeHint: "glisser · ← → · clic",
      listLabel: "Modules disponibles",
      carouselLabel: "Carrousel d’images",
      carouselItemLabel: "Module",
      carouselStatus: "{label}, {current} sur {total}",
      openModule: "Ouvrir le module",
      allModules: "Liens vers les huit modules",
    },
    modules: {
      "developpement-web-back-end": {
        name: "Développement web back-end",
        semester: "Semestre 2",
        description: "Construire les services qui portent une application : routes, authentification, accès aux données et mise en ligne.",
        topics: [
          "API REST et conventions HTTP",
          "Authentification et sessions",
          "Accès aux bases de données",
          "Tests et déploiement",
        ],
      },
      "developpement-web-front-end": {
        name: "Développement web front-end",
        semester: "Semestre 3",
        description: "Transformer une maquette en interface : composants, états, accessibilité et performance côté navigateur.",
        topics: [
          "Composants et état applicatif",
          "Mise en page responsive",
          "Accessibilité et sémantique",
          "Performance et outillage",
        ],
      },
      "machine-learning": {
        name: "Machine learning & reinforcement learning",
        semester: "Semestre 3",
        description: "Faire apprendre un modèle à partir de données : préparation, entraînement, évaluation et limites.",
        topics: [
          "Apprentissage supervisé",
          "Évaluation et sur-apprentissage",
          "Apprentissage par renforcement",
          "Mise en production d'un modèle",
        ],
      },
      "deep-learning-ia-generative": {
        name: "Deep learning & IA générative",
        semester: "Semestre 5",
        description: "Réseaux profonds, modèles génératifs et grands modèles de langage : principes, entraînement et usages.",
        topics: [
          "Réseaux convolutifs et récurrents",
          "Transformers et attention",
          "Modèles génératifs",
          "Fine-tuning et évaluation",
        ],
      },
      "virtualisation-et-cloud": {
        name: "Virtualisation et cloud computing",
        semester: "Semestre 4",
        description: "Passer d'un serveur physique à une plateforme élastique : hyperviseurs, conteneurs, orchestration et coûts.",
        topics: [
          "Hyperviseurs et machines virtuelles",
          "Conteneurs et orchestration",
          "Réseaux et stockage cloud",
          "Coûts et dimensionnement",
        ],
      },
      "bases-de-donnees": {
        name: "Bases de données",
        semester: "Semestre 2",
        description: "Modéliser, interroger et garantir la cohérence des données qui font tourner les applications.",
        topics: [
          "Modèle relationnel et normalisation",
          "SQL et optimisation de requêtes",
          "Transactions et concurrence",
          "NoSQL et choix de stockage",
        ],
      },
      "securite-des-applications": {
        name: "Sécurité des applications et des services",
        semester: "Semestre 5",
        description: "Penser la sécurité dès la conception : menaces, chiffrement, durcissement et gestion des identités.",
        topics: [
          "Menaces et modèles d'attaque",
          "Chiffrement et gestion des secrets",
          "Durcissement des services",
          "Audit et réponse à incident",
        ],
      },
      "programmation-mobile": {
        name: "Programmation mobile",
        semester: "Semestre 3",
        description: "Concevoir une application mobile complète : navigation, stockage local, réseau et publication.",
        topics: [
          "Navigation et cycle de vie",
          "Stockage local et synchronisation",
          "Consommation d'API",
          "Publication et distribution",
        ],
      },
    },
    // Contenu académique : parcours, débouchés, FAQ et admission.
    formationSection: {
      eyebrow: "Le parcours",
      title: "Six semestres, deux stages,\nun projet de fin d’études.",
      description: "Survolez ou touchez un semestre pour voir ses modules ; les stages s’intercalent entre les semestres qui les précèdent.",
      brochure: "Brochure PDF",
      pillarsLabel: "Six semestres et trois stages",
      stageKicker: "Stage",
      semesterShortPrefix: "S",
      semesters: [
        {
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
          title: "Semestre 2",
          stage: {
            title: "Stage initiation",
            short: "Init",
            meta: "30 jours",
          },
          modules: [
            "Génie logiciel et UML",
            {
              slug: "developpement-web-back-end",
            },
            {
              slug: "bases-de-donnees",
            },
            "Réseaux et protocoles",
            "Administration systèmes et réseaux",
            "Power Skills : art et culture",
            "Langues étrangères (anglais / français)",
          ],
        },
        {
          title: "Semestre 3",
          stage: null,
          modules: [
            {
              slug: "machine-learning",
            },
            {
              slug: "developpement-web-front-end",
            },
            {
              slug: "programmation-mobile",
            },
            "Programmation Java et sécurité",
            "Vision par ordinateur",
            "Power Skills : intelligence artificielle et IoT",
            "Langues étrangères (français / anglais)",
          ],
        },
        {
          title: "Semestre 4",
          stage: {
            title: "Stage technicien",
            short: "Tech",
            meta: "60 jours",
          },
          modules: [
            "Conduite de projet informatique et méthodes agiles",
            "Génie logiciel et DevOps",
            "Business intelligence et data warehouse",
            "Programmation concurrentielle",
            {
              slug: "virtualisation-et-cloud",
            },
            "Power Skills : management de projets et entreprise",
            "Langues étrangères (français / anglais)",
          ],
        },
        {
          title: "Semestre 5",
          stage: null,
          modules: [
            "NLP et web analytics",
            {
              slug: "deep-learning-ia-generative",
            },
            "Gouvernance des données et big data",
            {
              slug: "securite-des-applications",
            },
            "Innovation et avancées technologiques dans les projets",
            "Power Skills : employment skills",
            "Langues étrangères (français / anglais)",
          ],
        },
        {
          title: "Semestre 6",
          stage: {
            title: "Projet de fin d’études",
            short: "PFE",
          },
          modules: [
            "Projet de fin d’études (PFE) — sujet, encadrement, soutenance.",
          ],
        },
      ],
    },
    careersSection: {
      eyebrow: "Débouchés",
      title: "Six métiers,\nun même socle technique.",
      careers: [
        {
          title: "Ingénieur réseaux",
          desc: "Conçoit, déploie et exploite les infrastructures.",
        },
        {
          title: "Administrateur systèmes et réseaux",
          desc: "Garantit la disponibilité et la sécurité du SI.",
        },
        {
          title: "Architecte cloud",
          desc: "Dimensionne des plateformes virtualisées et élastiques.",
        },
        {
          title: "Consultant systèmes d’information",
          desc: "Accompagne la transformation numérique des organisations.",
        },
        {
          title: "Développeur full-stack",
          desc: "Réalise des applications web complètes et sécurisées.",
        },
        {
          title: "Data / Big Data engineer",
          desc: "Industrialise la collecte et le traitement des données.",
        },
      ],
    },
    faqSection: {
      eyebrow: "FAQ",
      title: "Les questions\nqui reviennent.",
      description: "Cinq réponses tirées de la brochure. Ouvrez la pochette, chaque fiche répond à une question.",
      hint: "ouvrir · cliquer une fiche · la glisser hors de la pochette",
      folderLabel: "FAQ IRISI",
      items: [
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
      ],
      folderAriaLabel: "Dossier FAQ IRISI",
    },
    admissionSection: {
      eyebrow: "Admission",
      title: "Deux portes d’entrée.",
      admissions: [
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
      ],
    },
    // Vie associative et contact.
    clubSection: {
      eyebrow: "Vie Associative",
      title: "Computer Science Club (CSC)",
      description: "Le Computer Science Club (CSC) réunit les passionnés d’informatique, de développement, de cybersécurité et d’intelligence artificielle de la filière IRISI et de la FST. Véritable laboratoire d’idées et de projets collaboratifs, le club anime la vie étudiante à travers des hackathons, des ateliers techniques, des CTF (Capture The Flag) et des conférences avec des experts de l’industrie.",
      follow: "Suivre le club :",
      stats: [
        {
          value: "11",
          label: "Chefs de pôles et responsables",
        },
        {
          value: "300+",
          label: "Membres",
        },
        {
          value: "∞",
          label: "Opportunités d'apprentissage",
        },
      ],
      pillars: [
        {
          title: "Ateliers & Formations",
          desc: "Sessions pratiques de codage, découverte de nouveaux frameworks, DevOps et sécurité offensive/défensive.",
        },
        {
          title: "Hackathons & Projets",
          desc: "Conception collaborative de solutions innovantes, participation à des compétitions nationales et internationales.",
        },
        {
          title: "Networking & Partage",
          desc: "Échanges d’expériences entre promotions, mentorat par les anciens et rencontres avec l’écosystème tech.",
        },
      ],
      cscTitle: "Computer Science Club",
      tagline: "Le pôle étudiant de l’innovation, du code et du partage à la FST de Marrakech.",
      socials: [
        {
          id: "instagram",
          name: "Instagram",
        },
        {
          id: "linkedin",
          name: "LinkedIn",
        },
        {
          id: "youtube",
          name: "YouTube",
        },
      ],
    },
    contactSection: {
      eyebrow: "Contact",
      title: "Prêt à construire\nles réseaux de demain ?",
      institution: "FST Marrakech — Département informatique, Université Cadi Ayyad.",
      brochure: "Télécharger la brochure",
      writeUs: "Écrire au département",
      addressTitle: "Coordonnées",
      address: [
        "Faculté des Sciences et Techniques",
        "Boulevard Prince Moulay Abdellah, Marrakech",
      ],
    },
    // Quiz d’orientation et profils associés.
    orientationQuiz: {
      question: {
        counter: "Question {current} / {total}",
        previous: "Précédent",
        duration: "≈ 2 min",
        storageNote: "Résultat conservé localement dans le navigateur",
      },
      result: {
        profileLabel: "Profil dominant · {name}",
        priorities: "Modules à prioriser",
        viewModules: "Voir les modules",
        restart: "Refaire le test",
      },
      quiz: [
        {
          q: "Quel problème avez-vous envie de résoudre ?",
          options: [
            {
              label: "Un réseau qui lâche à 3 h du matin",
              profile: "reseau",
            },
            {
              label: "Une plateforme à dimensionner pour la charge",
              profile: "cloud",
            },
            {
              label: "Un jeu de données illisible à faire parler",
              profile: "data",
            },
            {
              label: "Une application que personne n’arrive à utiliser",
              profile: "dev",
            },
          ],
        },
        {
          q: "Votre outil de prédilection ?",
          options: [
            {
              label: "Le terminal et l’analyse de trafic",
              profile: "reseau",
            },
            {
              label: "Les conteneurs et l’infrastructure as code",
              profile: "cloud",
            },
            {
              label: "Python et les notebooks",
              profile: "data",
            },
            {
              label: "L’éditeur de code et un framework web",
              profile: "dev",
            },
          ],
        },
        {
          q: "Dans un projet d’équipe, vous êtes…",
          options: [
            {
              label: "Celui qui monte et sécurise la maquette technique",
              profile: "reseau",
            },
            {
              label: "Celui qui automatise le déploiement",
              profile: "cloud",
            },
            {
              label: "Celui qui mesure, modélise et explique",
              profile: "data",
            },
            {
              label: "Celui qui livre l’interface et les fonctionnalités",
              profile: "dev",
            },
          ],
        },
        {
          q: "Ce qui vous motive le plus ?",
          options: [
            {
              label: "La disponibilité et la robustesse des services",
              profile: "reseau",
            },
            {
              label: "L’élasticité et le coût maîtrisé",
              profile: "cloud",
            },
            {
              label: "Prédire avant que l’événement n’arrive",
              profile: "data",
            },
            {
              label: "Livrer vite quelque chose d’utile",
              profile: "dev",
            },
          ],
        },
        {
          q: "Le module qui vous attire le plus ?",
          options: [
            {
              label: "Réseaux et protocoles",
              profile: "reseau",
            },
            {
              label: "Virtualisation et cloud computing",
              profile: "cloud",
            },
            {
              label: "Deep learning et IA générative",
              profile: "data",
            },
            {
              label: "Développement web front-end",
              profile: "dev",
            },
          ],
        },
      ],
      profiles: {
        reseau: {
          name: "Réseau",
          metier: "Ingénieur réseaux",
          desc: "Vous aimez les systèmes qui doivent tenir debout : routage, protocoles, supervision et sécurité des infrastructures.",
          modules: [
            "Réseaux et protocoles",
            "Administration systèmes et réseaux",
            "Sécurité des applications et des services",
          ],
        },
        cloud: {
          name: "Cloud",
          metier: "Architecte cloud",
          desc: "Vous pensez en plateformes : virtualisation, conteneurs, automatisation et coût maîtrisé des environnements.",
          modules: [
            "Virtualisation et cloud computing",
            "Génie logiciel et DevOps",
            "Systèmes d’exploitation",
          ],
        },
        data: {
          name: "Données",
          metier: "Data / Big Data engineer",
          desc: "Vous transformez les volumes bruts en décisions : modèles, entrepôts de données et industrialisation des traitements.",
          modules: [
            "Gouvernance des données et big data",
            "Business intelligence et data warehouse",
            "Machine learning & reinforcement learning",
          ],
        },
        dev: {
          name: "Développement",
          metier: "Développeur full-stack",
          desc: "Vous construisez le produit : du back-end au front-end, avec des méthodes agiles et du code maintenable.",
          modules: [
            "Développement web back-end",
            "Développement web front-end",
            "Génie logiciel et UML",
          ],
        },
      },
    },
  },
  en: {
    // Référencement — titre de l’onglet et meta description (voir aussi index.html via vite.config.js).
    meta: {
      title: "IRISI — Networks, Computer Science & Information Systems Engineering · FST Marrakech",
      description: "IRISI engineering cycle program: networks, information systems, cloud, data and artificial intelligence. FST Marrakech — Cadi Ayyad University.",
    },
    // Interface générale : accessibilité, chargement, langue et thème.
    skipLink: "Skip to content",
    loading: "Loading page…",
    navLabel: "Main navigation",
    folder: { ariaLabelTemplate: "{label} folder", fallbackLabel: "Folder" },
    langToggle: {
      label: "Switch to French",
      title: "Switch to French",
      text: "FR",
    },
    themeToggle: {
      label: "Dark theme",
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
    },
    // Pied de page.
    footer: {
      brand: "IRISI",
      navLabel: "Footer links",
      institution: "FST Marrakech, Cadi Ayyad University.",
      disclaimer: "Student portfolio — unofficial",
    },
    // Pages d’erreur et fiches module.
    notFoundPage: {
      eyebrow: "Page not found",
      title: "This page does not exist.",
      backHome: "← Back to home",
    },
    modulePage: {
      notFoundEyebrow: "Module not found",
      notFoundTitle: "This module does not exist.",
      backToModules: "← Back to modules",
      featuredLink: "← Featured modules",
      syllabus: "Syllabus",
      seeSemesters: "View the six semesters",
      posterGenerated: "generated poster",
      simplifiedPreview: "simplified preview",
      nextModule: "Next module",
      quiz: {
        label: "Mini quiz",
        title: "Exercise quiz",
        hint: "5 questions · the score is shown at the end",
        submit: "Submit",
        next: "Next question",
        correct: "Correct answer.",
        incorrect: "Incorrect answer.",
        score: "Final score",
        open: "Open the quiz",
        close: "Close",
        questionPrefix: "Question",
        previous: "Previous",
        resultEyebrow: "Result",
        correctAnswer: "Correct answer:",
        restart: "Retake the quiz",
      },
    },
    // Appel à l’action dessiné sur les posters canvas des modules.
    poster: {
      cta: "VIEW MODULE  →",
    },
    // Navigation et contenu de la page d’accueil.
    nav: [
      {
        id: "filiere",
        label: "Program",
      },
      {
        id: "formation",
        label: "Curriculum",
      },
      {
        id: "modules",
        label: "Modules",
      },
      {
        id: "metiers",
        label: "Careers",
      },
      {
        id: "faq",
        label: "FAQ",
      },
      {
        id: "admission",
        label: "Admission",
      },
      {
        id: "club",
        label: "CSC Club",
      },
      {
        id: "contact",
        label: "Contact",
      },
    ],
    hero: {
      eyebrow: "Engineering Cycle · FST Marrakech · Semesters 1 to 6",
      title: "Networks, Computer Science\n& Information Systems\nEngineering",
      description: "Design, deploy and secure network infrastructures, the cloud, and information systems of tomorrow.",
      cta: "Discover the Program",
      facts: [
        {
          value: "6",
          label: "semesters",
        },
        {
          value: "30+",
          label: "modules",
        },
        {
          value: "3",
          label: "internships & PFE",
        },
        {
          value: "6",
          label: "target careers",
        },
      ],
    },
    overview: {
      eyebrow: "Overview",
      title: "Shaping engineers\nwho connect systems\nto real-world uses.",
      intro: "The IRISI program trains engineers specialized in computer networks and information systems: designing and administering complex infrastructures, mastering cutting-edge technologies — networks, databases, cloud, middleware — and managing projects using agile and DevOps methodologies.",
      pillars: [
        {
          title: "Objectives",
          items: [
            "Design and administer complex infrastructures",
            "Master networks, cloud, and information systems",
            "Develop web and mobile applications",
            "Lead projects in Agile and DevOps environments",
          ],
        },
        {
          title: "Skills",
          items: [
            "Systems and networks administration",
            "Databases and cloud computing",
            "Full-stack development",
            "Application and services security",
          ],
        },
        {
          title: "Careers",
          items: [
            "Network Engineer",
            "Cloud Architect",
            "Information Systems Consultant",
            "Data / Big Data Engineer",
          ],
        },
      ],
    },
    modulesSection: {
      eyebrow: "Selection",
      title: "Featured Modules.",
      description: "The eight core modules covering the profession, from back-end to generative AI. Swipe the row, click a card to open it.",
      swipeHint: "swipe · ← → · click",
      listLabel: "Available modules",
      carouselLabel: "Image carousel",
      carouselItemLabel: "Module",
      carouselStatus: "{label}, {current} of {total}",
      openModule: "Open module",
      allModules: "Links to all eight modules",
    },
    modules: {
      "developpement-web-back-end": {
        name: "Back-end Web Development",
        semester: "Semester 2",
        description: "Build the services behind an application: routes, authentication, data access and deployment.",
        topics: [
          "REST APIs and HTTP conventions",
          "Authentication and sessions",
          "Database access",
          "Testing and deployment",
        ],
      },
      "developpement-web-front-end": {
        name: "Front-end Web Development",
        semester: "Semester 3",
        description: "Turn a mockup into an interface: components, state, accessibility and browser performance.",
        topics: [
          "Components and application state",
          "Responsive layout",
          "Accessibility and semantics",
          "Performance and tooling",
        ],
      },
      "machine-learning": {
        name: "Machine Learning & Reinforcement Learning",
        semester: "Semester 3",
        description: "Train a model from data: preparation, training, evaluation and limits.",
        topics: [
          "Supervised learning",
          "Evaluation and overfitting",
          "Reinforcement learning",
          "Putting a model into production",
        ],
      },
      "deep-learning-ia-generative": {
        name: "Deep Learning & Generative AI",
        semester: "Semester 5",
        description: "Deep networks, generative models and large language models: principles, training and uses.",
        topics: [
          "Convolutional and recurrent networks",
          "Transformers and attention",
          "Generative models",
          "Fine-tuning and evaluation",
        ],
      },
      "virtualisation-et-cloud": {
        name: "Virtualization and Cloud Computing",
        semester: "Semester 4",
        description: "Move from a physical server to an elastic platform: hypervisors, containers, orchestration and costs.",
        topics: [
          "Hypervisors and virtual machines",
          "Containers and orchestration",
          "Cloud networking and storage",
          "Costs and sizing",
        ],
      },
      "bases-de-donnees": {
        name: "Databases",
        semester: "Semester 2",
        description: "Model, query and guarantee the consistency of the data that runs applications.",
        topics: [
          "Relational model and normalization",
          "SQL and query optimization",
          "Transactions and concurrency",
          "NoSQL and storage choices",
        ],
      },
      "securite-des-applications": {
        name: "Application and Service Security",
        semester: "Semester 5",
        description: "Build security in from the design stage: threats, encryption, hardening and identity management.",
        topics: [
          "Threats and attack models",
          "Encryption and secret management",
          "Service hardening",
          "Audit and incident response",
        ],
      },
      "programmation-mobile": {
        name: "Mobile Programming",
        semester: "Semester 3",
        description: "Design a complete mobile application: navigation, local storage, networking and publishing.",
        topics: [
          "Navigation and lifecycle",
          "Local storage and synchronization",
          "API consumption",
          "Publishing and distribution",
        ],
      },
    },
    // Contenu académique : parcours, débouchés, FAQ et admission.
    formationSection: {
      eyebrow: "The Curriculum",
      title: "Six semesters, two internships,\none final year project.",
      description: "Hover or touch a semester to view its modules; internships take place between the preceding semesters.",
      brochure: "PDF Brochure",
      pillarsLabel: "Six semesters and three internships",
      stageKicker: "Internship",
      semesterShortPrefix: "S",
      semesters: [
        {
          title: "Semester 1",
          stage: null,
          modules: [
            "Mathematics for Engineers",
            "Object-Oriented Programming in Java",
            "Operating Systems",
            "Networks and Standardization",
            "Information Systems",
            "Content Management Systems (CMS)",
            "Foreign Languages (English / French)",
          ],
        },
        {
          title: "Semester 2",
          stage: {
            title: "Initiation internship",
            short: "Init",
            meta: "30 days",
          },
          modules: [
            "Software Engineering and UML",
            {
              slug: "developpement-web-back-end",
            },
            {
              slug: "bases-de-donnees",
            },
            "Networks and Protocols",
            "System and Network Administration",
            "Power Skills: Art and Culture",
            "Foreign Languages (English / French)",
          ],
        },
        {
          title: "Semester 3",
          stage: null,
          modules: [
            {
              slug: "machine-learning",
            },
            {
              slug: "developpement-web-front-end",
            },
            {
              slug: "programmation-mobile",
            },
            "Java Programming and Security",
            "Computer Vision",
            "Power Skills: Artificial Intelligence and IoT",
            "Foreign Languages (French / English)",
          ],
        },
        {
          title: "Semester 4",
          stage: {
            title: "Technician internship",
            short: "Tech",
            meta: "60 days",
          },
          modules: [
            "IT Project Management and Agile Methods",
            "Software Engineering and DevOps",
            "Business Intelligence and Data Warehousing",
            "Concurrent Programming",
            {
              slug: "virtualisation-et-cloud",
            },
            "Power Skills: Project Management and Business",
            "Foreign Languages (English / French)",
          ],
        },
        {
          title: "Semester 5",
          stage: null,
          modules: [
            "NLP and Web Analytics",
            {
              slug: "deep-learning-ia-generative",
            },
            "Data Governance and Big Data",
            {
              slug: "securite-des-applications",
            },
            "Innovation and Technological Advances in Projects",
            "Power Skills: Employment Skills",
            "Foreign Languages (English / French)",
          ],
        },
        {
          title: "Semester 6",
          stage: {
            title: "Final year project",
            short: "PFE",
          },
          modules: [
            "Final Year Project (PFE) — topic, supervision, defense.",
          ],
        },
      ],
    },
    careersSection: {
      eyebrow: "Careers",
      title: "Six careers,\none technical core.",
      careers: [
        {
          title: "Network Engineer",
          desc: "Designs, deploys and operates network infrastructures.",
        },
        {
          title: "Systems & Networks Administrator",
          desc: "Guarantees availability and security of IS.",
        },
        {
          title: "Cloud Architect",
          desc: "Sizes virtualized and elastic platforms.",
        },
        {
          title: "Information Systems Consultant",
          desc: "Supports digital transformation in organizations.",
        },
        {
          title: "Full-stack Developer",
          desc: "Builds complete and secure web applications.",
        },
        {
          title: "Data / Big Data Engineer",
          desc: "Industrializes data collection and processing.",
        },
      ],
    },
    faqSection: {
      eyebrow: "FAQ",
      title: "Frequently\nasked questions.",
      description: "Five answers from the brochure. Open the folder, each card answers a question.",
      hint: "open · click a card · drag it out of the folder",
      folderLabel: "IRISI FAQ",
      items: [
        {
          q: "What is the schedule of the program?",
          a: "Three years, six semesters, featuring technical modules, languages, and Power Skills every semester.",
        },
        {
          q: "What internships are required?",
          a: "A 30-day initiation internship at the end of S2, a 60-day technician internship at the end of S4, and the final year project at S6.",
        },
        {
          q: "Which degrees are accepted?",
          a: "Two preparatory years, a DEUG, DEUST, or Bachelor's degree in Computer Science. Second-year pathways exist.",
        },
        {
          q: "How does the selection process work?",
          a: "Based on application review, followed by a written test (programming, databases, networks, logic) and an interview.",
        },
        {
          q: "What career awaits upon graduation?",
          a: "Network engineer, cloud architect, full-stack developer, or data engineer, depending on chosen modules and internships.",
        },
      ],
      folderAriaLabel: "IRISI FAQ folder",
    },
    admissionSection: {
      eyebrow: "Admission",
      title: "Two entry points.",
      admissions: [
        {
          title: "First Year",
          body: "Open to holders of two preparatory years, a DEUG, a DEUST, or a Bachelor's degree in Computer Science.",
          detail: "Selection: application review, written test, and interview.",
        },
        {
          title: "Second Year Pathways",
          body: "Bachelor's degree in security, cybersecurity, or development; or validation of the first year of SIT engineering cycle.",
          detail: "Selection: application review, test, and interview.",
        },
      ],
    },
    // Vie associative et contact.
    clubSection: {
      eyebrow: "Student Life",
      title: "Computer Science Club (CSC)",
      description: "The Computer Science Club (CSC) brings together enthusiasts in programming, development, cybersecurity, and artificial intelligence from the IRISI program and FST. A true laboratory for ideas and collaborative projects, the club energizes student life through hackathons, technical workshops, CTFs (Capture The Flag), and conferences with industry experts.",
      follow: "Follow the club:",
      stats: [
        {
          value: "11",
          label: "Team leads and heads",
        },
        {
          value: "300+",
          label: "Members",
        },
        {
          value: "∞",
          label: "Learning opportunities",
        },
      ],
      pillars: [
        {
          title: "Workshops & Training",
          desc: "Hands-on coding sessions, discovery of new frameworks, DevOps, and offensive/defensive security.",
        },
        {
          title: "Hackathons & Projects",
          desc: "Collaborative design of innovative solutions, participation in national and international competitions.",
        },
        {
          title: "Networking & Sharing",
          desc: "Experience sharing between cohorts, mentoring by alumni, and meetings with the tech ecosystem.",
        },
      ],
      cscTitle: "Computer Science Club",
      tagline: "The student hub for innovation, code and sharing at FST Marrakech.",
      socials: [
        {
          id: "instagram",
          name: "Instagram",
        },
        {
          id: "linkedin",
          name: "LinkedIn",
        },
        {
          id: "youtube",
          name: "YouTube",
        },
      ],
    },
    contactSection: {
      eyebrow: "Contact",
      title: "Ready to build\nthe networks of tomorrow?",
      institution: "FST Marrakech — Computer Science Department, Cadi Ayyad University.",
      brochure: "Download Brochure",
      writeUs: "Email the department",
      addressTitle: "Location & Info",
      address: [
        "Faculty of Sciences and Techniques",
        "Boulevard Prince Moulay Abdellah, Marrakech",
      ],
    },
    // Quiz d’orientation et profils associés.
    orientationQuiz: {
      question: {
        counter: "Question {current} / {total}",
        previous: "Previous",
        duration: "≈ 2 min",
        storageNote: "Result stored locally in the browser",
      },
      result: {
        profileLabel: "Dominant profile · {name}",
        priorities: "Modules to prioritize",
        viewModules: "View modules",
        restart: "Retake the quiz",
      },
      quiz: [
        {
          q: "What problem do you want to solve?",
          options: [
            {
              label: "A network that goes down at 3 a.m.",
              profile: "reseau",
            },
            {
              label: "A platform to size for load",
              profile: "cloud",
            },
            {
              label: "An unreadable dataset you want to make sense of",
              profile: "data",
            },
            {
              label: "An application nobody can use",
              profile: "dev",
            },
          ],
        },
        {
          q: "Your tool of choice?",
          options: [
            {
              label: "The terminal and traffic analysis",
              profile: "reseau",
            },
            {
              label: "Containers and infrastructure as code",
              profile: "cloud",
            },
            {
              label: "Python and notebooks",
              profile: "data",
            },
            {
              label: "The code editor and a web framework",
              profile: "dev",
            },
          ],
        },
        {
          q: "In a team project, you are…",
          options: [
            {
              label: "The one who sets up and secures the technical mockup",
              profile: "reseau",
            },
            {
              label: "The one who automates deployment",
              profile: "cloud",
            },
            {
              label: "The one who measures, models and explains",
              profile: "data",
            },
            {
              label: "The one who delivers the interface and features",
              profile: "dev",
            },
          ],
        },
        {
          q: "What motivates you most?",
          options: [
            {
              label: "Service availability and robustness",
              profile: "reseau",
            },
            {
              label: "Elasticity and controlled cost",
              profile: "cloud",
            },
            {
              label: "Predicting before the event happens",
              profile: "data",
            },
            {
              label: "Shipping something useful fast",
              profile: "dev",
            },
          ],
        },
        {
          q: "The module that appeals to you most?",
          options: [
            {
              label: "Networks and protocols",
              profile: "reseau",
            },
            {
              label: "Virtualization and cloud computing",
              profile: "cloud",
            },
            {
              label: "Deep learning and generative AI",
              profile: "data",
            },
            {
              label: "Front-end web development",
              profile: "dev",
            },
          ],
        },
      ],
      profiles: {
        reseau: {
          name: "Networks",
          metier: "Network Engineer",
          desc: "You like systems that have to hold up: routing, protocols, monitoring and infrastructure security.",
          modules: [
            "Networks and Protocols",
            "System and Network Administration",
            "Application and Service Security",
          ],
        },
        cloud: {
          name: "Cloud",
          metier: "Cloud Architect",
          desc: "You think in platforms: virtualization, containers, automation and controlled environment costs.",
          modules: [
            "Virtualization and Cloud Computing",
            "Software Engineering and DevOps",
            "Operating Systems",
          ],
        },
        data: {
          name: "Data",
          metier: "Data / Big Data engineer",
          desc: "You turn raw volumes into decisions: models, data warehouses and industrialized processing.",
          modules: [
            "Data Governance and Big Data",
            "Business Intelligence and Data Warehousing",
            "Machine Learning & Reinforcement Learning",
          ],
        },
        dev: {
          name: "Development",
          metier: "Full-stack Developer",
          desc: "You build the product: from back-end to front-end, with agile methods and maintainable code.",
          modules: [
            "Back-end Web Development",
            "Front-end Web Development",
            "Software Engineering and UML",
          ],
        },
      },
    },
  },
};

// Libellés par défaut des composants réutilisables (utilisés hors des sections
// du site, par exemple dans les fixtures de test). Le contenu localisé ci-dessus
// est toujours prioritaire lorsqu'il est fourni par une section.
export const COMPONENT_DEFAULTS = {
  carousel: {
    regionLabel: "Image carousel",
    statusTemplate: "{label}, {current} of {total}",
    itemLabel: "Image",
    fallbackListLabel: "Modules disponibles",
    fallbackImageLabel: "Image {index}",
    fallbackModuleLabel: "Module {index}",
    demoItems: [
      {
        photoId: "photo-1737071371043-761e02b1ef95",
        alt: "An iridescent chrome sculpture of a head",
        title: "Iridescence",
      },
      {
        photoId: "photo-1693645325828-62cd35c8da8f",
        alt: "A person in dark clothes standing in front of a white backdrop",
        title: "White Room",
      },
      {
        photoId: "photo-1739056238917-d89cd05c48d5",
        alt: "A twisted chrome form on black",
        title: "Liquid Metal",
      },
      {
        photoId: "photo-1747191092806-c7da11881986",
        alt: "A clay bust shown in profile",
        title: "Clay Study",
      },
      {
        photoId: "photo-1605034313761-73ea4a0cfbf3",
        alt: "Black and white low top sneakers",
        title: "Low Tops",
      },
      {
        photoId: "photo-1495462911434-be47104d70fa",
        alt: "A woman in a wide black hat",
        title: "Brim",
      },
      {
        photoId: "photo-1786835568925-20cd20007ed0",
        alt: "Three swirling shapes in white, gold and silver on grey",
        title: "Three Forms",
      },
      {
        photoId: "photo-1770249196550-ff6c641165cb",
        alt: "A chrome humanoid sculpture",
        title: "Automaton",
      },
      {
        photoId: "photo-1787181875088-087d612262a7",
        alt: "A black textured sculpture with an opening at its center",
        title: "Obsidian",
      },
      {
        photoId: "photo-1770062422885-2dfcbe8fb65b",
        alt: "A woman in a white shirt crouching on a dark set",
        title: "Poise",
      },
      {
        photoId: "photo-1726910133626-9b573eca70ff",
        alt: "Black curved shapes stacked like a fan",
        title: "Fins",
      },
      {
        photoId: "photo-1604854574958-59047362c165",
        alt: "A white plaster bust on a black table",
        title: "Plaster",
      },
    ],
  },
  folder: {
    defaultItems: [
      {
        title: "Brand guidelines",
      },
      {
        title: "Launch plan",
      },
      {
        title: "Moodboard",
      },
    ],
  },
  techText: {
    guideLabels: {
      baseline: "baseline",
      xHeight: "x-height",
      capHeight: "cap height",
      ascender: "ascender",
      descender: "descender",
    },
  },
};
