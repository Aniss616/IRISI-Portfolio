# Architecture cible — IRISI-Portfolio

> Proposition technique du 21 novembre 2026, fondée sur la relecture de la révision `8a8345e`. Architecture à valider avant implémentation. Ce document ne crée aucun des fichiers cibles qu’il décrit.

## 1. Décision d’ensemble

Conserver **React 19, Vite 7, JavaScript/JSX, Tailwind CSS 4, OGL et les données statiques locales**. Garder un site distribué sous forme de fichiers statiques, avec des interactions dans le navigateur. Ni backend, ni authentification, ni CMS, ni gestionnaire d’état global ne sont justifiés aujourd’hui.

Réduire les responsabilités de `src/App.jsx`, consolider les données et rendre les contenus indépendants des moteurs graphiques. Le routeur natif reste adapté au volume de routes prévu, à condition de corriger ses contrats et de le tester. Un changement de routeur ne sera envisagé que si les besoins dépassent réellement ce contrat.

Le design actuel est conservé : ordre et géométrie des sections, fontes, animations, carrousel, pochette, fond ASCII et transitions. La palette orange/noir/blanc est un chantier distinct, après centralisation des tokens et validation humaine. Le terme « documentation officielle du projet » ne transforme pas le site étudiant en site institutionnel officiel.

Références : [propositions fonctionnelles](PROPOSITIONS_FONCTIONNELLES.md) et [plan d’améliorations](PLAN_AMELIORATIONS.md). Les tâches `T01` à `T28` sont définies uniquement dans le registre du plan.

## 2. État réel du socle

| Élément | État relu |
|---|---|
| Entrée | `index.html` → `src/main.jsx` → `src/App.jsx`, montage avec `createRoot` et `StrictMode` |
| Routes | `src/router.js`, `pathname`, historique natif et événement `irisi:navigate` |
| Styles | `src/index.css`, `@import "tailwindcss"`, tokens `@theme`, styles communs et classes utilitaires |
| Contenus | `src/data/program.js` et `src/data/modules.js` |
| Dépendances résolues | React/React DOM 19.3.1, Vite 7.3.8, Tailwind 4.3.5, OGL 1.0.11, d’après `package-lock.json` |
| Commandes actuelles | `npm run dev`, `npm run build`, `npm run preview` ; aucun script de test ou lint |
| Ressource publique | `public/brochure-irisi.pdf` ; mêmes octets que le PDF source de `Docs/` |
| Références | `maquette/`, `rapport/`, `design.md`, `PROJECT_IDEAS.md` ; pas des modules exécutés |
| Qualité | Aucun workflow GitHub Actions ou test applicatif détecté |

Le build de 430,65 kB de JavaScript brut / 140,49 kB gzip est une **mesure de l’audit précédent**, pas une mesure refaite pour cette mission documentaire.

Les répertoires `Docs/` et `docs/` sont distincts sur les systèmes sensibles à la casse. `Docs/` conserve la source institutionnelle ; `docs/` accueille les trois références de développement.

## 3. Principes et limites d’abstraction

1. Une page compose une destination ; une section porte une responsabilité fonctionnelle ; un moteur graphique ne possède pas le contenu pédagogique.
2. Extraire quand la responsabilité est claire ou la réutilisation réelle. Ne pas créer un composant pour chaque libellé, date ou balise.
3. Préférer props, tableaux et petits sélecteurs purs à des composants universels pilotés par de nombreuses variantes métier.
4. Conserver les moteurs existants sous leurs noms. Ne pas les recopier pour chaque nouvelle page.
5. Une seule source de vérité pour les informations ; les index de recherche et les sélections sont dérivés.
6. État local pour filtres, quiz et interactions ; URL pour l’état partageable. Les données statiques importées ne nécessitent pas un store.
7. Les informations utiles et destinations restent disponibles en HTML lorsque WebGL échoue.
8. Les changements d’architecture et de couleur sont intégrés séparément pour rendre les comparaisons visuelles lisibles.
9. Conserver JSX ; une migration TypeScript n’est pas nécessaire à cette roadmap. Des contrats documentés et assertions ciblées sur les données suffisent au départ.

## 4. Organisation cible progressive

