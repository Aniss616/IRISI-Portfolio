# Plan d’améliorations — IRISI

> Source de suivi des améliorations. Les contenus institutionnels et choix de palette restent à valider en équipe.

## Suivi — Phase 01

- [x] Batch A — `GradientASCII` séparé en hôte React, cycle WebGL, shaders et utilitaires ; `TechText` séparé en hôte, layout glyphes, dessin et utilitaires. Build réussi.
- [x] Batch B — `FlexCarousel`, `Folder` et `ScrollStack` séparés en orchestration, rendu, interactions, géométrie et cycle d’animation selon leurs responsabilités ; builds réussis, tests ciblés du layout/rendu carrousel et de la géométrie Folder passants.
- [x] Batch C — Score du quiz rendu pur et testable ; rendu question/résultat et état local séparés ; chargement des posters isolé ; réveil rAF redondant et calcul inutilisé supprimés dans `LineSidebar`.
- [x] Phase 01.3 — Playwright ajouté ; preview de production et fixture isolée Vite démarrés par `webServer` ; tests couvrant navigation, historique, responsive, carrousel, quiz, FAQ, thèmes Folder, mouvement réduit, secours WebGL et exceptions runtime (8/8 passants).
- [ ] Comparaison visuelle globale avant/après — l’accueil et le hero ont été comparés sur captures d’origine/corrigée, et des captures de carousel, modules, FAQ, fond WebGL et secours sont conservées ; l’ensemble des sections n’a pas été comparé en pixel-diff, et les effets animés ne sont pas déterministes.
- [ ] `FlexCarousel` — le hook moteur reste à 560 lignes : il possède encore la boucle de simulation, le cycle React et les transitions WebGL ; à réexaminer si la logique change.
- [x] Lint — ESLint configuré dans `eslint.config.js` ; `npm run lint` réussit.
- [x] T01 — Favicon corrigé ; build sans diagnostic HTML.
- [x] T02 — Routes, ancres, historique, slugs invalides et liens de contact traités ; assertions ciblées passantes.
- [x] T08 — Composition extraite en page, sections, en-tête et pied de page ; build passant.
- [x] T09 — Navigation, coordonnées et références des modules centralisées ; assertions ciblées passantes.
- [x] T03 — Liens et clavier vérifiés en navigateur ; navigation clavier/pointeur du carrousel passe.
- [ ] T04 — Secours WebGL vérifié sur l’accueil ; le scénario d’échec de chargement de poster reste à tester.
- [ ] T05 — Accueil et navigation vérifiés à 320/400/768/1440 px ; FAQ ouverte à ces largeurs reste à vérifier.
- [ ] T19 — Tokens centralisés sans recoloration ; comparaison visuelle encore requise.

`npm test` (4/4), `npm run lint`, `npm run build` (160 modules), `PLAYWRIGHT_BROWSERS_PATH=/tmp/irisi-playwright-browsers npm run test:e2e` (24/24, développement et preview de production) et `git diff --check` ont été exécutés pour le correctif. Playwright utilise son Chromium géré sans chemin d’exécutable. Le premier démarrage réseau/browser dans le sandbox était refusé ; la suite a été relancée hors sandbox. Aucun manque de bibliothèque Fedora n’a été rencontré. Le cache standard étant en lecture seule, le chemin inscriptible n’a été donné que pour les commandes navigateur. Brave 156.1.98.62 a aussi été vérifié en mode headed et headless sur Fedora ; le profil et les extensions de l’utilisateur n’étaient pas disponibles. Aucun profil de performance ni pixel-diff global n’est revendiqué. Le thème global reste sombre ; les variantes clair/sombre testées sont celles du composant Folder.

### Incident — écran noir après la refactorisation

