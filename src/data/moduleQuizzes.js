<<<<<<< HEAD
// Quiz d’exercice (5 questions) spécifique à chaque module de la filière.
// Chaque module a son propre quiz : questions, choix et réponses différentes.
// `correct` vaut true pour l’option de réponse ; chaque question en propose exactement une.

export const MODULE_QUIZZES = [
  {
    slug: "developpement-web-back-end",
    fr: {
      questions: [
        {
          q: "Quelle méthode HTTP récupère la liste des ressources exposées par une API ?",
          options: [
            { label: "GET", correct: true },
            { label: "POST", correct: false },
            { label: "PUT", correct: false },
            { label: "DELETE", correct: false },
          ],
        },
        {
          q: "Pourquoi le JWT est-il souvent qualifié de « sans état » ?",
          options: [
            { label: "Parce que le serveur ne conserve pas l'état de session entre les requêtes", correct: true },
            { label: "Parce que le token est stocké dans le navigateur", correct: false },
            { label: "Parce que la base de données n'est pas utilisée", correct: false },
            { label: "Parce que le client n'envoie plus d'identifiants", correct: false },
          ],
        },
        {
          q: "Quel en-tête HTTP transporte souvent le token d'authentification dans une API ?",
          options: [
            { label: "Authorization", correct: true },
            { label: "Cookie", correct: false },
            { label: "X-Request-Id", correct: false },
            { label: "Content-Type", correct: false },
          ],
        },
        {
          q: "Quelle étape est indispensable lors de la mise en ligne d'une API ?",
          options: [
            { label: "Définir les migrations et valider les tests", correct: true },
            { label: "Supprimer les routes de test", correct: false },
            { label: "Désactiver l'authentification", correct: false },
            { label: "Retirer les validations", correct: false },
          ],
        },
        {
          q: "Quel est le rôle des bases de données dans cette architecture ?",
          options: [
            { label: "Faire tourner les données et les services applicatifs", correct: true },
            { label: "Remplacer le serveur", correct: false },
            { label: "Stocker les polices", correct: false },
            { label: "Gérer le cache du navigateur", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "Which HTTP method retrieves the list of resources exposed by an API?",
          options: [
            { label: "GET", correct: true },
            { label: "POST", correct: false },
            { label: "PUT", correct: false },
            { label: "DELETE", correct: false },
          ],
        },
        {
          q: "Why is a JWT often described as stateless?",
          options: [
            { label: "Because the server does not keep session state between requests", correct: true },
            { label: "Because the token is stored in the browser", correct: false },
            { label: "Because the database is not used", correct: false },
            { label: "Because the client no longer sends credentials", correct: false },
          ],
        },
        {
          q: "Which HTTP header often carries the authentication token in an API?",
          options: [
            { label: "Authorization", correct: true },
            { label: "Cookie", correct: false },
            { label: "X-Request-Id", correct: false },
            { label: "Content-Type", correct: false },
          ],
        },
        {
          q: "Which step is required when deploying an API?",
          options: [
            { label: "Define the migrations and validate the tests", correct: true },
            { label: "Remove the test routes", correct: false },
            { label: "Disable authentication", correct: false },
            { label: "Drop the validations", correct: false },
          ],
        },
        {
          q: "What is the role of the databases in this architecture?",
          options: [
            { label: "Run the data and the application services", correct: true },
            { label: "Replace the server", correct: false },
            { label: "Store fonts", correct: false },
            { label: "Manage the browser cache", correct: false },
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
          q: "Quelle propriété CSS contrôle la largeur d'un élément ?",
          options: [
            { label: "width", correct: true },
            { label: "height", correct: false },
            { label: "flex", correct: false },
            { label: "margin", correct: false },
          ],
        },
        {
          q: "Quelle technique améliore l'accessibilité d'une interface ?",
          options: [
            { label: "Des sémantiques HTML et des labels associés", correct: true },
            { label: "Des animations de transition", correct: false },
            { label: "Des tailles de police variées", correct: false },
            { label: "Des couleurs contrastées uniquement", correct: false },
          ],
        },
        {
          q: "Comment gérer l'état d'un composant React ?",
          options: [
            { label: "Avec des props et un état local", correct: true },
            { label: "Avec le CSS uniquement", correct: false },
            { label: "Avec le DOM natif", correct: false },
            { label: "Avec des requêtes HTTP", correct: false },
          ],
        },
        {
          q: "Que signifie « responsive » pour une mise en page ?",
          options: [
            { label: "Adapter l'interface aux différentes tailles d'écran", correct: true },
            { label: "Ralentir le site", correct: false },
            { label: "Supprimer les éléments", correct: false },
            { label: "Utiliser des images fixes", correct: false },
          ],
        },
        {
          q: "Quelle technique limite les problèmes de performance d'une interface ?",
          options: [
            { label: "Réduire le JavaScript inutile et le reflow", correct: true },
            { label: "Ajouter des effets visuels", correct: false },
            { label: "Augmenter le nombre d'images", correct: false },
            { label: "Désactiver le CSS", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "Which CSS property controls the width of an element?",
          options: [
            { label: "width", correct: true },
            { label: "height", correct: false },
            { label: "flex", correct: false },
            { label: "margin", correct: false },
          ],
        },
        {
          q: "Which technique improves the accessibility of an interface?",
          options: [
            { label: "HTML semantics and associated labels", correct: true },
            { label: "Transition animations", correct: false },
            { label: "Varying font sizes", correct: false },
            { label: "Color contrast only", correct: false },
          ],
        },
        {
          q: "How do you manage the state of a React component?",
          options: [
            { label: "With props and local state", correct: true },
            { label: "With CSS only", correct: false },
            { label: "With the native DOM", correct: false },
            { label: "With HTTP requests", correct: false },
          ],
        },
        {
          q: "What does “responsive” mean for a layout?",
          options: [
            { label: "Adapting the interface to different screen sizes", correct: true },
            { label: "Slowing the site down", correct: false },
            { label: "Removing elements", correct: false },
            { label: "Using fixed images", correct: false },
          ],
        },
        {
          q: "Which technique limits performance problems in an interface?",
          options: [
            { label: "Removing unnecessary JavaScript and reflows", correct: true },
            { label: "Adding visual effects", correct: false },
            { label: "Increasing the number of images", correct: false },
            { label: "Disabling CSS", correct: false },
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
          q: "Quel type d'apprentissage utilise des données étiquetées ?",
          options: [
            { label: "L'apprentissage supervisé", correct: true },
            { label: "L'apprentissage non supervisé", correct: false },
            { label: "L'apprentissage par renforcement", correct: false },
            { label: "L'apprentissage par transfert", correct: false },
          ],
        },
        {
          q: "Qu'est-ce que le sur-apprentissage ?",
          options: [
            { label: "Un modèle qui apprend les motifs du jeu d'entraînement mais pas de nouvelles données", correct: true },
            { label: "Un modèle qui tourne en boucle", correct: false },
            { label: "Un modèle sans données", correct: false },
            { label: "Un modèle très rapide", correct: false },
          ],
        },
        {
          q: "Quel est le but de l'évaluation d'un modèle ?",
          options: [
            { label: "Mesurer sa performance sur des données vues et non vues", correct: true },
            { label: "Générer des images", correct: false },
            { label: "Remplacer les données", correct: false },
            { label: "Entraîner un autre modèle", correct: false },
          ],
        },
        {
          q: "L'apprentissage par renforcement consiste à…",
          options: [
            { label: "Agir dans un environnement pour maximiser une récompense cumulée", correct: true },
            { label: "Classifier des images", correct: false },
            { label: "Regrouper des données", correct: false },
            { label: "Prédire des tendances", correct: false },
          ],
        },
        {
          q: "Qu'est-ce que le fine-tuning ?",
          options: [
            { label: "Adapter un modèle pré-entraîné à une tâche spécifique", correct: true },
            { label: "Entraîner un modèle de zéro", correct: false },
            { label: "Transformer des données", correct: false },
            { label: "Désactiver un modèle", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "Which type of learning uses labeled data?",
          options: [
            { label: "Supervised learning", correct: true },
            { label: "Unsupervised learning", correct: false },
            { label: "Reinforcement learning", correct: false },
            { label: "Transfer learning", correct: false },
          ],
        },
        {
          q: "What is overfitting?",
          options: [
            { label: "A model that learns the training patterns but not new data", correct: true },
            { label: "A model that loops forever", correct: false },
            { label: "A model without data", correct: false },
            { label: "A very fast model", correct: false },
          ],
        },
        {
          q: "What is the goal of evaluating a model?",
          options: [
            { label: "Measure its performance on seen and unseen data", correct: true },
            { label: "Generate images", correct: false },
            { label: "Replace the data", correct: false },
            { label: "Train another model", correct: false },
          ],
        },
        {
          q: "Reinforcement learning consists of…",
          options: [
            { label: "Acting in an environment to maximize cumulative reward", correct: true },
            { label: "Classify images", correct: false },
            { label: "Group data", correct: false },
            { label: "Predict trends", correct: false },
          ],
        },
        {
          q: "What is fine-tuning?",
          options: [
            { label: "Adapting a pre-trained model to a specific task", correct: true },
            { label: "Training a model from scratch", correct: false },
            { label: "Transforming data", correct: false },
            { label: "Disabling a model", correct: false },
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
          q: "Quelle architecture est souvent utilisée pour modéliser le texte avec attention ?",
          options: [
            { label: "Transformer", correct: true },
            { label: "Forêt aléatoire", correct: false },
            { label: "Machine à vecteurs", correct: false },
            { label: "Régression linéaire", correct: false },
          ],
        },
        {
          q: "Quel type de réseau apprend des représentations à partir d'images ?",
          options: [
            { label: "Convolutionnel ou récurrent", correct: true },
            { label: "Décisionnel", correct: false },
            { label: "Arborescent", correct: false },
            { label: "Quadratique", correct: false },
          ],
        },
        {
          q: "Qu'est-ce que le prompting (lancement de modèle) ?",
          options: [
            { label: "Indiquer la tâche et le contexte à un modèle", correct: true },
            { label: "Exporter les poids du modèle", correct: false },
            { label: "Nettoyer les données", correct: false },
            { label: "Désactiver un modèle", correct: false },
          ],
        },
        {
          q: "Quel est un défi du fine-tuning d'un grand modèle ?",
          options: [
            { label: "Éviter le sur-apprentissage tout en gardant la performance", correct: true },
            { label: "Supprimer toutes les couches", correct: false },
            { label: "Réduire le modèle à zéro", correct: false },
            { label: "Retirer l'attention", correct: false },
          ],
        },
        {
          q: "Quelle est une limite des grands modèles de langage ?",
          options: [
            { label: "Coût et latence élevés", correct: true },
            { label: "Le manque de texte", correct: false },
            { label: "La basse qualité", correct: false },
            { label: "L'absence de génération", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "Which architecture is often used to model text with attention?",
          options: [
            { label: "Transformer", correct: true },
            { label: "Random forest", correct: false },
            { label: "Vector machine", correct: false },
            { label: "Linear regression", correct: false },
          ],
        },
        {
          q: "Which kind of network learns representations from images?",
          options: [
            { label: "Convolutional or recurrent", correct: true },
            { label: "Decision", correct: false },
            { label: "Arborescent", correct: false },
            { label: "Quadratic", correct: false },
          ],
        },
        {
          q: "What is prompting (model launch)?",
          options: [
            { label: "Indicating the task and the context to a model", correct: true },
            { label: "Exporting the model weights", correct: false },
            { label: "Cleaning the data", correct: false },
            { label: "Disabling a model", correct: false },
          ],
        },
        {
          q: "What is a challenge of fine-tuning a large model?",
          options: [
            { label: "Avoiding overfitting while keeping performance", correct: true },
            { label: "Removing all layers", correct: false },
            { label: "Reducing the model to zero", correct: false },
            { label: "Removing attention", correct: false },
          ],
        },
        {
          q: "What is a limitation of large language models?",
          options: [
            { label: "High cost and latency", correct: true },
            { label: "The lack of text", correct: false },
            { label: "Low quality", correct: false },
            { label: "The absence of generation", correct: false },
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
          q: "Quelle technologie permet de créer plusieurs machines virtuelles sur un seul hôte ?",
          options: [
            { label: "Un hyperviseur", correct: true },
            { label: "Un navigateur", correct: false },
            { label: "Un serveur de fichiers", correct: false },
            { label: "Un pare-feu", correct: false },
          ],
        },
        {
          q: "Quel est le principal avantage des conteneurs ?",
          options: [
            { label: "Des environnements légers et portables", correct: true },
            { label: "Des machines virtuelles", correct: false },
            { label: "Des bases de données", correct: false },
            { label: "Des réseaux complets", correct: false },
          ],
        },
        {
          q: "Quand choisit-on le cloud plutôt qu'un serveur physique ?",
          options: [
            { label: "Quand la charge varie fortement", correct: true },
            { label: "Quand le budget est nul", correct: false },
            { label: "Quand le stockage est fixe", correct: false },
            { label: "Quand une seule machine suffit", correct: false },
          ],
        },
        {
          q: "Que signifie « cloud élastique » ?",
          options: [
            { label: "La capacité peut s'ajuster à la charge", correct: true },
            { label: "Le cloud est fixe", correct: false },
            { label: "Les coûts sont fixes", correct: false },
            { label: "La virtualisation est impossible", correct: false },
          ],
        },
        {
          q: "Quel est un risque du cloud ?",
          options: [
            { label: "La dépendance vis-à-vis d'un fournisseur", correct: true },
            { label: "La gratuité totale", correct: false },
            { label: "La perte de données", correct: false },
            { label: "L'absence de réseau", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "Which technology allows creating several virtual machines on one host?",
          options: [
            { label: "A hypervisor", correct: true },
            { label: "A browser", correct: false },
            { label: "A file server", correct: false },
            { label: "A firewall", correct: false },
          ],
        },
        {
          q: "What is the main benefit of containers?",
          options: [
            { label: "Lightweight and portable environments", correct: true },
            { label: "Virtual machines", correct: false },
            { label: "Databases", correct: false },
            { label: "Full networks", correct: false },
          ],
        },
        {
          q: "When do we choose cloud rather than a physical server?",
          options: [
            { label: "When the load varies a lot", correct: true },
            { label: "When the budget is zero", correct: false },
            { label: "When storage is fixed", correct: false },
            { label: "When one machine is enough", correct: false },
          ],
        },
        {
          q: "What does “elastic cloud” mean?",
          options: [
            { label: "Capacity can adjust to the load", correct: true },
            { label: "The cloud is fixed", correct: false },
            { label: "Costs are fixed", correct: false },
            { label: "Virtualization is impossible", correct: false },
          ],
        },
        {
          q: "What is a risk of cloud?",
          options: [
            { label: "Dependency on a provider", correct: true },
            { label: "Total free", correct: false },
            { label: "Data loss", correct: false },
            { label: "No network", correct: false },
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
          q: "Quel est le but de la normalisation ?",
          options: [
            { label: "Éliminer les redondances et garantir la cohérence", correct: true },
            { label: "Accélérer les requêtes", correct: false },
            { label: "Augmenter le nombre de tables", correct: false },
            { label: "Interdire les jointures", correct: false },
          ],
        },
        {
          q: "Comment sélectionner une colonne avec SQL ?",
          options: [
            { label: "SELECT colonne FROM table", correct: true },
            { label: "FETCH colonne", correct: false },
            { label: "GET colonne", correct: false },
            { label: "READ colonne", correct: false },
          ],
        },
        {
          q: "Le partitionnement améliore…",
          options: [
            { label: "La gestion des grands volumes de données", correct: true },
            { label: "La sécurité", correct: false },
            { label: "La simplicité", correct: false },
            { label: "Le stockage objet", correct: false },
          ],
        },
        {
          q: "Quel type de base de données est souvent choisi pour des données non structurées ?",
          options: [
            { label: "Une base NoSQL", correct: true },
            { label: "Une base relationnelle", correct: false },
            { label: "Une base de fichiers", correct: false },
            { label: "Une base de code", correct: false },
          ],
        },
        {
          q: "Quel est un rôle des transactions ?",
          options: [
            { label: "Garantir l'intégrité des données en cas d'erreur", correct: true },
            { label: "Accélérer les lectures", correct: false },
            { label: "Supprimer les doublons", correct: false },
            { label: "Créer des index", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "What is the goal of normalization?",
          options: [
            { label: "Eliminate redundancies and guarantee consistency", correct: true },
            { label: "Speed up queries", correct: false },
            { label: "Increase the number of tables", correct: false },
            { label: "Forbid joins", correct: false },
          ],
        },
        {
          q: "How do you select a column with SQL?",
          options: [
            { label: "SELECT column FROM table", correct: true },
            { label: "FETCH column", correct: false },
            { label: "GET column", correct: false },
            { label: "READ column", correct: false },
          ],
        },
        {
          q: "Partitioning improves…",
          options: [
            { label: "The management of large data volumes", correct: true },
            { label: "Security", correct: false },
            { label: "Simplicity", correct: false },
            { label: "Object storage", correct: false },
          ],
        },
        {
          q: "Which kind of database is often chosen for non-structured data?",
          options: [
            { label: "A NoSQL database", correct: true },
            { label: "A relational database", correct: false },
            { label: "A file database", correct: false },
            { label: "A code database", correct: false },
          ],
        },
        {
          q: "What is a role of transactions?",
          options: [
            { label: "Guarantee data integrity in case of an error", correct: true },
            { label: "Speed up reads", correct: false },
            { label: "Remove duplicates", correct: false },
            { label: "Create indexes", correct: false },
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
          q: "Quel est un principe fondamental de la sécurité des applications ?",
          options: [
            { label: "Le principe du moindre privilège", correct: true },
            { label: "Le principe du plus accès", correct: false },
            { label: "Le principe du mot de passe maître", correct: false },
            { label: "Le principe de la panne", correct: false },
          ],
        },
        {
          q: "Que signifie « durcissement » d'un service ?",
          options: [
            { label: "Renforcer sa configuration et son code", correct: true },
            { label: "Le supprimer", correct: false },
            { label: "Le déployer sans sécurité", correct: false },
            { label: "Le remplacer par un autre service", correct: false },
          ],
        },
        {
          q: "Quel est un risque lié aux mots de passe faibles ?",
          options: [
            { label: "Un accès non autorisé", correct: true },
            { label: "Un meilleur chiffrement", correct: false },
            { label: "Une sauvegarde automatique", correct: false },
            { label: "Une migration rapide", correct: false },
          ],
        },
        {
          q: "Un audit de sécurité vise à…",
          options: [
            { label: "Détecter et corriger les failles", correct: true },
            { label: "Augmenter les données", correct: false },
            { label: "Remplacer les utilisateurs", correct: false },
            { label: "Accélérer les requêtes", correct: false },
          ],
        },
        {
          q: "La gestion des identités consiste à…",
          options: [
            { label: "Contrôler qui peut accéder à quoi", correct: true },
            { label: "Supprimer tous les comptes", correct: false },
            { label: "Ignorer les permissions", correct: false },
            { label: "Utiliser un seul mot de passe", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "What is a fundamental principle of application security?",
          options: [
            { label: "The principle of least privilege", correct: true },
            { label: "The principle of most access", correct: false },
            { label: "The master password principle", correct: false },
            { label: "The outage principle", correct: false },
          ],
        },
        {
          q: "What does “hardening” a service mean?",
          options: [
            { label: "Strengthening its configuration and code", correct: true },
            { label: "Removing it", correct: false },
            { label: "Deploying without security", correct: false },
            { label: "Replacing it with another service", correct: false },
          ],
        },
        {
          q: "What is a risk of weak passwords?",
          options: [
            { label: "Unauthorized access", correct: true },
            { label: "Better encryption", correct: false },
            { label: "Automatic backups", correct: false },
            { label: "Faster migration", correct: false },
          ],
        },
        {
          q: "A security audit aims to…",
          options: [
            { label: "Detect and fix flaws", correct: true },
            { label: "Add data", correct: false },
            { label: "Replace users", correct: false },
            { label: "Speed up queries", correct: false },
          ],
        },
        {
          q: "Identity management consists of…",
          options: [
            { label: "Controlling who can access what", correct: true },
            { label: "Delete all accounts", correct: false },
            { label: "Ignore permissions", correct: false },
            { label: "Use one password", correct: false },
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
          q: "Quel est un état du cycle de vie d'une application mobile ?",
          options: [
            { label: "L'exécution sur un appareil", correct: true },
            { label: "La création de documents", correct: false },
            { label: "La publication web", correct: false },
            { label: "La sauvegarde disque", correct: false },
          ],
        },
        {
          q: "Où stocker des données hors ligne sur un mobile ?",
          options: [
            { label: "Dans le stockage local de l'appareil", correct: true },
            { label: "Dans le cloud", correct: false },
            { label: "Dans le cache du navigateur", correct: false },
            { label: "Dans la base de données", correct: false },
          ],
        },
        {
          q: "Comment une application mobile est-elle généralement publiée ?",
          options: [
            { label: "Via les stores (App Store, Play Store)", correct: true },
            { label: "Via un fichier HTML", correct: false },
            { label: "Via le courrier", correct: false },
            { label: "Via un QR code", correct: false },
          ],
        },
        {
          q: "La navigation dans une application mobile utilise…",
          options: [
            { label: "Des écrans et des transitions", correct: true },
            { label: "Des fichiers texte", correct: false },
            { label: "Des images fixes", correct: false },
            { label: "Des requêtes SQL", correct: false },
          ],
        },
        {
          q: "La consommation d'API dans une application mobile nécessite…",
          options: [
            { label: "Un réseau disponible", correct: true },
            { label: "Aucun réseau", correct: false },
            { label: "Une base locale", correct: false },
            { label: "Des polices locales", correct: false },
          ],
        },
      ],
    },
    en: {
      questions: [
        {
          q: "Which is a stage of the life cycle of a mobile application?",
          options: [
            { label: "Running on a device", correct: true },
            { label: "Creating documents", correct: false },
            { label: "Web publishing", correct: false },
            { label: "Disk backup", correct: false },
          ],
        },
        {
          q: "Where to store data offline on a mobile?",
          options: [
            { label: "In the device's local storage", correct: true },
            { label: "In the cloud", correct: false },
            { label: "In the browser cache", correct: false },
            { label: "In the database", correct: false },
          ],
        },
        {
          q: "How is a mobile application usually published?",
          options: [
            { label: "Via the stores (App Store, Play Store)", correct: true },
            { label: "Via an HTML file", correct: false },
            { label: "Via mail", correct: false },
            { label: "Via a QR code", correct: false },
          ],
        },
        {
          q: "Navigation in a mobile application uses…",
          options: [
            { label: "Screens and transitions", correct: true },
            { label: "Text files", correct: false },
            { label: "Fixed images", correct: false },
            { label: "SQL queries", correct: false },
          ],
        },
        {
          q: "Consuming an API in a mobile application requires…",
          options: [
            { label: "A network connection", correct: true },
            { label: "No network", correct: false },
            { label: "A local database", correct: false },
            { label: "Local fonts", correct: false },
          ],
        },
      ],
    },
  },
];

export const getModuleQuiz = (slug, lang = "fr") => {
  const entry = MODULE_QUIZZES.find(item => item.slug === slug);
  if (!entry || !entry[lang]) return null;
  return { slug: entry.slug, questions: entry[lang].questions };
};
=======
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
>>>>>>> feature/issues-12-14