### 4.1 Socle cible de T08–T12

Tous les chemins annotés « cible » ci-dessous sont **à créer ultérieurement**, jamais des fichiers existants supposés. Les déplacements de T08 ne seront effectués qu’après validation ; aucune suppression n’est autorisée par cette mission documentaire.

```text
src/
├── main.jsx                         # existant ; hydratation à T12
├── App.jsx                          # existant ; composition et sélection de page
├── router.js                        # existant ; contrat de routes partagé
├── index.css                        # existant ; tokens et styles communs
├── entry-server.jsx                 # cible T12 : rendu HTML à la compilation
├── pages/
│   ├── HomePage.jsx                  # cible T08 : composition de l’accueil
│   ├── ModulePage.jsx                # existant : gabarit de détail conservé
│   └── NotFoundPage.jsx              # cible T02 : contenu introuvable partagé
├── components/
│   ├── layout/
│   │   ├── SiteHeader.jsx            # cible T08 : réutilise LineSidebar
│   │   └── SiteFooter.jsx            # cible T08
│   ├── SectionHeading.jsx           # existant conservé
│   ├── TechHeading.jsx              # existant conservé
│   ├── TechText.jsx                 # existant conservé
│   ├── GradientASCII.jsx            # existant conservé
│   ├── FlexCarousel.jsx             # existant conservé
│   ├── Folder.jsx                   # existant conservé
│   ├── ScrollStack.jsx              # existant conservé
│   ├── LineSidebar.jsx              # existant conservé et corrigé
│   ├── OrientationQuiz.jsx          # existant en réserve jusqu’à T14
│   └── VisualErrorBoundary.jsx      # cible T04 : isolation des erreurs graphiques
├── sections/                        # cible T08, créé au premier déplacement
│   ├── HeroSection.jsx              # cible : JSX extrait de App
│   ├── OverviewSection.jsx          # cible : présentation de la filière
│   ├── FormationSection.jsx         # cible : inclut SemesterStack localement
│   ├── ModulesSection.jsx           # cible : déplacement du composant existant
│   ├── CareersSection.jsx           # cible : métiers existants
│   ├── FaqSection.jsx               # cible : Folder et liste HTML existants
│   ├── AdmissionSection.jsx         # cible : admissions existantes
│   └── ContactSection.jsx           # cible : coordonnées existantes
├── data/
│   ├── modules.js                   # existant ; catalogue canonique à T09
│   ├── program.js                   # existant ; semestres, métiers, admissions, FAQ
│   └── site.js                      # cible T09 : navigation, identité et coordonnées
└── lib/
    ├── poster.js                    # existant ; génération et cache
    └── theme.js                     # cible T19 : pont tokens → canvas/WebGL

scripts/
└── prerender.mjs                    # cible T12 : orchestration de génération statique
```

`VisualErrorBoundary` est justifié par une défaillance capable de vider toute l’application ; ce n’est pas une frontière ajoutée autour de chaque carte. Il protège la zone graphique, avec un secours HTML qui reste extérieur au moteur défaillant. Il ne remplace pas le traitement explicite des erreurs asynchrones.

`SemesterStack` reste une fonction locale à `FormationSection` ; une extraction supplémentaire n’apporterait aucune réutilisation actuelle. Le fond partagé peut rester composé dans `App` : pas de nouveau composant `Background` pour un simple renommage.

### 4.2 Extensions conditionnelles, non à créer maintenant

| Chemin cible conditionnel | Création justifiée par | Tâche |
|---|---|---|
| `src/pages/ModulesPage.jsx` | Catalogue complet F02 | T13 |
| `src/pages/ProjectsPage.jsx`, `src/data/projects.js` | Galerie réelle F03 | T15 |
| `src/pages/OrientationPage.jsx`, `src/data/orientation.js` | Intégration F06 ; déplacer `QUIZ` et `PROFILES`, sans copier | T14 |
| `src/pages/CareersPage.jsx` | F04 dépasse le contenu de la section existante | T24 |
| `src/pages/AdmissionPage.jsx` | Guide F05 plus long que le bloc existant | T16 |
| `src/pages/StagesPage.jsx` | F07 avec informations validées | T25 |
| `src/pages/AlumniPage.jsx`, `src/data/alumni.js` | Témoignages consentis F08 | T26 |
| `src/pages/SearchPage.jsx`, `src/lib/search.js` | Recherche F09 sur plusieurs corpus | T27 |
| `src/components/ProjectCard.jsx` | Même carte effectivement utilisée dans plusieurs vues | T15 ou T24 |
| `src/components/ModuleCard.jsx` | Même présentation HTML de module effectivement répétée | T13 |