- **Symptôme et preuve :** React montait quatre enfants sous `#root` et le texte complet restait dans le DOM, mais le viewport Brave était noir. L’opacité calculée des enfants était normale ; l’inspection a ensuite trouvé `#root` à `opacity: 0`. Une capture avant correction est conservée dans `output/playwright/black-screen-before.png`; forcer temporairement l’opacité à 1 rendait immédiatement le contenu visible (`root-opacity-forced.png`).
- **Cause confirmée :** l’intro de la pochette FAQ (`Folder` → `observeFolderIntro`) démarrait hors écran et mettait sa propre racine en attente à l’opacité 0. Lors de l’extraction, `src/components/Folder/writer.js` a conservé `root.style.opacity = ...` mais omis la liaison locale présente dans l’ancien effet de `Folder.jsx`. Dans le navigateur, l’identifiant HTML `root` exposait `window.root` (propriété nommée du DOM) ; l’écriture silencieusement valide changeait donc l’opacité du montage React entier, sans exception JavaScript.
- **Correction :** `createFolderWriter` lie maintenant `const root = rootRef.current`, ce qui limite les écritures d’opacité à l’élément Folder. L’intro offscreen/reveal a un test de régression dédié. La revue des captures a aussi relevé l’alignement de navigation desktop déplacé lors de l’extraction de `SiteHeader` ; son conteneur a été recentré comme dans l’implémentation d’origine, sans modifier le style du site.
- **Pourquoi les tests précédents passaient :** l’ancienne couverture validait la présence DOM et `toBeVisible()` sans lire les pixels de la capture ni inspecter l’opacité calculée sur `#root`. Les tests d’interaction du carrousel/quiz/thème utilisaient une fixture isolée ; aucun ne faisait attendre puis capturait l’accueil réel après l’intro de la FAQ.
- **Nouvelle couverture :** `tests/e2e/black-screen.spec.js` contrôle le rendu pixel réel, les dimensions et les ancêtres de l’accueil aux largeurs 320, 400, 768 et 1440 px, en mouvement normal et réduit, avec WebGL actif et indisponible. Un scénario vérifie l’opacité de la pochette hors écran puis après révélation, sans altération de `#root`. Avant le correctif, la première recette dédiée échouait sur 7/8 scénarios en mouvement normal/fallback ; après, les 8 scénarios passent dans chaque environnement.
- **Résultats :** `npm test` — 4/4 ; `npm run lint` — réussi ; `npm run build` — réussi (160 modules, 442,36 kB JS / 145,39 kB gzip) ; Playwright — 24/24 en 2,6 min, incluant huit checks black-screen en dev et huit en production ; screenshots desktop, mobile, hero, carousel, modules, FAQ ouverte, fond et fallback visibles. Capture avant/après de l’accueil comparée à 1440×900 : le contenu, la géométrie du hero et l’alignement du header sont visibles dans les deux ; aucune équivalence pixel-à-pixel n’est revendiquée pour le fond animé. Vérification console sur Chromium : aucune erreur console ni exception runtime ; le driver WebGL a émis un avertissement `GPU stall due to ReadPixels` pendant le rendu. Le root fix a aussi été observé en Brave headed/headless ; après le recentrage final du header, la preview et les captures ont été revalidées avec Playwright Chromium.
- **Limites et statut :** les captures du site entier et la FAQ ouverte aux quatre largeurs restent à compléter ; un profil Brave personnel n’a pas été reproduit. L’avertissement GPU de Chromium n’a pas été profilé et aucune amélioration de performance n’est revendiquée. L’incident écran noir est corrigé et validé en dev, preview de production, Chromium Playwright et Brave Fedora. Cela ne clôt pas les autres éléments Phase 01 déjà suivis ci-dessous ; T04 (erreur poster), T05 (FAQ responsive), T06, T07/CI, T19 et tâches de performance/contenu gardent leur statut propre.

La première recette navigateur a découvert et corrigé des imports manquants (`ATLAS_COLUMNS`, `ATLAS_CELL_W`, `ATLAS_CELL_H`, `TRAIL_STEP`) et le passage manquant de `setOpenRef` au moteur Folder. La fixture du quiz et des thèmes est sous `tests/e2e/` et n’ajoute aucune route produit ; le quiz reste non intégré jusqu’à T14.

### Inventaire initial du code source (avant extractions de cette phase)

Le décompte concerne les 32 fichiers JS/JSX/CSS présents au début de l’audit. Les responsabilités d’état, styles et consommateurs sont résumées ici ; les moteurs graphiques et interactifs ont été prioritaires. « Aucun » signifie qu’aucun doublon ou risque de rendu notable n’a été relevé pendant l’audit.

