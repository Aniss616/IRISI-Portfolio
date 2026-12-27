// Quiz d’exercice (5 questions) spécifique à chaque module de la filière.
// Chaque module a son propre quiz : questions, choix et réponses différentes.
// `correct` vaut true pour l’option de réponse ; chaque question en propose exactement une.

export const MODULE_QUIZZES = [
  {
    slug: "developpement-web-back-end",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quelle méthode HTTP récupère la liste des ressources exposées par une API ?",
          options: [
            { id: "a", label: "GET", correct: true },
            { id: "b", label: "POST", correct: false },
            { id: "c", label: "PUT", correct: false },
            { id: "d", label: "DELETE", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Pourquoi le JWT est-il souvent qualifié de « sans état » ?",
          options: [
            { id: "a", label: "Parce que le serveur ne conserve pas l'état de session entre les requêtes", correct: true },
            { id: "b", label: "Parce que le token est stocké dans le navigateur", correct: false },
            { id: "c", label: "Parce que la base de données n'est pas utilisée", correct: false },
            { id: "d", label: "Parce que le client n'envoie plus d'identifiants", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Quel en-tête HTTP transporte souvent le token d'authentification dans une API ?",
          options: [
            { id: "a", label: "Authorization", correct: true },
            { id: "b", label: "Cookie", correct: false },
            { id: "c", label: "X-Request-Id", correct: false },
            { id: "d", label: "Content-Type", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Quelle étape est indispensable lors de la mise en ligne d'une API ?",
          options: [
            { id: "a", label: "Définir les migrations et valider les tests", correct: true },
            { id: "b", label: "Supprimer les routes de test", correct: false },
            { id: "c", label: "Désactiver l'authentification", correct: false },
            { id: "d", label: "Retirer les validations", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Quel est le rôle des bases de données dans cette architecture ?",
          options: [
            { id: "a", label: "Faire tourner les données et les services applicatifs", correct: true },
            { id: "b", label: "Remplacer le serveur", correct: false },
            { id: "c", label: "Stocker les polices", correct: false },
            { id: "d", label: "Gérer le cache du navigateur", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "Which HTTP method retrieves the list of resources exposed by an API?",
          options: [
            { id: "a", label: "GET", correct: true },
            { id: "b", label: "POST", correct: false },
            { id: "c", label: "PUT", correct: false },
            { id: "d", label: "DELETE", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Why is a JWT often described as stateless?",
          options: [
            { id: "a", label: "Because the server does not keep session state between requests", correct: true },
            { id: "b", label: "Because the token is stored in the browser", correct: false },
            { id: "c", label: "Because the database is not used", correct: false },
            { id: "d", label: "Because the client no longer sends credentials", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Which HTTP header often carries the authentication token in an API?",
          options: [
            { id: "a", label: "Authorization", correct: true },
            { id: "b", label: "Cookie", correct: false },
            { id: "c", label: "X-Request-Id", correct: false },
            { id: "d", label: "Content-Type", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Which step is required when deploying an API?",
          options: [
            { id: "a", label: "Define the migrations and validate the tests", correct: true },
            { id: "b", label: "Remove the test routes", correct: false },
            { id: "c", label: "Disable authentication", correct: false },
            { id: "d", label: "Drop the validations", correct: false },
          ],
        },
        {
          id: "q5",
          q: "What is the role of the databases in this architecture?",
          options: [
            { id: "a", label: "Run the data and the application services", correct: true },
            { id: "b", label: "Replace the server", correct: false },
            { id: "c", label: "Store fonts", correct: false },
            { id: "d", label: "Manage the browser cache", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "developpement-web-front-end",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quelle propriété CSS contrôle la largeur d'un élément ?",
          options: [
            { id: "a", label: "width", correct: true },
            { id: "b", label: "height", correct: false },
            { id: "c", label: "flex", correct: false },
            { id: "d", label: "margin", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Quelle technique améliore l'accessibilité d'une interface ?",
          options: [
            { id: "a", label: "Des sémantiques HTML et des labels associés", correct: true },
            { id: "b", label: "Des animations de transition", correct: false },
            { id: "c", label: "Des tailles de police variées", correct: false },
            { id: "d", label: "Des couleurs contrastées uniquement", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Comment gérer l'état d'un composant React ?",
          options: [
            { id: "a", label: "Avec des props et un état local", correct: true },
            { id: "b", label: "Avec le CSS uniquement", correct: false },
            { id: "c", label: "Avec le DOM natif", correct: false },
            { id: "d", label: "Avec des requêtes HTTP", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Que signifie « responsive » pour une mise en page ?",
          options: [
            { id: "a", label: "Adapter l'interface aux différentes tailles d'écran", correct: true },
            { id: "b", label: "Ralentir le site", correct: false },
            { id: "c", label: "Supprimer les éléments", correct: false },
            { id: "d", label: "Utiliser des images fixes", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Quelle technique limite les problèmes de performance d'une interface ?",
          options: [
            { id: "a", label: "Réduire le JavaScript inutile et le reflow", correct: true },
            { id: "b", label: "Ajouter des effets visuels", correct: false },
            { id: "c", label: "Augmenter le nombre d'images", correct: false },
            { id: "d", label: "Désactiver le CSS", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "Which CSS property controls the width of an element?",
          options: [
            { id: "a", label: "width", correct: true },
            { id: "b", label: "height", correct: false },
            { id: "c", label: "flex", correct: false },
            { id: "d", label: "margin", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Which technique improves the accessibility of an interface?",
          options: [
            { id: "a", label: "HTML semantics and associated labels", correct: true },
            { id: "b", label: "Transition animations", correct: false },
            { id: "c", label: "Varying font sizes", correct: false },
            { id: "d", label: "Color contrast only", correct: false },
          ],
        },
        {
          id: "q3",
          q: "How do you manage the state of a React component?",
          options: [
            { id: "a", label: "With props and local state", correct: true },
            { id: "b", label: "With CSS only", correct: false },
            { id: "c", label: "With the native DOM", correct: false },
            { id: "d", label: "With HTTP requests", correct: false },
          ],
        },
        {
          id: "q4",
          q: "What does “responsive” mean for a layout?",
          options: [
            { id: "a", label: "Adapting the interface to different screen sizes", correct: true },
            { id: "b", label: "Slowing the site down", correct: false },
            { id: "c", label: "Removing elements", correct: false },
            { id: "d", label: "Using fixed images", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Which technique limits performance problems in an interface?",
          options: [
            { id: "a", label: "Removing unnecessary JavaScript and reflows", correct: true },
            { id: "b", label: "Adding visual effects", correct: false },
            { id: "c", label: "Increasing the number of images", correct: false },
            { id: "d", label: "Disabling CSS", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "machine-learning",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quel type d'apprentissage utilise des données étiquetées ?",
          options: [
            { id: "a", label: "L'apprentissage supervisé", correct: true },
            { id: "b", label: "L'apprentissage non supervisé", correct: false },
            { id: "c", label: "L'apprentissage par renforcement", correct: false },
            { id: "d", label: "L'apprentissage par transfert", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Qu'est-ce que le sur-apprentissage ?",
          options: [
            { id: "a", label: "Un modèle qui apprend les motifs du jeu d'entraînement mais pas de nouvelles données", correct: true },
            { id: "b", label: "Un modèle qui tourne en boucle", correct: false },
            { id: "c", label: "Un modèle sans données", correct: false },
            { id: "d", label: "Un modèle très rapide", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Quel est le but de l'évaluation d'un modèle ?",
          options: [
            { id: "a", label: "Mesurer sa performance sur des données vues et non vues", correct: true },
            { id: "b", label: "Générer des images", correct: false },
            { id: "c", label: "Remplacer les données", correct: false },
            { id: "d", label: "Entraîner un autre modèle", correct: false },
          ],
        },
        {
          id: "q4",
          q: "L'apprentissage par renforcement consiste à…",
          options: [
            { id: "a", label: "Agir dans un environnement pour maximiser une récompense cumulée", correct: true },
            { id: "b", label: "Classifier des images", correct: false },
            { id: "c", label: "Regrouper des données", correct: false },
            { id: "d", label: "Prédire des tendances", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Qu'est-ce que le fine-tuning ?",
          options: [
            { id: "a", label: "Adapter un modèle pré-entraîné à une tâche spécifique", correct: true },
            { id: "b", label: "Entraîner un modèle de zéro", correct: false },
            { id: "c", label: "Transformer des données", correct: false },
            { id: "d", label: "Désactiver un modèle", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "Which type of learning uses labeled data?",
          options: [
            { id: "a", label: "Supervised learning", correct: true },
            { id: "b", label: "Unsupervised learning", correct: false },
            { id: "c", label: "Reinforcement learning", correct: false },
            { id: "d", label: "Transfer learning", correct: false },
          ],
        },
        {
          id: "q2",
          q: "What is overfitting?",
          options: [
            { id: "a", label: "A model that learns the training patterns but not new data", correct: true },
            { id: "b", label: "A model that loops forever", correct: false },
            { id: "c", label: "A model without data", correct: false },
            { id: "d", label: "A very fast model", correct: false },
          ],
        },
        {
          id: "q3",
          q: "What is the goal of evaluating a model?",
          options: [
            { id: "a", label: "Measure its performance on seen and unseen data", correct: true },
            { id: "b", label: "Generate images", correct: false },
            { id: "c", label: "Replace the data", correct: false },
            { id: "d", label: "Train another model", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Reinforcement learning consists of…",
          options: [
            { id: "a", label: "Acting in an environment to maximize cumulative reward", correct: true },
            { id: "b", label: "Classify images", correct: false },
            { id: "c", label: "Group data", correct: false },
            { id: "d", label: "Predict trends", correct: false },
          ],
        },
        {
          id: "q5",
          q: "What is fine-tuning?",
          options: [
            { id: "a", label: "Adapting a pre-trained model to a specific task", correct: true },
            { id: "b", label: "Training a model from scratch", correct: false },
            { id: "c", label: "Transforming data", correct: false },
            { id: "d", label: "Disabling a model", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "deep-learning-ia-generative",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quelle architecture est souvent utilisée pour modéliser le texte avec attention ?",
          options: [
            { id: "a", label: "Transformer", correct: true },
            { id: "b", label: "Forêt aléatoire", correct: false },
            { id: "c", label: "Machine à vecteurs", correct: false },
            { id: "d", label: "Régression linéaire", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Quel type de réseau apprend des représentations à partir d'images ?",
          options: [
            { id: "a", label: "Convolutionnel ou récurrent", correct: true },
            { id: "b", label: "Décisionnel", correct: false },
            { id: "c", label: "Arborescent", correct: false },
            { id: "d", label: "Quadratique", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Qu'est-ce que le prompting (lancement de modèle) ?",
          options: [
            { id: "a", label: "Indiquer la tâche et le contexte à un modèle", correct: true },
            { id: "b", label: "Exporter les poids du modèle", correct: false },
            { id: "c", label: "Nettoyer les données", correct: false },
            { id: "d", label: "Désactiver un modèle", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Quel est un défi du fine-tuning d'un grand modèle ?",
          options: [
            { id: "a", label: "Éviter le sur-apprentissage tout en gardant la performance", correct: true },
            { id: "b", label: "Supprimer toutes les couches", correct: false },
            { id: "c", label: "Réduire le modèle à zéro", correct: false },
            { id: "d", label: "Retirer l'attention", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Quelle est une limite des grands modèles de langage ?",
          options: [
            { id: "a", label: "Coût et latence élevés", correct: true },
            { id: "b", label: "Le manque de texte", correct: false },
            { id: "c", label: "La basse qualité", correct: false },
            { id: "d", label: "L'absence de génération", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "Which architecture is often used to model text with attention?",
          options: [
            { id: "a", label: "Transformer", correct: true },
            { id: "b", label: "Random forest", correct: false },
            { id: "c", label: "Vector machine", correct: false },
            { id: "d", label: "Linear regression", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Which kind of network learns representations from images?",
          options: [
            { id: "a", label: "Convolutional or recurrent", correct: true },
            { id: "b", label: "Decision", correct: false },
            { id: "c", label: "Arborescent", correct: false },
            { id: "d", label: "Quadratic", correct: false },
          ],
        },
        {
          id: "q3",
          q: "What is prompting (model launch)?",
          options: [
            { id: "a", label: "Indicating the task and the context to a model", correct: true },
            { id: "b", label: "Exporting the model weights", correct: false },
            { id: "c", label: "Cleaning the data", correct: false },
            { id: "d", label: "Disabling a model", correct: false },
          ],
        },
        {
          id: "q4",
          q: "What is a challenge of fine-tuning a large model?",
          options: [
            { id: "a", label: "Avoiding overfitting while keeping performance", correct: true },
            { id: "b", label: "Removing all layers", correct: false },
            { id: "c", label: "Reducing the model to zero", correct: false },
            { id: "d", label: "Removing attention", correct: false },
          ],
        },
        {
          id: "q5",
          q: "What is a limitation of large language models?",
          options: [
            { id: "a", label: "High cost and latency", correct: true },
            { id: "b", label: "The lack of text", correct: false },
            { id: "c", label: "Low quality", correct: false },
            { id: "d", label: "The absence of generation", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "virtualisation-et-cloud",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quelle technologie permet de créer plusieurs machines virtuelles sur un seul hôte ?",
          options: [
            { id: "a", label: "Un hyperviseur", correct: true },
            { id: "b", label: "Un navigateur", correct: false },
            { id: "c", label: "Un serveur de fichiers", correct: false },
            { id: "d", label: "Un pare-feu", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Quel est le principal avantage des conteneurs ?",
          options: [
            { id: "a", label: "Des environnements légers et portables", correct: true },
            { id: "b", label: "Des machines virtuelles", correct: false },
            { id: "c", label: "Des bases de données", correct: false },
            { id: "d", label: "Des réseaux complets", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Quand choisit-on le cloud plutôt qu'un serveur physique ?",
          options: [
            { id: "a", label: "Quand la charge varie fortement", correct: true },
            { id: "b", label: "Quand le budget est nul", correct: false },
            { id: "c", label: "Quand le stockage est fixe", correct: false },
            { id: "d", label: "Quand une seule machine suffit", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Que signifie « cloud élastique » ?",
          options: [
            { id: "a", label: "La capacité peut s'ajuster à la charge", correct: true },
            { id: "b", label: "Le cloud est fixe", correct: false },
            { id: "c", label: "Les coûts sont fixes", correct: false },
            { id: "d", label: "La virtualisation est impossible", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Quel est un risque du cloud ?",
          options: [
            { id: "a", label: "La dépendance vis-à-vis d'un fournisseur", correct: true },
            { id: "b", label: "La gratuité totale", correct: false },
            { id: "c", label: "La perte de données", correct: false },
            { id: "d", label: "L'absence de réseau", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "Which technology allows creating several virtual machines on one host?",
          options: [
            { id: "a", label: "A hypervisor", correct: true },
            { id: "b", label: "A browser", correct: false },
            { id: "c", label: "A file server", correct: false },
            { id: "d", label: "A firewall", correct: false },
          ],
        },
        {
          id: "q2",
          q: "What is the main benefit of containers?",
          options: [
            { id: "a", label: "Lightweight and portable environments", correct: true },
            { id: "b", label: "Virtual machines", correct: false },
            { id: "c", label: "Databases", correct: false },
            { id: "d", label: "Full networks", correct: false },
          ],
        },
        {
          id: "q3",
          q: "When do we choose cloud rather than a physical server?",
          options: [
            { id: "a", label: "When the load varies a lot", correct: true },
            { id: "b", label: "When the budget is zero", correct: false },
            { id: "c", label: "When storage is fixed", correct: false },
            { id: "d", label: "When one machine is enough", correct: false },
          ],
        },
        {
          id: "q4",
          q: "What does “elastic cloud” mean?",
          options: [
            { id: "a", label: "Capacity can adjust to the load", correct: true },
            { id: "b", label: "The cloud is fixed", correct: false },
            { id: "c", label: "Costs are fixed", correct: false },
            { id: "d", label: "Virtualization is impossible", correct: false },
          ],
        },
        {
          id: "q5",
          q: "What is a risk of cloud?",
          options: [
            { id: "a", label: "Dependency on a provider", correct: true },
            { id: "b", label: "Total free", correct: false },
            { id: "c", label: "Data loss", correct: false },
            { id: "d", label: "No network", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "bases-de-donnees",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quel est le but de la normalisation ?",
          options: [
            { id: "a", label: "Éliminer les redondances et garantir la cohérence", correct: true },
            { id: "b", label: "Accélérer les requêtes", correct: false },
            { id: "c", label: "Augmenter le nombre de tables", correct: false },
            { id: "d", label: "Interdire les jointures", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Comment sélectionner une colonne avec SQL ?",
          options: [
            { id: "a", label: "SELECT colonne FROM table", correct: true },
            { id: "b", label: "FETCH colonne", correct: false },
            { id: "c", label: "GET colonne", correct: false },
            { id: "d", label: "READ colonne", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Le partitionnement améliore…",
          options: [
            { id: "a", label: "La gestion des grands volumes de données", correct: true },
            { id: "b", label: "La sécurité", correct: false },
            { id: "c", label: "La simplicité", correct: false },
            { id: "d", label: "Le stockage objet", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Quel type de base de données est souvent choisi pour des données non structurées ?",
          options: [
            { id: "a", label: "Une base NoSQL", correct: true },
            { id: "b", label: "Une base relationnelle", correct: false },
            { id: "c", label: "Une base de fichiers", correct: false },
            { id: "d", label: "Une base de code", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Quel est un rôle des transactions ?",
          options: [
            { id: "a", label: "Garantir l'intégrité des données en cas d'erreur", correct: true },
            { id: "b", label: "Accélérer les lectures", correct: false },
            { id: "c", label: "Supprimer les doublons", correct: false },
            { id: "d", label: "Créer des index", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "What is the goal of normalization?",
          options: [
            { id: "a", label: "Eliminate redundancies and guarantee consistency", correct: true },
            { id: "b", label: "Speed up queries", correct: false },
            { id: "c", label: "Increase the number of tables", correct: false },
            { id: "d", label: "Forbid joins", correct: false },
          ],
        },
        {
          id: "q2",
          q: "How do you select a column with SQL?",
          options: [
            { id: "a", label: "SELECT column FROM table", correct: true },
            { id: "b", label: "FETCH column", correct: false },
            { id: "c", label: "GET column", correct: false },
            { id: "d", label: "READ column", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Partitioning improves…",
          options: [
            { id: "a", label: "The management of large data volumes", correct: true },
            { id: "b", label: "Security", correct: false },
            { id: "c", label: "Simplicity", correct: false },
            { id: "d", label: "Object storage", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Which kind of database is often chosen for non-structured data?",
          options: [
            { id: "a", label: "A NoSQL database", correct: true },
            { id: "b", label: "A relational database", correct: false },
            { id: "c", label: "A file database", correct: false },
            { id: "d", label: "A code database", correct: false },
          ],
        },
        {
          id: "q5",
          q: "What is a role of transactions?",
          options: [
            { id: "a", label: "Guarantee data integrity in case of an error", correct: true },
            { id: "b", label: "Speed up reads", correct: false },
            { id: "c", label: "Remove duplicates", correct: false },
            { id: "d", label: "Create indexes", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "securite-des-applications",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quel est un principe fondamental de la sécurité des applications ?",
          options: [
            { id: "a", label: "Le principe du moindre privilège", correct: true },
            { id: "b", label: "Le principe du plus accès", correct: false },
            { id: "c", label: "Le principe du mot de passe maître", correct: false },
            { id: "d", label: "Le principe de la panne", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Que signifie « durcissement » d'un service ?",
          options: [
            { id: "a", label: "Renforcer sa configuration et son code", correct: true },
            { id: "b", label: "Le supprimer", correct: false },
            { id: "c", label: "Le déployer sans sécurité", correct: false },
            { id: "d", label: "Le remplacer par un autre service", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Quel est un risque lié aux mots de passe faibles ?",
          options: [
            { id: "a", label: "Un accès non autorisé", correct: true },
            { id: "b", label: "Un meilleur chiffrement", correct: false },
            { id: "c", label: "Une sauvegarde automatique", correct: false },
            { id: "d", label: "Une migration rapide", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Un audit de sécurité vise à…",
          options: [
            { id: "a", label: "Détecter et corriger les failles", correct: true },
            { id: "b", label: "Augmenter les données", correct: false },
            { id: "c", label: "Remplacer les utilisateurs", correct: false },
            { id: "d", label: "Accélérer les requêtes", correct: false },
          ],
        },
        {
          id: "q5",
          q: "La gestion des identités consiste à…",
          options: [
            { id: "a", label: "Contrôler qui peut accéder à quoi", correct: true },
            { id: "b", label: "Supprimer tous les comptes", correct: false },
            { id: "c", label: "Ignorer les permissions", correct: false },
            { id: "d", label: "Utiliser un seul mot de passe", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "What is a fundamental principle of application security?",
          options: [
            { id: "a", label: "The principle of least privilege", correct: true },
            { id: "b", label: "The principle of most access", correct: false },
            { id: "c", label: "The master password principle", correct: false },
            { id: "d", label: "The outage principle", correct: false },
          ],
        },
        {
          id: "q2",
          q: "What does “hardening” a service mean?",
          options: [
            { id: "a", label: "Strengthening its configuration and code", correct: true },
            { id: "b", label: "Removing it", correct: false },
            { id: "c", label: "Deploying without security", correct: false },
            { id: "d", label: "Replacing it with another service", correct: false },
          ],
        },
        {
          id: "q3",
          q: "What is a risk of weak passwords?",
          options: [
            { id: "a", label: "Unauthorized access", correct: true },
            { id: "b", label: "Better encryption", correct: false },
            { id: "c", label: "Automatic backups", correct: false },
            { id: "d", label: "Faster migration", correct: false },
          ],
        },
        {
          id: "q4",
          q: "A security audit aims to…",
          options: [
            { id: "a", label: "Detect and fix flaws", correct: true },
            { id: "b", label: "Add data", correct: false },
            { id: "c", label: "Replace users", correct: false },
            { id: "d", label: "Speed up queries", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Identity management consists of…",
          options: [
            { id: "a", label: "Controlling who can access what", correct: true },
            { id: "b", label: "Delete all accounts", correct: false },
            { id: "c", label: "Ignore permissions", correct: false },
            { id: "d", label: "Use one password", correct: false },
          ],
        },
      ],
    },
  },
  {
    slug: "programmation-mobile",
    fr: {
      questions: [
        {
          id: "q1",
          q: "Quel est un état du cycle de vie d'une application mobile ?",
          options: [
            { id: "a", label: "L'exécution sur un appareil", correct: true },
            { id: "b", label: "La création de documents", correct: false },
            { id: "c", label: "La publication web", correct: false },
            { id: "d", label: "La sauvegarde disque", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Où stocker des données hors ligne sur un mobile ?",
          options: [
            { id: "a", label: "Dans le stockage local de l'appareil", correct: true },
            { id: "b", label: "Dans le cloud", correct: false },
            { id: "c", label: "Dans le cache du navigateur", correct: false },
            { id: "d", label: "Dans la base de données", correct: false },
          ],
        },
        {
          id: "q3",
          q: "Comment une application mobile est-elle généralement publiée ?",
          options: [
            { id: "a", label: "Via les stores (App Store, Play Store)", correct: true },
            { id: "b", label: "Via un fichier HTML", correct: false },
            { id: "c", label: "Via le courrier", correct: false },
            { id: "d", label: "Via un QR code", correct: false },
          ],
        },
        {
          id: "q4",
          q: "La navigation dans une application mobile utilise…",
          options: [
            { id: "a", label: "Des écrans et des transitions", correct: true },
            { id: "b", label: "Des fichiers texte", correct: false },
            { id: "c", label: "Des images fixes", correct: false },
            { id: "d", label: "Des requêtes SQL", correct: false },
          ],
        },
        {
          id: "q5",
          q: "La consommation d'API dans une application mobile nécessite…",
          options: [
            { id: "a", label: "Un réseau disponible", correct: true },
            { id: "b", label: "Aucun réseau", correct: false },
            { id: "c", label: "Une base locale", correct: false },
            { id: "d", label: "Des polices locales", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          id: "q1",
          q: "Which is a stage of the life cycle of a mobile application?",
          options: [
            { id: "a", label: "Running on a device", correct: true },
            { id: "b", label: "Creating documents", correct: false },
            { id: "c", label: "Web publishing", correct: false },
            { id: "d", label: "Disk backup", correct: false },
          ],
        },
        {
          id: "q2",
          q: "Where to store data offline on a mobile?",
          options: [
            { id: "a", label: "In the device's local storage", correct: true },
            { id: "b", label: "In the cloud", correct: false },
            { id: "c", label: "In the browser cache", correct: false },
            { id: "d", label: "In the database", correct: false },
          ],
        },
        {
          id: "q3",
          q: "How is a mobile application usually published?",
          options: [
            { id: "a", label: "Via the stores (App Store, Play Store)", correct: true },
            { id: "b", label: "Via an HTML file", correct: false },
            { id: "c", label: "Via mail", correct: false },
            { id: "d", label: "Via a QR code", correct: false },
          ],
        },
        {
          id: "q4",
          q: "Navigation in a mobile application uses…",
          options: [
            { id: "a", label: "Screens and transitions", correct: true },
            { id: "b", label: "Text files", correct: false },
            { id: "c", label: "Fixed images", correct: false },
            { id: "d", label: "SQL queries", correct: false },
          ],
        },
        {
          id: "q5",
          q: "Consuming an API in a mobile application requires…",
          options: [
            { id: "a", label: "A network connection", correct: true },
            { id: "b", label: "No network", correct: false },
            { id: "c", label: "A local database", correct: false },
            { id: "d", label: "Local fonts", correct: false },
          ],
        },
      ],
    },
  },
];

export const getModuleQuiz = (slug, lang = "fr") => {
  const entry = MODULE_QUIZZES.find(item => item.slug === slug);
  if (!entry || !entry[lang]) return null;
  const shuffledQuestions = entry[lang].questions.map(q => {
    const optionsCopy = [...q.options];
    for (let i = optionsCopy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsCopy[i], optionsCopy[j]] = [optionsCopy[j], optionsCopy[i]];
    }
    return { ...q, options: optionsCopy };
  });
  return { slug: entry.slug, questions: shuffledQuestions };
};