Ne pas créer de `ProjectsSection` pour remplir une arborescence théorique. L’ajout d’une section à l’accueil nécessite une décision de composition distincte. Les pages nouvelles reprennent les titres, espacements et tokens existants, sans ajouter de framework UI.

### 4.3 Responsabilité des dossiers

| Dossier | Responsabilité | À éviter |
|---|---|---|
| `pages` | Composer le contenu d’une URL et sa hiérarchie de titres | Posséder des copies du catalogue |
| `sections` | Sections actuelles de l’accueil, avec interaction métier locale | Un fichier par paragraphe |
| `components/layout` | Navigation, footer et cadre commun | Réimplémenter LineSidebar |
| `components` | Titres, moteurs visuels et éléments vraiment partagés | Fusionner toutes les cartes dans une abstraction universelle |
| `data` | Données canoniques, sources et identifiants | HEX de présentation dispersés ou données DOM |
| `lib` | Fonctions réutilisées, génération d’images, résolution des tokens | Réseau ou store global sans besoin |
| `public` | Fichiers publics non importés, brochure, futurs robots/sitemap | Sources privées ou médias sans autorisation |
| `scripts` | Génération et validations à la compilation | Serveur applicatif nécessaire en production |

## 5. Décisions sur les composants actuels

| Composant actuel | Décision | Justification et tâches |
|---|---|---|
| `src/App.jsx` | Refactoriser, conserver son nom | Extraire layout/accueil/sections ; garder la sélection de route et le fond commun. T02, T08 |
| `GradientASCII.jsx` | Conserver le moteur et ses paramètres visuels ; corriger seulement les cycles utiles | Identité de la page ; DPR et visibilité déjà gérés. T19–T21, T23 |
| `TechText.jsx` | Conserver ; adapter compatibilité du rendu et cycle de vie si nécessaire | Texte graphique réutilisé, ne pas recopier. T12, T21, T23 |
| `TechHeading.jsx` | Conserver ; connecter l’accent aux tokens et prévoir le texte visible de secours | Titre HTML et alternative accessible déjà présents. T12, T19, T20 |
| `SectionHeading.jsx` | Conserver sa petite API | Responsabilité réellement partagée ; pas de fusion avec TechHeading |
| `FlexCarousel.jsx` | Refactoriser sans réécrire | Initialisation WebGL, clavier et chargement ; conserver effet et géométrie. T03, T04, T10 |
| `Folder.jsx` | Conserver ; corrections ciblées | Pochette validée ; petit écran et sémantique à corriger. T05, T23 |
| `ScrollStack.jsx` | Conserver ; encadrer ses événements | Empilement validé ; lissage global et mouvement réduit à examiner. T21, T23 |
| `src/components/ModulesSection.jsx` | Déplacer vers `src/sections/ModulesSection.jsx` | Même composant et responsabilité, pas de recréation sous un autre nom. T04 puis T08/T10 |
| `LineSidebar.jsx` | Refactoriser la sémantique et l’adaptation | Conserver les graduations et animations ; ajouter de vraies destinations. T02, T03, T05 |
| `OrientationQuiz.jsx` | Conserver en réserve puis intégrer | Code existant à tester, pas de nouveau quiz. T14 |
| `src/pages/ModulePage.jsx` | Conserver et refactoriser | Gabarit unique ; enlever l’effet canvas du rendu, découpler le « suivant » de la seule sélection. T09, T11, T12 |

Aucune fusion de moteurs n’est recommandée : canvas texte, champ ASCII, pochette et carrousel n’ont pas la même responsabilité. Les fichiers de référence ne sont ni déplacés ni supprimés dans cette mission.

## 6. Contrats des données et réutilisation

### 6.1 Source unique