| Fichier(s) — lignes initiales | Responsabilités, hooks/état | Styles, dépendances, consommateurs et décision |
|---|---|---|
| `src/App.jsx` — 113 | Composition de la page et fond animé ; 2 effets, 1 ref, boucle rAF. | Anime le fond et suit le scroll ; source centrale, conservée. |
| `src/main.jsx` — 10 ; `src/router.js` — 96 | Montage React ; route et historique côté client (état + effet). | Pas de styles embarqués ; App et liens internes. Routage conservé. |
| `src/index.css` — 189 | Base Tailwind, tokens, thème et règles globales. | Styles partagés ; conservation des valeurs et de l’ordre CSS. |
| `src/data/modules.js` — 86 ; `src/data/program.js` — 243 ; `src/data/site.js` — 19 | Données de modules, programme/quiz et navigation institutionnelle ; sans hooks. | Pas de styles ni logique dupliquée notable ; pages et sections. Source académique à préserver. |
| `src/lib/poster.js` — 266 ; `src/lib/theme.js` — 46 | Préparation/cache des posters ; résolution/persistance du thème. | Canvas et ressources asynchrones ; ModulesSection/App et en-tête. Utilise les API navigateur et dépendances existantes. |
| `src/pages/HomePage.jsx` — 23 ; `src/pages/ModulePage.jsx` — 117 ; `src/pages/NotFoundPage.jsx` — 19 | Assemblage des vues et données de route ; sans état local notable. | Dépendent des sections, données et router ; conservées. |
| `src/sections/AdmissionSection.jsx` — 22 ; `CareersSection.jsx` — 29 ; `ContactSection.jsx` — 40 ; `OverviewSection.jsx` — 44 | Contenu de sections institutionnelles ; sans hooks. | JSX/Tailwind cohérent, peu de logique ; conservées. |
| `src/sections/HeroSection.jsx` — 40 ; `FormationSection.jsx` — 90 | Composition du hero et du parcours ; Formation consomme ScrollStack. | Effets visuels délégués aux composants ; conservées. |
| `src/sections/FaqSection.jsx` — 90 | FAQ et taille du Folder ; 1 effet, 1 état et 1 ref. | ResizeObserver avec fallback resize ; Folder comme consommateur graphique. Conservée. |
| `src/sections/ModulesSection.jsx` — 194 | Cartes, focus, fallback et génération différée des posters ; 2 effets, 3 états, refs. | Dépend de FlexCarousel, données et router ; chargement asynchrone isolé dans un hook. |
| `src/components/FlexCarousel.jsx` — 1 365 | Orchestration, WebGL/OGL, images, gestes, clavier, captions et animations ; 3 effets, 4 états et refs. | Shaders et keyframes embarqués ; ModulesSection. Priorité P0, maintenant découpé en modules spécialisés. |
| `src/components/Folder.jsx` — 2 158 | Scène, géométrie, canvas/WebGL, cartes, physique, drag/drop et clavier ; 3 effets, 4 états, env. 10 refs. | Shaders/styles/config mélangés ; FAQ. Priorité P0, maintenant découpé par rendu et cycle de vie. |
| `src/components/GradientASCII.jsx` — 885 | Atlas ASCII, shaders, WebGL, animation, resize et pointeur dans une unité. | Dépend d’OGL WebGL2 ; décoratif au-dessus du contenu. Priorité P0, moteur et shaders colocalisés. |
| `src/components/TechText.jsx` — 1 019 | Layout glyphes, dessin canvas, événements et animation ; 2 effets et refs. | Typographie animée consommée par TechHeading ; priorité P0, layout/dessin/moteur séparés. |
| `src/components/ScrollStack.jsx` — 370 | Mise en page de cartes, mesures scroll, glide, snap et listeners ; 2 effets layout, 5 refs, pas d’état React. | CSS dynamique et calculs mélangés ; Formation. Refactorisé en vue, hook et fonctions utilitaires. |
| `src/components/LineSidebar.jsx` — 265 | Navigation et interpolation rAF ; 2 effets, 3 callbacks et refs, pas d’état React. | Dépendances DOM par item ; `cursor` était mort et le rAF était annulé/réarmé sur chaque mouvement. Corrigé sans changement visuel prévu. |
| `src/components/OrientationQuiz.jsx` — 160 | Questions, score, résultat et localStorage ; 1 effet, 3 états dont un index dérivable. | Résultat restauré avec validation faible ; standalone, non intégré. Scoring pur, état et vues séparés ; T14 reste réservé à la phase 03. |
| `src/components/SectionHeading.jsx` — 11 ; `TechHeading.jsx` — 65 | Titres de section et composition de texte technique ; pas d’état local. | Responsabilités déjà cohésives ; TechHeading réutilise TechText. Conservés. |
| `src/components/layout/SiteHeader.jsx` — 129 ; `SiteFooter.jsx` — 32 | Navigation, progression/état du header ; footer institutionnel statique. | Header possède un état et un rAF de mesure ; pas de responsabilité assez indépendante pour une extraction supplémentaire. |
| `src/components/ModulesSection.jsx` — 1 | Chemin de compatibilité vers la section. | API existante préservée ; aucun rendu propre. |

