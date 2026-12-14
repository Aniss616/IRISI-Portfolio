export const TRANSLATIONS = {
  fr: {
    skipLink: "Aller au contenu",
    loading: "Chargement de la page…",
    navLabel: "Navigation principale",
    themeToggle: {
      label: "Thème sombre",
      toLight: "Passer au thème clair",
      toDark: "Passer au thème sombre",
    },
    footer: {
      navLabel: "Liens de pied de page",
      disclaimer: "Portfolio étudiant — non officiel",
    },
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
    },
    nav: [
      { id: "filiere", label: "La filière" },
      { id: "formation", label: "Formation" },
      { id: "modules", label: "Modules" },
      { id: "metiers", label: "Métiers" },
      { id: "faq", label: "FAQ" },
      { id: "admission", label: "Admission" },
      { id: "club", label: "Club CSC" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      eyebrow: "Cycle ingénieur · FST Marrakech · Semestres 1 à 6",
      title: "Ingénierie en Réseaux\nInformatique & Systèmes\nd’Information",
      description: "Concevoir, déployer et sécuriser les infrastructures réseau, le cloud et les systèmes d’information de demain.",
      cta: "Découvrir la filière",
      facts: [
        { value: "6", label: "semestres" },
        { value: "30+", label: "modules" },
        { value: "3", label: "stages & PFE" },
        { value: "6", label: "métiers visés" },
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
      openModule: "Ouvrir le module",
      allModules: "Liens vers les huit modules",
    },
    formationSection: {
      eyebrow: "Le parcours",
      title: "Six semestres, deux stages,\nun projet de fin d’études.",
      description: "Survolez ou touchez un semestre pour voir ses modules ; les stages s’intercalent entre les semestres qui les précèdent.",
      brochure: "Brochure PDF",
      pillarsLabel: "Six semestres et trois stages",
    },
    careersSection: {
      eyebrow: "Débouchés",
      title: "Six métiers,\nun même socle technique.",
      careers: [
        { title: "Ingénieur réseaux", desc: "Conçoit, déploie et exploite les infrastructures." },
        { title: "Administrateur systèmes et réseaux", desc: "Garantit la disponibilité et la sécurité du SI." },
        { title: "Architecte cloud", desc: "Dimensionne des plateformes virtualisées et élastiques." },
        { title: "Consultant systèmes d’information", desc: "Accompagne la transformation numérique des organisations." },
        { title: "Développeur full-stack", desc: "Réalise des applications web complètes et sécurisées." },
        { title: "Data / Big Data engineer", desc: "Industrialise la collecte et le traitement des données." },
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
    clubSection: {
      eyebrow: "Vie Associative",
      title: "Computer Science Club (CSC)",
      description: "Le Computer Science Club (CSC) réunit les passionnés d’informatique, de développement, de cybersécurité et d’intelligence artificielle de la filière IRISI et de la FST. Véritable laboratoire d’idées et de projets collaboratifs, le club anime la vie étudiante à travers des hackathons, des ateliers techniques, des CTF (Capture The Flag) et des conférences avec des experts de l’industrie.",
      follow: "Suivre le club :",
      stats: [
        { value: "11", label: "Chefs de pôles et responsables" },
        { value: "300+", label: "Membres" },
        { value: "∞", label: "Opportunités d'apprentissage" },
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
  },
  en: {
    skipLink: "Skip to content",
    loading: "Loading page…",
    navLabel: "Main navigation",
    themeToggle: {
      label: "Dark theme",
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
    },
    footer: {
      navLabel: "Footer links",
      disclaimer: "Student portfolio — unofficial",
    },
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
    },
    nav: [
      { id: "filiere", label: "Program" },
      { id: "formation", label: "Curriculum" },
      { id: "modules", label: "Modules" },
      { id: "metiers", label: "Careers" },
      { id: "faq", label: "FAQ" },
      { id: "admission", label: "Admission" },
      { id: "club", label: "CSC Club" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      eyebrow: "Engineering Cycle · FST Marrakech · Semesters 1 to 6",
      title: "Networks, Computer Science\n& Information Systems\nEngineering",
      description: "Design, deploy and secure network infrastructures, the cloud, and information systems of tomorrow.",
      cta: "Discover the Program",
      facts: [
        { value: "6", label: "semesters" },
        { value: "30+", label: "modules" },
        { value: "3", label: "internships & PFE" },
        { value: "6", label: "target careers" },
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
      openModule: "Open module",
      allModules: "Links to all eight modules",
    },
    formationSection: {
      eyebrow: "The Curriculum",
      title: "Six semesters, two internships,\none final year project.",
      description: "Hover or touch a semester to view its modules; internships take place between the preceding semesters.",
      brochure: "PDF Brochure",
      pillarsLabel: "Six semesters and three internships",
    },
    careersSection: {
      eyebrow: "Careers",
      title: "Six careers,\none technical core.",
      careers: [
        { title: "Network Engineer", desc: "Designs, deploys and operates network infrastructures." },
        { title: "Systems & Networks Administrator", desc: "Guarantees availability and security of IS." },
        { title: "Cloud Architect", desc: "Sizes virtualized and elastic platforms." },
        { title: "Information Systems Consultant", desc: "Supports digital transformation in organizations." },
        { title: "Full-stack Developer", desc: "Builds complete and secure web applications." },
        { title: "Data / Big Data Engineer", desc: "Industrializes data collection and processing." },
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
    clubSection: {
      eyebrow: "Student Life",
      title: "Computer Science Club (CSC)",
      description: "The Computer Science Club (CSC) brings together enthusiasts in programming, development, cybersecurity, and artificial intelligence from the IRISI program and FST. A true laboratory for ideas and collaborative projects, the club energizes student life through hackathons, technical workshops, CTFs (Capture The Flag), and conferences with industry experts.",
      follow: "Follow the club:",
      stats: [
        { value: "11", label: "Team leads and heads" },
        { value: "300+", label: "Members" },
        { value: "∞", label: "Learning opportunities" },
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
  },
};