`modules.js` devient le catalogue canonique ; `program.js` référence ses identifiants. La sélection du carrousel est une liste d’identifiants, pas huit copies d’objets. Conserver les huit slugs existants et ne jamais les régénérer automatiquement à partir d’un titre modifiable.

Exemple de **contrat proposé**, pas un syllabus officiel :

```js
// modules.js : valeurs pédagogiques validées à conserver ; champs nouveaux proposés.
const module = {
  id: "developpement-web-back-end",
  slug: "developpement-web-back-end",
  code: "MOD 10",
  name: "Développement web back-end",
  semesterId: "s2",
  domainIds: ["developpement"],
  competencyIds: [],              // relations à faire approuver
  prerequisiteIds: [],            // ne pas déduire un prérequis officiel
  description: "…",
  topics: [],
  editorial: {
    status: "a-valider",
    source: null,
    verifiedAt: null,
  },
};

// program.js : un semestre référence le catalogue.
const semester = {
  id: "s2",
  title: "Semestre 2",
  moduleIds: ["developpement-web-back-end"],
  stageId: "initiation",          // donnée de stage définie une seule fois
};
```

Cet exemple est partiel : une propriété manquante ne doit pas faire disparaître des éléments existants. Les intitulés proches de langues ou Power Skills peuvent correspondre à des enseignements distincts ; ne pas les fusionner sur simple égalité de texte. Les codes officiels absents ou ambigus ne seront pas inventés pour combler la numérotation de la brochure.

Les compétences et domaines peuvent rester dans `program.js` tant qu’un fichier supplémentaire n’apporte pas de lisibilité. Les métiers référencent `moduleIds`, `competencyIds` et, après T15 seulement, `projectIds`. Les stages, la FAQ et le guide utilisent la même donnée de durée. Les chiffres dérivables sont calculés ; ne pas compter le PFE comme un module ordinaire par accident.

### 6.2 Présentation et données

Les couleurs actuellement placées dans `SEMESTERS.color` et `FEATURED_MODULES.colors` sont de la présentation. À T19/T20, les résoudre à partir d’un mapping de variantes visuelles dans le pont de thème, sans répéter des HEX dans les données pédagogiques. Préserver nombre de teintes, ordre et positions des dégradés.

`ModulePage` reçoit un module résolu et des destinations calculées. Ses détails servent à toute fiche approuvée. L’extension du catalogue exige de définir « suivant » : ordre pédagogique ou sélection éditoriale, mais pas l’index `-1` d’un module absent de `FEATURED_MODULES`.

Une carte projet et une carte module ont des contenus et actions différents. Elles peuvent partager des tokens et un titre, sans être fusionnées dans une carte universelle.

### 6.3 État et événements

| État | Propriétaire | Persistance |
|---|---|---|
| Route et fragment | Routeur / historique navigateur | URL |
| Section active et progression | Header | Aucune ; recalcul après changement de page |
| Filtres du catalogue | Page catalogue | État local, paramètres d’URL optionnels |
| Question, réponses et résultat du quiz | OrientationQuiz | Stockage local facultatif et versionné |
| Fiche de FAQ ou module focalisé | Composant concerné | Aucune |
| Position, temps et ressorts graphiques | Références internes des moteurs | Aucune ; pas de setState à chaque frame |
| Palette résolue | Tokens CSS et pont de thème | Pas de store global |

Les composants communiquent par props et callbacks nommés. Conserver l’événement du routeur pour l’historique ; ne pas en faire un bus d’événements métier global. Nettoyer listeners, observateurs, callbacks différés et ressources GPU. Une préparation asynchrone doit pouvoir être abandonnée sans mise à jour après démontage.

## 7. Contrat de navigation

### 7.1 Routes et destinations

Routes publiques **existantes** : `/` et les huit `/modules/:slug` connus. Les ancres de l’accueil restent `/#filiere`, `/#formation`, `/#modules`, `/#metiers`, `/#faq`, `/#admission`, `/#contact`. Le fragment désigne une section, pas une nouvelle page à générer.

Routes **conditionnelles proposées** : `/modules` (T13), `/orientation` (T14), `/projets` (T15), `/admission` (T16), `/metiers` (T24), `/stages-pfe` (T25), `/diplomes` (T26), `/recherche` (T27). Ne les exposer dans la navigation et le sitemap qu’après livraison du contenu.