Les composants de titre, pages, sections statiques, en-tête et pied de page étaient sous le seuil de revue approfondie ou déjà cohésifs. Les styles inline de Folder sont des valeurs de scène et variables CSS dynamiques ; ils n’ont pas été convertis en CSS global.

### État des refactorings de composants

| Composant | Problème initial → responsabilité principale | Validation et limite |
|---|---|---|
| `FlexCarousel` | 1 365 lignes → API conservée ; hôte 49 lignes ; moteur 560 ; interactions, renderer/setup, scène GPU, slots, intro, layout, shaders et CSS colocalisés (module 1 670 lignes, tests inclus). | Build, tests purs, navigation clavier/pointeur et mouvement réduit passants. Pas de profil ni de comparaison visuelle. Moteur >500 lignes justifié par l’état de simulation WebGL/rAF partagé. |
| `Folder` | 2 158 lignes → hôte 463 ; module 2 374 lignes réparti entre moteur (383), animation (247), writer (218), interactions, observer, géométrie, canvas, renderer WebGL, shaders, présentation et constantes. | Build, tests purs et ouverture FAQ clavier/fermeture extérieure passants. Drag/drop et comparaison visuelle restent à vérifier. |
| `GradientASCII` | 885 lignes → hôte 78 ; config, WebGL, shaders et cycle rAF dans un module de 894 lignes. Les handles de programme sont supprimés sans boucle rAF de libération non suivie. | Imports runtime corrigés ; exceptions absentes sur parcours normaux et secours WebGL testé. Pas de profil visuel. |
| `TechText` | 1 019 lignes → composant 467 ; layout glyphes, dessin et utilitaires extraits (module 1 049 lignes). | Build et rendu hôte présents dans les parcours navigateur ; dimensions canvas et comparaison visuelle non profilées. Dessin (340) et composant canvas restent spécialisés mais >300. |
| `ScrollStack` | 370 lignes → vue 67 ; hook 306, carte et fonctions utilitaires colocalisés (module 415 lignes). | Build et débordements responsive passants ; comportement détaillé scroll/snap non comparé visuellement. Le hook reste >300 car il possède un seul cycle de scroll, mesures et cleanup cohérent. |
| `OrientationQuiz` | 160 lignes → orchestration 19 ; état local, question, résultat et score pur séparés (202 lignes avec tests). | Tests unitaires et parcours navigateur complet (score, stockage et reset) passants via fixture isolée. L’intégration produit reste T14, phase 03. |
| `ModulesSection` | 194 lignes mêlant poster asynchrone et rendu → vue 117 et hook de posters 79. | Build et liens du secours WebGL passants ; aucun doublon de données académiques. |
| `LineSidebar` | Calcul `cursor` inutilisé et annulation/recréation du rAF à chaque mouvement. | Calcul supprimé et boucle maintenue ; navigation mobile/responsive passante, sans mesure runtime revendiquée. |

Les fichiers encore au-dessus de 300 lignes sont `useFlexCarouselEngine` (560, simulation WebGL et état partagé), `Folder.jsx` (463, scène visuelle cohérente), `useFolderEngine` (383, moteur physique et cycle de vie), `TechText.jsx` (467, rendu canvas et orchestration) et `TechText/drawing.js` (340, primitives de dessin). `useScrollStack` est à 306 lignes et regroupe un seul cycle de scroll. Ils ont été revus ; leur taille est motivée par ces responsabilités plutôt que par une fragmentation supplémentaire. Les autres fichiers de `src/` n’avaient pas de frontière de responsabilité ou de problème de performance assez démontré pour justifier leur découpage. Aucun code académique n’a été inventé. Les dépendances ajoutées sont des outils de développement : `@playwright/test`, `eslint`, `@eslint/js`, `eslint-plugin-react-hooks` et `globals`.

