// Each clue refers to the topic at the same index in the module's published list.
// Choices and explanations use that list so both languages stay in sync.
const CLUES = {
  'developpement-web-back-end': {
    topics: ['api', 'sessions', 'database', 'deployment'],
    clues: [
      ['Quel sujet définit les ressources et les méthodes d’un service web ?', 'Which topic defines a web service’s resources and methods?'],
      ['Quel sujet traite de la connexion et de la persistance de l’identité ?', 'Which topic covers signing in and keeping an identity across requests?'],
      ['Quel sujet permet de lire et modifier les données persistantes ?', 'Which topic covers reading and changing persistent data?'],
    ],
  },
  'developpement-web-front-end': {
    topics: ['components', 'responsive', 'accessibility', 'tooling'],
    clues: [
      ['Quel sujet organise une interface en éléments réutilisables ?', 'Which topic organizes an interface into reusable pieces?'],
      ['Quel sujet adapte l’interface aux différentes tailles d’écran ?', 'Which topic adapts an interface to different screen sizes?'],
      ['Quel sujet rend l’interface utilisable au clavier et compréhensible ?', 'Which topic makes an interface keyboard usable and understandable?'],
    ],
  },
  'machine-learning': {
    topics: ['supervised', 'evaluation', 'reinforcement', 'production'],
    clues: [
      ['Quel sujet apprend à partir d’exemples étiquetés ?', 'Which topic learns from labeled examples?'],
      ['Quel sujet vérifie la généralisation au-delà des données d’entraînement ?', 'Which topic checks generalization beyond training data?'],
      ['Quel sujet apprend par récompenses et actions ?', 'Which topic learns through rewards and actions?'],
    ],
  },
  'deep-learning-ia-generative': {
    topics: ['networks', 'attention', 'generative', 'tuning'],
    clues: [
      ['Quel sujet traite des architectures adaptées aux images et aux séquences ?', 'Which topic covers architectures suited to images and sequences?'],
      ['Quel sujet permet à un modèle de pondérer les éléments d’une séquence ?', 'Which topic lets a model weigh parts of a sequence?'],
      ['Quel sujet produit de nouveaux exemples à partir de données apprises ?', 'Which topic produces new examples from learned data?'],
    ],
  },
  'virtualisation-et-cloud': {
    topics: ['hypervisors', 'containers', 'storage', 'costs'],
    clues: [
      ['Quel sujet exécute plusieurs machines isolées sur un hôte ?', 'Which topic runs multiple isolated machines on one host?'],
      ['Quel sujet regroupe et pilote des applications empaquetées ?', 'Which topic packages and coordinates applications?'],
      ['Quel sujet relie les services et conserve leurs données dans le cloud ?', 'Which topic connects services and stores their cloud data?'],
    ],
  },
  'bases-de-donnees': {
    topics: ['relational', 'sql', 'transactions', 'nosql'],
    clues: [
      ['Quel sujet structure les tables pour réduire les redondances ?', 'Which topic structures tables to reduce duplication?'],
      ['Quel sujet améliore les lectures de données avec des requêtes ?', 'Which topic improves data retrieval through queries?'],
      ['Quel sujet protège la cohérence lors d’opérations simultanées ?', 'Which topic protects consistency during concurrent operations?'],
    ],
  },
  'securite-des-applications': {
    topics: ['threats', 'encryption', 'hardening', 'audit'],
    clues: [
      ['Quel sujet identifie les risques avant de choisir des protections ?', 'Which topic identifies risks before choosing protections?'],
      ['Quel sujet protège les données et les clés sensibles ?', 'Which topic protects data and sensitive keys?'],
      ['Quel sujet réduit la surface d’attaque des services ?', 'Which topic reduces a service’s attack surface?'],
    ],
  },
  'programmation-mobile': {
    topics: ['screens', 'offline', 'services', 'publishing'],
    clues: [
      ['Quel sujet gère les écrans et les changements d’état d’une application ?', 'Which topic manages screens and app lifecycle changes?'],
      ['Quel sujet conserve les données hors connexion puis les met à jour ?', 'Which topic keeps data offline and updates it later?'],
      ['Quel sujet récupère des données depuis un service distant ?', 'Which topic retrieves data from a remote service?'],
    ],
  },
};

export function getModuleQuestions(module, lang = 'fr') {
  const quiz = CLUES[module.slug];
  if (!quiz) return [];
  const choices = quiz.topics.map((id, i) => ({ id, label: module.topics[i] }));
  return quiz.clues.map((clue, index) => ({
    id: quiz.topics[index],
    prompt: clue[lang === 'en' ? 1 : 0],
    choices,
    answer: quiz.topics[index],
    explanation: lang === 'en'
      ? `${module.topics[index]} is the topic that addresses this concept.`
      : `« ${module.topics[index]} » est le sujet qui traite de ce concept.`,
  }));
}