`router.js` doit fournir un petit contrat partagé de résolution de route et de construction de destinations. `site.js` contient la liste canonique des liens de navigation. Les composants ne concatènent plus indépendamment les chemins.

Le chemin de base du site doit être décidé avec l’hébergement. Une racine `/` et un sous-répertoire ne sont pas interchangeables ; `base` de Vite traite les assets, mais les URLs construites par l’application doivent également en tenir compte.

### 7.2 Comportements à garantir

- Liens réels avec `href`, clic modifié et ouverture dans un autre onglet conservés ; ne pas intercepter `mailto:`, PDF ou liens externes comme routes applicatives.
- Destination `/#section` depuis une page module ; défilement après disponibilité de la section et respect du retrait du header.
- Récollecte des sections du header après changement de page.
- `popstate` et fragments pris en compte ; ne pas forcer systématiquement le haut de page lors d’un retour navigateur.
- Décodage protégé et route inconnue explicite. `NotFoundPage` ne doit pas exposer un faux contenu pédagogique.
- Focus pertinent après changement de page ou navigation clavier, sans déplacement au cours d’un simple scroll. Ne pas déclencher deux défilements concurrents.
- Événements clavier du carrousel limités à sa propre interaction : ne pas empêcher l’activation d’un lien enfant.

## 8. Gestion des erreurs et accès indépendant des moteurs

| Défaillance | Traitement proposé | Contenu restant disponible |
|---|---|---|
| Aucun WebGL/WebGL2 | Détection et tentative protégée avant création du carrousel | Liens HTML des modules et contenus de page |
| Erreur d’un moteur | Frontière limitée à la zone graphique ; état de secours | Navigation, titres et sections voisines |
| Perte du contexte | État cohérent, libération et restauration si fiable ; aucun cycle de relance infini | Alternative HTML |
| Poster ou fonte indisponible | Erreur explicite, ratio réservé, absence de chargement infini | Intitulé, description et lien du module |
| Stockage refusé ou invalide | Validation du format et fonctionnement en mémoire | Quiz utilisable sans persistance |
| Slug absent ou mal encodé | Route introuvable, lien de retour | Cadre commun et navigation |

La liste HTML des modules ne doit pas être ajoutée une deuxième fois par-dessus le carrousel dans le mode normal. Définir une source sémantique unique et un secours visuel conditionnel, en évitant des tabulations invisibles ou des annonces doublées. La FAQ conserve sa liste textuelle actuelle ; ses fiches interactives doivent rester compréhensibles sans multiplier des contrôles imbriqués.

## 9. Rendu public : client, pré-rendu et hydratation

### 9.1 Comparaison

| Solution | Atouts | Limites dans ce dépôt | Décision |
|---|---|---|---|
| Rendu client actuel | Simple ; moteurs déjà exécutés dans les effets | HTML initial vide, métadonnées génériques, découverte des modules dépendante des interactions | Étape transitoire après P0 |
| Pré-rendu statique à la compilation | Contenus publics immédiatement présents ; aucune infrastructure serveur en production | Adaptation des accès navigateur et du HTML initial ; génération à chaque changement de contenu | Cible recommandée T12 |
| Hydratation React du HTML pré-rendu | Réutilise le même arbre et ajoute les interactions | HTML initial identique exigé ; ne réduit pas seule le JavaScript | Partie cliente de la cible |
| SSR à chaque requête / migration automatique vers Next.js | Capacités utiles pour des contenus dynamiques | Serveur et complexité sans nécessité pour ces données connues | Non retenu |

Le pré-rendu et l’hydratation sont complémentaires, pas deux alternatives équivalentes. Le pré-rendu n’améliore pas à lui seul la taille des bundles : T10 reste nécessaire.

### 9.2 Chaîne recommandée et proportionnée

À T12, réaliser un essai sur l’accueil et une page module avant extension aux neuf pages existantes :