**Phase 02 — stabilisation technique, tâches déjà listées :** terminer les recettes T03–T07, T10–T12 et T17–T23. T06 dépend d’une confirmation éditoriale ; T20 attend la validation de la palette ; T12/T22 attendent les décisions de pré-rendu et d’hébergement.

**Phase 03 — enrichissements fonctionnels, tâches déjà listées :** T13–T16 et T24–T28. Les autorisations de publication et les règles du quiz restent des prérequis documentés.

## A. Corrections prioritaires

- **HTML :** fermer le lien favicon dans `index.html:14` ; vérifier parsing et préconnects.
- **Navigation :** corriger les ancres depuis les modules, recollecter les sections après navigation, protéger les slugs invalides et traiter les introuvables. Fichiers : `src/App.jsx`, `src/router.js`.
- **Clavier :** utiliser de vrais liens dans `LineSidebar` ; empêcher `FlexCarousel` d’intercepter Entrée sur un lien enfant ; conserver le focus visible.
- **WebGL :** protéger l’initialisation OGL et prévoir un secours HTML et un état d’erreur des posters ; aucune racine vide ni attente infinie.
- **Responsive :** corriger la barre à 768 px, l’accès mobile et la FAQ ouverte à 320 px, sans modifier le desktop.
- **Contenus :** confirmer programme, admission, concours, stages et coordonnées avec des sources datées.

**Recette :** module direct et rafraîchissement, retour vers une ancre, historique, slug invalide, clavier, WebGL indisponible, erreur de poster et FAQ ouverte à 320/390/768/1440 px. Les moteurs concernés restent dans `src/components/` avant extraction.

## B. Performance et SEO

- Différer les moteurs secondaires avant visibilité ; conserver HTML et dimensions réservées.
- Profiler les animations : regrouper événements et mesures, éviter allocations/réveils inutiles, nettoyer ressources et listeners. Ne pas généraliser la mémoïsation sans mesure.
- Préparer les posters hors rendu React, attendre les fontes, réserver leur ratio et inclure contenu/palette dans le cache. Optimiser images et graisses de fontes sans changer leur qualité.
- Pré-rendre l’accueil et les huit modules, puis hydrater le même HTML initial ; déplacer les accès au DOM/canvas dans le navigateur et garder textes/liens utilisables sans JavaScript.
- Ajouter métadonnées par page, canonical, Open Graph, sitemap, robots et vraies 404 ; rendre les modules découvrables sans clic WebGL.
- Compléter mouvement réduit réactif, défilement adapté et recette lecteur d’écran/zoom ; contrôle pause à valider.

Préserver le fond ASCII et les autres effets : aucune suppression ou baisse visible de qualité pour gagner un score. Le fond fixe reste visible après le hero.

Comparer avant/après **sur production**, dans les mêmes conditions : poids JS, tâches longues, fluidité, LCP/INP/CLS et captures. Lighthouse reste un diagnostic de laboratoire. Baseline mesurée avant la Phase 01 : 430,65 kB JS brut / 140,49 kB gzip dans un chunk ; build après Phase 01 : 438,06 kB / 143,45 kB gzip. La comparaison visuelle et le profilage restent à faire.

## C. Identité graphique

Conserver structure, dimensions, espacements, typographie et animations ; préparer uniquement une palette **orange/noir/blanc/gris** inspirée du logo Cadi Ayyad.

- `rapport/images/logo-fst.png` est une référence visuelle, pas une charte certifiant des codes officiels. Palette et usage du logo restent à valider.
- Centraliser dans `src/index.css` : `--color-brand-primary`, `--color-brand-primary-hover`, `--color-background`, `--color-surface`, `--color-text-primary`, `--color-text-secondary`, `--color-border`, `--color-focus`.
- Relier les tokens à Tailwind 4 et transmettre des couleurs résolues aux parseurs canvas/WebGL. Réserver l’orange aux accents ; contrôler texte, boutons et focus sur chaque surface.
- Remplacer violet/vert en conservant structure des dégradés et paramètres des effets ; garder fonds et bordures majoritairement neutres.