1. Compiler l’entrée cliente et une entrée de rendu avec Vite ; le JSX est transformé par l’outillage existant, pas exécuté directement par Node.
2. Utiliser `react-dom/server` dans l’entrée de rendu pour produire les pages à données connues, sans rendre immédiatement les moteurs différés.
3. `scripts/prerender.mjs` parcourt la liste des routes publiées produite par le contrat de route et le catalogue ; aucune seconde liste de slugs saisie à la main.
4. Générer l’HTML de chaque route, ses métadonnées et les références d’assets issues du build. L’HTML initial et ses emplacements visuels sont déterministes.
5. Hydrater avec `hydrateRoot` quand un HTML React existe ; conserver une entrée client cohérente pour le développement. Ne pas appeler `hydrateRoot` sur une racine vide ni `createRoot` pour remplacer le pré-rendu de production.
6. Monter les moteurs dans les effets, avec dimensions réservées et texte de secours. Une dépendance différée ne doit pas produire un fallback serveur différent du premier rendu client.
7. Valider absence d’erreur d’hydratation, accès direct, navigation, JavaScript désactivé et build reproductible.

Commencer avec une génération statique bloquante déterministe pour le petit nombre de pages. Éviter le streaming et l’hydratation partielle personnalisée tant qu’aucune mesure ne les justifie. Ne pas adopter un plugin ou une infrastructure de pré-rendu avant l’essai de faisabilité et l’examen de sa maintenance.

### 9.3 Conséquences concrètes sur le code actuel

| Zone existante | Adaptation requise avant pré-rendu |
|---|---|
| `router.js:7` | Recevoir un chemin initial explicite ; ne pas lire `window` lors du rendu de compilation |
| `App.jsx:26` et `:181` | Garder le HTML initial indépendant du pointeur ; configurer le DPR côté navigateur ; protéger et partager la résolution de route |
| `ModulePage.jsx:87` et `lib/poster.js:67` | Retirer `document.createElement` du rendu ; utiliser un emplacement de ratio stable ou un poster préproduit |
| `Folder.jsx:38` et mesure du label | Éviter une couleur ou une mesure initiale différente entre compilation et navigateur ; ne pas partager un cache de couleur invalide entre les deux environnements |
| TechHeading / TechText | Texte HTML utilisable et visible en secours avant dessin, canvas décoratif ensuite ; conserver la taille et les retours à la ligne validés |
| Moteurs et OGL | Pas de création de contexte ni de lecture DOM à l’import ; déclenchement dans des effets et import différé lorsque pertinent |
| Quiz | Même premier état pour la compilation et l’hydratation ; lire le résultat local après montage |
| Posters et aléatoire | Aucun `Math.random` dans le HTML initial ; contrôler le bruit et les fontes pour les comparaisons d’images |

Le corps rendu à la compilation doit contenir les informations pédagogiques et des liens explorables. Un `sr-only` seul donne du texte accessible mais pas un titre visible à l’utilisateur sans JavaScript ; un secours visuel fait donc partie de T12/T23.

## 10. Tokens et conservation des effets

`src/index.css` reste la source des tokens sémantiques et de leurs alias Tailwind 4. Aucun nouveau fichier CSS global n’est nécessaire. T19 centralise d’abord **sans changer les couleurs**, puis T20 effectue la migration approuvée.

`src/lib/theme.js` est un petit pont partagé par les consommateurs graphiques : lire les valeurs CSS résolues au montage, les normaliser et les transmettre aux moteurs. `var(--color-brand-primary)` n’est pas un HEX utilisable par la fonction actuelle `rgb()` de `poster.js` ; ne pas transmettre aveuglément des références CSS aux parseurs canvas/WebGL. Pour un gradient `rgba`, produire une valeur depuis la couleur résolue, sans nouvelle constante de palette.

Lire les tokens à l’initialisation ou lors d’un changement explicite de palette, jamais dans chaque frame. Invalider le cache de posters par révision de palette et de fontes. Pas de sélecteur de thèmes grand public imposé : une palette de production suffit.

Le favicon encodé de `index.html` est un cas statique distinct ; prévoir une valeur de couleur synchronisée par la validation de build ou une ressource générée à partir de la même source. Ne pas prétendre qu’une variable CSS de page se résout automatiquement dans un SVG chargé comme favicon.

## 11. Déploiement statique via CDN

Architecture d’exploitation proposée, **sans choix définitif d’hébergeur** :

- Build dans un environnement Node compatible et fixé par l’équipe ; installation reproductible avec le lockfile et `npm ci` dans la future CI.
- Publication du seul résultat statique ; aucun `vite preview` comme serveur de production.
- HTTPS automatique avec redirection canonique du domaine secondaire vers le domaine retenu.
- HTML des routes pré-rendues servi directement. Définir une convention de slash final unique et les redirections correspondantes.
- Assets nommés avec empreinte : cache long, par exemple `public, max-age=31536000, immutable`. HTML et sitemap : revalidation ; brochure et fichiers publics non empreintés : cache court ou nom versionné.
- Avant T12, réécriture SPA pour les routes applicatives connues. Après T12, servir d’abord les fichiers générés et une vraie page 404 ; éviter le fallback global 200 pour toute URL inconnue. Le statut HTTP dépend de la configuration de la plateforme, pas seulement de React.
- Ne pas faire répondre l’HTML de l’accueil à une requête d’asset, de `robots.txt` ou de `sitemap.xml` manquant.
- Prévisualisation isolée des PR après contrôles, URL de preview en `noindex` et hors sitemap de production. `robots.txt` seul ne garantit pas l’absence d’indexation d’une preview.
- Déploiement continu de la branche principale seulement après validation des permissions et du fournisseur ; ce n’est pas autorisé par la mission documentaire.
- Domaine personnalisé, DNS, propriété des comptes, quotas et politique de retour à une version précédente à décider avant configuration.
- URL du site fournie au build pour canonical et sitemap ; cette valeur publique n’est pas un secret. Aucun identifiant sensible dans le bundle client.

## 12. Diagrammes

### Architecture cible

```mermaid
flowchart TD
    Git[Depot Git et PR] --> CI[CI : controles et build]
    Data[Donnees locales validees] --> Build[Build Vite et pre-rendu]
    CI --> Build
    Build --> CDN[Fichiers statiques sur CDN HTTPS]
    CDN --> HTML[HTML public par route]
    HTML --> Hydrate[Hydratation React]
    Hydrate --> App[App et routeur natif]
    App --> Layout[SiteHeader et SiteFooter]
    App --> Pages[Accueil et pages de contenu]
    Pages --> Sections[Sections et gabarits existants]
    Sections --> Semantics[Contenus et liens HTML]
    Sections --> Engines[Moteurs visuels existants]
    Tokens[Tokens de index.css] --> Layout
    Tokens --> Theme[Pont de theme]
    Theme --> Engines
    Engines --> Fallback[Secours HTML si erreur graphique]
```

### Navigation et données

```mermaid
flowchart LR
    Visitor[Visiteur : lien, clavier ou filtre] --> Router[Routeur : URL et historique]
    Router --> Home[Accueil et ancres]
    Router --> Detail[ModulePage]
    Router --> Extra[Pages nouvelles si livrees]
    Catalog[Catalogue canonique modules.js] --> Semesters[Semestres et metiers de program.js]
    Catalog --> Selection[Selection de modules par identifiants]
    Semesters --> Home
    Selection --> Carousel[ModulesSection et FlexCarousel]
    Carousel --> Router
    Catalog --> Detail
    Catalog --> Extra
    Projects[Projets reels si disponibles] --> Extra
    Catalog --> Search[Index local derive si necessaire]
    Projects --> Search
    Search --> Router
```

## 13. Collaboration entre quatre développeurs

| Profil | Responsabilité principale | Responsabilité partagée |
|---|---|---|
| D1 | Architecture, routage, génération statique et intégration | Revue des contrats de données et tests de navigation |
| D2 | Moteurs graphiques, animation, posters et performance | Accessibilité des interactions et validation visuelle |
| D3 | Programme, catalogue, contenus et sources | Tests des relations et revue des pages publiques |
| D4 | Responsive, accessibilité, tests et qualité | Revue fonctionnelle, CI et comparaison visuelle |

Ce sont des responsabilités de coordination, pas des silos. Tout changement est relu par une autre personne ; tous participent aux tests et aux captures. D1 ne doit pas devenir le seul développeur capable de fusionner une PR.