**Migration :** centralisation sans recoloration → validation de palette → application progressive → invalidation des posters → captures avant/après aux mêmes dimensions et états. Toute différence de géométrie est une régression.

## D. Roadmap

**D1 :** architecture/routage ; **D2 :** graphisme/performance ; **D3 :** données/contenus ; **D4 :** responsive/accessibilité/qualité. Tous testent et relisent. Identifiants conservés.

| Priorité | Tâche | Responsable | Statut |
|---|---|---|---|
| P0 | T01 — Corriger le HTML du favicon | D1 | Terminé — build |
| P0 | T02 — Fiabiliser routes, ancres et introuvables ; dédupliquer Contact | D1 | Terminé — assertions ciblées |
| P0 | T03 — Corriger clavier et liens du carrousel | D4 + D2 | Terminé — clavier, pointeur et liens testés |
| P0 | T04 — Prévoir les secours WebGL et posters | D2 | Partiel — secours WebGL testé ; panne poster à tester |
| P0 | T05 — Corriger navigation mobile et débordements FAQ | D4 | Partiel — accueil/navigation responsive testés ; FAQ ouverte aux largeurs cibles à vérifier |
| P0 | T06 — Valider contenus et référent éditorial | D3 | À faire |
| P0 | T07 — Ajouter qualité, tests critiques et CI | D4 + D1 | Partiel — lint, unit tests et Playwright disponibles ; CI à ajouter |
| P1 | T08 — Alléger App ; extraire layout et sections | D1 | Terminé — build |
| P1 | T09 — Unifier données et destinations | D3 + D1 | Terminé — assertions ciblées |
| P1 | T19 — Centraliser les tokens sans recoloration | D2 | Implémenté — comparaison visuelle requise |
| P1 | T10 — Différer les moteurs secondaires | D2 | À faire |
| P1 | T11 — Stabiliser génération et cache des posters | D2 | À faire |
| P1 | T20 — Appliquer la palette validée | D2 + D4 | À faire |
| P1 | T21 — Optimiser animations et portée du scroll | D2 | À faire |
| P1 | T23 — Compléter alternatives HTML et accessibilité | D4 | À faire |
| P1 | T12 — Pré-rendre puis hydrater les pages publiques | D1 | À faire |
| P1 | T22 — Compléter SEO et préparer le déploiement statique | D1 + D3 | À faire |
| P2 | T13 — Livrer parcours relié et catalogue filtrable | D3 | À faire |
| P2 | T16 — Enrichir admission, FAQ et contact | D3 + D4 | À faire |
| P2 | T14 — Intégrer OrientationQuiz ; tester scores et stockage | D4 + D3 | À faire |
| P2 | T15 — Publier une galerie de projets réels | D3 + D2 | À faire |
| P2 | T24 — Relier métiers, compétences et modules | D3 | À faire |
| P2 | T25 — Enrichir stages et PFE | D3 + D4 | À faire |
| P3 | T17 — Optimiser fontes/médias ; écarter les démonstrations inutiles | D2 | À faire |
| P3 | T18 — Stabiliser budgets de performance et documentation | D4 + D2 | À faire |
| P3 | T26 — Publier des témoignages consentis | D4 + D3 | À faire |
| P3 | T27 — Ajouter une recherche locale transversale si utile | D1 + D3 | À faire |
| P3 | T28 — Proposer partage, impression et checklist selon l’usage | D4 + D1 | À faire |

**Ordre :** P0 → extractions → données/tokens → chargement/posters/accessibilité → pré-rendu/SEO → fonctionnalités. Palette après centralisation et validation. Un intégrateur annoncé coordonne `App.jsx` et `index.css` ; séparer les PR de structure, couleur et fonctionnalité.

**Acceptation :** build sans diagnostic HTML, tests critiques passants, contenu sourcé et captures contrôlées. Playwright est installé et couvre les parcours critiques ; lint, CI et comparaison visuelle restent à traiter selon T07 et la recette design.

**À valider :** palette/logo, variante mobile, informations institutionnelles, règles du quiz, autorisations des médias, domaine et hébergeur. Aucun déploiement public sans accord.

Références : [fonctionnalités](PROPOSITIONS_FONCTIONNELLES.md) et [architecture cible](ARCHITECTURE_CIBLE.md).