### Conventions proposées

- Branches courtes : `fix/t02-navigation-modules`, `feat/t13-catalogue`, `docs/t06-sources` ; la branche ne signifie pas que la tâche est approuvée.
- Conventional Commits : `fix(router): corriger les ancres depuis les modules`, `feat(modules): ajouter le filtre par semestre`, `docs(architecture): preciser le pre-rendu`.
- Une PR traite une responsabilité ou une étape de migration. Description : problème, changement, tâche, fichiers, validation et limites. Captures avant/après pour tout effet visuel.
- Pas de mélange entre extraction, changement de palette et nouvelle fonctionnalité dans la même PR.
- Après les premiers correctifs, D1 prépare T08 pour répartir les sections ; les autres se basent ensuite sur les nouveaux emplacements.
- `src/index.css`, `src/App.jsx`, le routeur et les données canoniques ont un intégrateur temporaire annoncé pour chaque créneau. Les autres PR proposent des changements localisés, sans retoucher globalement ces fichiers en parallèle.
- T19 centralise les tokens dans une seule PR. T20 applique ensuite la palette par famille de composants ; ne pas disperser simultanément les remplacements de HEX dans quatre branches.
- ESLint et Prettier à T07 : configuration JSX adaptée, vérification des hooks et formatage limité aux fichiers concernés ; pas de reformatage global mêlé aux corrections.
- Tests : Playwright pour les parcours critiques ; Vitest et React Testing Library seulement pour logique et composants dont les régressions justifient des tests ciblés. Pas de tests qui recopient chaque détail JSX.
- GitHub Actions : build, lint, formatage, tests ciblés puis parcours de production. Les détails et l’ordre sont définis dans la partie F du plan.

## 14. Fichiers de qualité et génération à prévoir, tous cibles

| Chemin cible | Usage et moment |
|---|---|
| `eslint.config.js`, `.prettierrc.json`, `.prettierignore` | T07, configurations minimales à créer après validation des outils |
| `playwright.config.js`, `tests/e2e/navigation.spec.js`, `tests/e2e/resilience.spec.js` | T07, tests exécutés sur le build de production |
| `vitest.config.js`, `tests/unit/data.test.js`, `tests/components/OrientationQuiz.test.jsx` | Conditionnels à T09/T14, si Vitest/RTL retenus |
| `.github/workflows/ci.yml` | T07 ; n’effectue aucun déploiement public non approuvé |
| `public/robots.txt` | T22, après définition de la politique d’indexation |
| `public/404.html` | Cible uniquement si nécessaire à la convention de l’hébergeur ; préférer un HTML 404 généré avec NotFoundPage à T12 |
| `dist/sitemap.xml`, `dist/index.html`, `dist/modules/<slug>/index.html`, `dist/404.html` | Sorties générées cibles T12/T22 ; ni sources à écrire à la main ni fichiers à versionner |

Les configurations de déploiement propres au fournisseur ne seront nommées et créées qu’après sélection de la plateforme. Aucun répertoire vide ni fichier de fonctionnalité future ne doit être ajouté pour anticiper cette structure.

## 15. Références techniques et décisions à valider

Documentation primaire consultée le 21 novembre 2026 :

- [Tailwind CSS — variables de thème et références inline](https://tailwindcss.com/docs/theme#referencing-other-variables) : pont entre tokens sémantiques et utilitaires.
- [React — hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot) : même HTML initial et hydratation du rendu React préproduit.
- [Vite 7.3.5 — pré-rendu/SSG](https://github.com/vitejs/vite/blob/v7.3.5/docs/guide/ssr.md#pre-rendering--ssg) : génération des routes connues à la compilation ; documentation proche de Vite 7.3.8 installé.
- [Vite 7.3.5 — chemin public de base](https://github.com/vitejs/vite/blob/v7.3.5/docs/guide/build.md#public-base-path) : prise en compte du sous-répertoire et des assets.

Validations requises : découpage de T08, essai de pré-rendu T12, politique de routes et de 404, domaine et hébergement, outils de test, palette et droits d’utilisation des logos, nouvelles destinations et données publiables. Aucun choix de fournisseur ni remplacement de framework n’est acquis.
