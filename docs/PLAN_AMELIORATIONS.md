# Plan d’améliorations — IRISI

> Source de suivi des améliorations. Les contenus institutionnels et choix de palette restent à valider en équipe.

## Suivi GitHub — réparation de main après de98d77

La fusion de `9ecd7eb` et `7409843` avait laissé des marqueurs dans Folder, LangToggle, moduleQuizzes, translations, ModulePage et ClubSection. La correction conserve les métadonnées bilingues, les libellés accessibles, les liens du club et la fenêtre modale. Le composant racine gère son ouverture et le module spécialisé gère les questions et le résultat. Comparaison avec `9ecd7eb` réussie après retrait des seuls identifiants ajoutés aux questions et réponses (8 modules × 5 questions × 2 langues).

Statuts locaux selon les critères fournis. Les validations antérieures de la branche restent indiquées pour les parcours non rejoués. Les six anciens fichiers de réexport restent absents. Aucun changement de statut sur GitHub.

| Ticket | Constat et intervention | Vérification | Statut |
|---|---|---|---|
| #12 | La grille mobile et la hauteur minimale du jeu de cartes existaient déjà. Contrôles étendus aux deux langues. | Chromium, deux thèmes, 320, 375, 390, 768, 1024, 1440 et 1920 px | ALREADY RESOLVED |
| #14 | Le quiz existait sans retour. Ajout de la navigation arrière et de la révision des réponses. | Parcours bureau et mobile, scores 4/5 et 5/5, reprise à zéro | FIXED |
| #18 | Le lien localisé ciblait déjà `/#modules`. Le routeur et la marge de défilement sont conservés. | Accès direct, historique et mesure sous l’en-tête fixe | ALREADY RESOLVED |
| #19 | La sélection unique ne conservait pas l’historique. Réponses par identifiant et panneau conservé au changement de langue. | Quiz mobile FR→EN→FR, panneau replié, réponse et résultat | FIXED |
| #20 | Le score cumulatif empêchait les corrections fiables. Retour borné et score dérivé des réponses validées. | Node, étape zéro, modification après résultat et redémarrage | FIXED |
| #21 | Seul SiteHeader fournit les liens. Retrait du rappel inutilisé et de la valeur vide par défaut. | Recherche des appels et smoke de navigation | FIXED |
| #22 | Tous les consommateurs utilisent les modules réels. Six fichiers de compatibilité inutilisés supprimés avec autorisation explicite. | Imports statiques et dynamiques, fixtures et chargement différé vérifiés ; lint, tests Node, build et smoke de production réussis | FIXED |
| #23 | Aucun consommateur de CSC_DATA. Export retiré, contenu traduit et réseaux conservés. | Recherche des références, build et liens du club | FIXED |
| #24 | Le script réintroduit copiait des dimensions obsolètes. Il importe maintenant computeDeckLayout et distingue la grille mobile. | Exécution de node check_card_sizing.js, six formats | FIXED |
| #25 | La cible de aria-controls disparaissait à la fermeture. Dialogue natif persistant, identifiant unique et aria-expanded synchronisé. | Entrée et Espace, cible persistante et radios masquées | FIXED |
| #26 | Couverture limitée au parcours linéaire. Ajout de tests purs et extension des scénarios navigateur. | Node et Playwright ciblés | FIXED |
| #27 | Trois SVG décoratifs exposés. Ajout de aria-hidden et focusable=false. | Trois liens nommés et attributs SVG vérifiés | FIXED |
| #28 | Libellés locaux du sélecteur remplacés par langToggle dans translations.js. | Bascule dans les deux sens et titre anglais | FIXED |
| #29 | Suffixe anglais fixe remplacé par folderName avec nom dynamique. | Dossier FAQ IRISI au clavier et IRISI FAQ folder en anglais | FIXED |
| #30 | Clés issues du texte remplacées par les identifiants des options et les profils uniques du quiz d’orientation. | Node, doublons et unicité des profils, parcours des deux quiz | FIXED |

**Validation de la réparation sur main** — aucun marqueur résiduel, lint et build réussis, 12 fichiers Node (44 tests), 6/6 smoke et 6/6 scénarios Chromium ciblés en production (quiz, langue, navigation). Captures et styles des ancêtres vérifiés à 390 px en développement et à 1440 px en preview. Contrôle Git des espaces réussi. Suite complète, Firefox et WebKit non exécutés.

## Qualité CI — Phase 02

- **Deux niveaux :** `npm run build` puis `npm run test:e2e:smoke` exécutent les cinq tests existants marqués `@smoke` en preview de production (pixels/écran noir, routes/historique, mobile, persistance du thème, secours WebGL et exceptions). `npm run test:e2e` conserve les **68 tests** et les trois projets ; `npx playwright test --list` confirme leur découverte.
- **CI :** push hors `main` : lint, tests Node, build et smoke ; PR vers `main`, push sur `main` et lancement manuel : mêmes contrôles et suite navigateur complète. Concurrence annulant les exécutions obsolètes par événement et branche/PR ; un push et une PR peuvent tous deux produire une exécution, la PR étant le contrôle complet. `IRISI_PREBUILT=1` évite le second build dans le serveur preview CI ; ne l’utiliser qu’après un build valide. Un seul worker reste nécessaire pour limiter la contention WebGL. Le smoke démarre uniquement le serveur preview ; la suite complète garde les serveurs dev et fixture ainsi que les captures et assertions existantes.
- **Whitespace :** `git diff --check` compare la base PR au commit testé ou l’ancien au nouveau commit d’un push ; création de branche et lancement manuel contrôlent le dernier commit. Le contrôle local de l’arbre utilise toujours `git diff --check`.
- **Mesures et limites :** smoke local **5/5 en 41,4 s**, après build ; lint, cinq fichiers Node et 16 tests individuels, build et contrôle du diff réussis. Données hébergées fournies : ancien job **13 min 53 s**, Playwright **13 min 8 s** ; aucune nouvelle durée GitHub n’est revendiquée. Dernière suite complète locale : 55/56 puis correction du délai et 8/8 posters ciblés ; la prochaine exécution GitHub complète doit passer avant fusion. La protection de branche et les checks obligatoires restent à vérifier dans GitHub ; `gh` et `actionlint` ne sont pas disponibles ici. Le commentaire non commité qui désactivait Playwright n’avait aucune raison documentée dans l’historique ; la demande actuelle rétablit explicitement le gate. T06, T19, T20, T23 et les décisions d’hébergement restent ouverts selon le suivi ci-dessous.

## Suivi — Phase 02.6 : curseur personnalisé

Branche `light-mode-colors`, non fusionnée. Le pointeur système est remplacé, sur pointeur fin uniquement, par un **caret de terminal** : un bloc plein de 7 × 15 px et une petite puce inversée portant un glyphe ASCII qui nomme ce que fait la cible sous le curseur (`>` lien, `*` saisie/déplacement, `+` zoom avant, `-` zoom arrière). Aucune dépendance, aucun SVG : le bloc est en CSS et les glyphes sont du texte de la fonte mono déjà chargée.

**D’où viennent les états — décision structurante.** La première implémentation lisait `getComputedStyle(...).cursor`, ce qui est **impossible ici** : le `cursor: none` qui masque le pointeur système est précisément ce que le style calculé renvoie. Les états sont donc lus depuis le contrat que les composants interactifs publient déjà — `data-dragging`, `data-hover="open|close"`, `data-draggable`, `aria-roledescription="carousel"`, plus le `cursor` en ligne de TechText et des fiches de la pochette — puis, à défaut, depuis les liens et boutons. L’ordre de la table compte : un glissement actif prime sur l’affordance de survol du même élément. Conséquence assumée : la table de correspondance est le point unique où le module connaît les conventions d’affordance du site.

**Budget de performance :**

- **Aucune boucle.** L’image d’animation n’est planifiée que par `pointermove` et est annulée dès qu’elle a été consommée : pointeur immobile, aucune frame demandée. Un test navigateur le prouve en comptant les écritures de style sur 800 ms d’inactivité (**0 écriture**).
- Écriture en `transform: translate3d(...)` uniquement, donc aucun recalcul de mise en page, et aucun état React : le composant se rend une seule fois et le moteur écrit dans le DOM.
- `getComputedStyle` n’est jamais lu pendant un déplacement. Les changements d’état liés au glissement arrivent par un `MutationObserver` limité à deux attributs (`data-dragging`, `data-hover`) — événementiel, pas de scrutation.
- Le masquage du pointeur natif n’est appliqué qu’**après** le premier positionnement du caret : si le moteur échoue avant, le curseur système reste intact. Le pointeur est masqué par `[data-custom-cursor="on"]` sur `<html>`.
- Nettoyage complet à la désinscription : sept écouteurs retirés, observateur déconnecté, image d’animation annulée, attribut racine supprimé. Sur `pointerleave`, `blur` et onglet caché, le caret disparaît et l’état revient à `default`.

**Accès et préférences :** le moteur ne s’active que si `(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)`. Tactile, pointeur grossier et mouvement réduit conservent le curseur système ; un test le vérifie.

**Lisibilité :** le bloc porte un halo de la couleur de fond et la puce est inversée (texte sur fond de texte), ce qui garde le caret lisible sur le crème, sur les aplats bruns des boutons et sur le papier blanc de la pochette — vérifié en capture dans les deux thèmes.

**Validation locale :** `npm run lint` sans erreur ; `npm test` 17/17 ; `npm run build` réussi (164 modules, JS 448,07 kB / 146,57 kB gzip) ; `npm run test:e2e` **68/68 en 4,7 min** ; `npm run test:e2e:smoke` 5/5 ; `git diff --check` réussi. Les cinq tests de `tests/e2e/cursor.spec.js` couvrent le remplacement du pointeur et son positionnement exact, le refus en mouvement réduit, la correspondance des états, l’absence d’écriture au repos, et un vrai glissement de la pochette FAQ qui passe bien en `grabbing`.

**Limites :**

- Masquer le pointeur système ignore les réglages système de taille et de contraste du curseur. C’est le prix d’un curseur personnalisé ; le garde-fou est le respect de `prefers-reduced-motion`, pas un équivalent des préférences de curseur (qui n’ont pas de media query standard).
- Les états `grab`/`zoom` du carrousel ne sont pas exercés de bout en bout ici : les posters du carrousel dépendent de fontes distantes et le composant ne se monte pas dans cet environnement. La correspondance est couverte par des cibles de test portant les mêmes attributs, et le glissement de la pochette couvre le cas réel.
- Aucun test Firefox/WebKit : le comportement de `:hover` et des événements pointeur n’y est pas vérifié.

**Fichiers :** `src/components/CustomCursor/CustomCursor.jsx`, `src/components/CustomCursor/useCustomCursor.js`, `src/index.css`, `src/App.jsx`, `playwright.config.js`, `tests/e2e/cursor.spec.js`, `docs/PLAN_AMELIORATIONS.md`.

## Suivi — Phase 02.5 : thème clair prioritaire (palette UCA)

Branche `light-mode-colors`, non fusionnée. Le portfolio passe en **light-mode first** avec la palette UCA fournie : crème `#FDF0D5` et brun profond `#61210F`. Ce lot répond à la demande de thème clair global restée ouverte en Phase 02.4, avec des valeurs fournies au lieu des valeurs provisoires.

**Décisions validées avec l’équipe :**

- **Mode sombre inchangé** : noir + violet conservés tels quels. Les deux modes ne partagent pas la même identité ; c’est un choix explicite, pas un oubli.
- **Première visite en clair**, sans suivre le système. Le contrôle est un **basculement à deux états** clair/sombre : l’option « Système » a été retirée à la fois de l’interface et du store, pour ne pas laisser de préférence morte. Une valeur `system` enregistrée par l’ancien sélecteur retombe sur `light`, ce qui correspond au défaut clair. L’écouteur de préférence système a été supprimé avec elle.
- **Six semestres en six nuances de brun** plutôt que six teintes distinctes : la palette ne contient que deux couleurs, et une série monochrome reste lisible et intentionnelle.

**Architecture :** les valeurs claires vivent désormais dans `@theme` et forment le `:root` de base ; le thème sombre est un bloc de surcharge `:root[data-theme="dark"]`. Une page sans attribut `data-theme` s’affiche donc déjà sur palette : le contenu essentiel ne dépend plus du script de bootstrap. Deux jetons ajoutés : `--color-on-primary` (texte posé sur un aplat de marque) et `--color-marker` (graduations de navigation). `public/theme-init.js` résout une préférence absente, invalide ou illisible vers `light` ; `src/lib/theme.js` et `src/lib/useTheme.js` portent les mêmes valeurs de repli. Aucun moteur graphique ni API publique de composant n’est réécrit.

**Contrôle de thème :** un bouton icône de 40 px remplace le `<select>` natif, qui ressemblait à un widget du navigateur à côté de la navigation personnalisée. Le dessin est un développeur devant un ordinateur, et c’est **l’écran qui porte le mode** (soleil en clair, croissant en sombre) : placer le soleil/lune dans l’écran plutôt qu’en second plan dans la scène est ce qui garde la marque lisible à 26 px. Le SVG est écrit à la main, sans dépendance ; le masque du croissant utilise `useId` pour rester unique. Le bouton porte un nom accessible stable (« Thème sombre »), expose son état par `aria-pressed`, annonce l’action par `title` et accepte Entrée/Espace.

**Contraste mesuré (sur crème) :** texte principal 10,74:1 ; secondaire 9,45:1 ; tertiaire 6,00:1 ; nuances de semestre de 5,32:1 à 10,74:1 ; crème sur brun 10,74:1 (bouton et sélection). Toutes les paires de texte dépassent AA.

**Composants :** `SiteHeader` et `LineSidebar` ne portent plus de couleurs littérales (le sombre conserve exactement `#4a4a4a` via le jeton) ; la variante claire de `Folder` abandonne ses fonds violacés et son focus quasi noir pour des valeurs brunes ; les blancs codés en dur du quiz (`text-white`, `border-white/10`, invisibles sur crème) passent aux jetons `bone`. Sont conservés : le fond ASCII, la composition sombre des posters, la structure, les polices, les dimensions et les animations.

**Conservé tel quel :** `#3d8bff` dans `Folder/geometry.js` est un sentinelle de détection de couleur invalide (il ne peint rien) ; la composition sombre des posters reste inchangée et contraste volontairement sur le crème.

**Validation locale :** `npm run lint` sans erreur ; `npm test` **17/17** ; `npm run build` réussi (162 modules, JS 445,65 kB / 145,86 kB gzip) ; `npm run test:e2e` **58/58 en 3,5 min** (production, développement et interactions) ; `npm run test:e2e:smoke` **5/5 en 15,4 s** ; `git diff --check` réussi. Captures inspectées : accueil à 390 et 1440 px dans les deux thèmes, en-tête à 390 et 1440 px (position du bouton vérifiée), plus des vues rapprochées à DPR 2 du hero, de la formation, de la FAQ, des modules, des métiers et du contact. Les styles calculés ont été vérifiés (`--color-iris` `#61210f`, `--color-on-primary` `#fdf0d5`, `--color-marker` `rgba(97,33,15,0.45)`). Le dessin du bouton a été comparé à taille réelle dans trois variantes avant retenu celui livré.

**Limites :**

- **T20 n’est pas clôturé par cette branche.** La palette a été fournie pour ce lot, mais l’usage institutionnel du logo et la charte restent à approuver. Aucune capture d’écran ne vaut validation d’identité visuelle.
- Le retrait de « Système » est une décision d’interface, pas un oubli : un visiteur dont l’OS est sombre mais qui n’a jamais choisi verra le thème clair, et devra basculer manuellement. Si le suivi automatique redevient souhaité, il faudra le réintroduire dans le store et pas seulement dans le bouton.
- Une mesure intermédiaire a suggéré que le titre de la section Formation ne se dessinait pas en clair. C’était une course autour du chargement des fontes : le délai avant dimensionnement du canvas est identique dans les deux thèmes (≈1,45 s, mesuré sur deux tours). La dépendance réseau aux fontes reste la limite déjà documentée en T11/T18.
- Aucun test Firefox/WebKit, aucun profil GPU, aucune comparaison pixel à pixel des animations. T19 (comparaison visuelle historique) garde son statut.

**Verdict : PASSED WITH DOCUMENTED LIMITATIONS.** Le thème clair prioritaire est livré sur la palette UCA demandée, le sombre est préservé, et l’ensemble des contrôles locaux passe. La validation institutionnelle de la palette (T20) reste ouverte.

**Fichiers :** `src/index.css`, `public/theme-init.js`, `src/lib/theme.js`, `src/lib/theme.test.js`, `src/lib/useTheme.js`, `src/components/layout/SiteHeader.jsx`, `src/components/layout/ThemeToggle.jsx` (remplace `ThemeSelector.jsx`), `src/components/LineSidebar.jsx`, `src/components/Folder/presentation.jsx`, `src/components/OrientationQuiz/QuizQuestion.jsx`, `src/components/OrientationQuiz/QuizResult.jsx`, `playwright.config.js`, `tests/e2e/theme.spec.js`, `design.md`, `docs/PLAN_AMELIORATIONS.md`, `docs/PROPOSITIONS_FONCTIONNELLES.md`.

## Suivi — Phase 02.4 : thèmes globaux

> Constat historique. Les valeurs claires provisoires décrites ci-dessous ont été remplacées par la palette UCA en Phase 02.5, le sélecteur à trois options a été remplacé par un bouton à deux états, et le suivi automatique du système a été retiré avec l’option « Système » : voir la section précédente pour l’état courant. Le socle (bootstrap synchrone, `useSyncExternalStore`, persistance et synchronisation entre onglets) reste celui documenté ici.

L’exigence de thèmes globaux restée ouverte après la vérification 02.3 est implémentée : **clair, sombre et système**, choix conservé dans `localStorage` (`irisi.theme`), restauration au rafraîchissement et après navigation, réaction aux changements système uniquement en mode système. Une valeur absente/invalide revient au système ; si le stockage est refusé, la sélection reste utilisable en mémoire sans promesse de persistance après rechargement. Les événements de stockage synchronisent les onglets.

**Architecture :** `public/theme-init.js`, chargé synchroniquement dans le head avant React et les styles, est l’unique source d’état. Il applique `data-theme` et `color-scheme` avant le premier rendu et expose un store idempotent. `src/lib/useTheme.js` utilise `useSyncExternalStore`, réutilise `resolveTheme()` et ne crée ni provider ni second état. Les abonnements React sont nettoyés à la désinscription ; les deux écouteurs navigateur du store vivent avec le document et ne sont pas réinstallés sous StrictMode. Le sélecteur natif nommé « Thème d’affichage » utilise la flèche système, faute de bibliothèque d’icônes partagée existante. Il conserve la position de la navigation, se place à droite sur grand écran et sous sa rangée sur écran étroit, avec contrôle clavier et focus visible.

**Composants :** App transmet le mode clair et les couleurs au fond ASCII ; TechHeading/TechText réutilisent les settings et le réveil existants. FAQ transmet le mode au Folder existant et conserve le papier blanc. Formation/ScrollStack, footer, hero, liens, bordures, modules et page de module utilisent les tokens. LineSidebar réagit déjà aux variables CSS. Le carrousel reçoit des posters recalculés selon la palette résolue via le hook existant (annulation des anciennes requêtes, cache incluant les couleurs) ; les slots sont actualisés sans remonter le moteur. Aucun moteur graphique ni API publique n’est réécrit. Les noirs/blancs des masques alpha, atlas, ombres et images internes gardent leur rôle graphique ; les posters conservent leur composition sombre et leur texte clair.

**Identité et statut :** le sombre conserve les valeurs précédentes. Le clair reprend le blanc et l’encre `#18181b` déjà présents dans Folder, avec gris de lecture, bordures et nuances de texte accentué provisoires pour le contraste. Cette variante de lecture répond à la demande Phase 02.4 ; elle ne constitue pas une approbation de charte institutionnelle. La structure, les polices, les dimensions et les animations sont conservées. **T20 reste bloqué** (palette/logo institutionnels). T19 conserve sa limite de comparaison historique ; T23 conserve les recettes lecteur d’écran/zoom et la décision pause. Les autres blocages et travaux différés de 02.3 restent inchangés. Aucune donnée académique, dépendance, route, intégration du quiz ou fonctionnalité Phase 03 ajoutée.

**Validation ciblée :** cinq nouveaux tests Node vérifient bootstrap, préférences, stockage refusé, événements système/stockage et désinscription. Sept tests navigateur passent en développement ; deux recettes visuelles ciblées passent aussi en production. Quatre captures représentatives (390/1440 px, clair/sombre) ont été inspectées : contenu peint, navigation et contrôle visibles. La couverture vérifie aussi couleurs calculées, contraste du texte courant, identité des canvas, FAQ, persistance, historique et secours WebGL. Les anciennes régressions pixel sont explicitement exécutées avec préférence système sombre ; les nouvelles recettes couvrent les deux thèmes. Aucune baseline visuelle n’est automatiquement approuvée.

**Validation finale :** lint réussi ; `npm test` : cinq fichiers passants ; `node --test --test-isolation=none` : **16/16 tests individuels**, dont les 11 précédents inchangés ; build réussi (162 modules, JS 444,45 kB / 146,04 kB gzip), script de bootstrap présent dans `dist/` ; `git diff --check` réussi. La suite complète a été exécutée une seule fois : **55/56 passants en 9,8 min**, dont **14/14 nouvelles recettes de thème** (sept en dev et sept en production). Le seul échec était le contrôle de décodage de poster en production, resté en attente de fontes au-delà du délai de sept secondes. Les traces du premier essai et de sa relance isolée montrent des requêtes Google Fonts de 6,3 à 9,4 s. La limite de cette assertion a été portée à 20 s sans supprimer ni modifier les assertions de secours ; la matrice ciblée des posters a ensuite passé **8/8 en 1,2 min** dans les deux modes. Aucun code applicatif n’a changé après le début de la recette complète et celle-ci n’a pas été répétée après la correction du délai : aucun résultat « 56/56 sur une suite complète » n’est revendiqué.

**Verdict : PASSED WITH DOCUMENTED LIMITATIONS.** La fonctionnalité de thèmes globaux est livrée avec valeurs claires provisoires ; T20 reste bloqué. La dépendance réseau des anciennes recettes de posters, la recette Chromium seule, le lecteur d’écran/zoom manuel et la comparaison historique T19 restent des limites explicites. Aucun profil GPU ni équivalence pixel à pixel des animations revendiqué. Les sections 02.3 et leur vérification finale ci-dessous sont des constats historiques antérieurs à cette implémentation.

**Modification concurrente préservée :** pendant cette passe, `.github/workflows/quality.yml` a été modifié hors de cette implémentation pour commenter la commande `npm run test:e2e`. Cette modification n’a pas été écrasée ; la CI n’exécutait donc plus les tests navigateur à ce moment-là. T07 reste partiel, en attente de première validation GitHub. Aucun commit, push, merge ou déploiement effectué.

**Rectification (constatée en Phase 02.6) :** cette étape a depuis été rétablie sous la forme du sous-ensemble rapide `npm run test:e2e:smoke` (commit `2a97a27`). La CI exécute donc bien des tests navigateur ; la phrase ci-dessus décrit l’état de la Phase 02.4, pas l’état courant.

**Fichiers Phase 02.4 (26, hors modification concurrente du workflow) :** `index.html`, `public/theme-init.js`, `src/lib/useTheme.js`, `src/lib/theme.test.js`, `src/App.jsx`, `src/index.css`, `src/components/layout/ThemeSelector.jsx`, `src/components/layout/SiteHeader.jsx`, `src/components/layout/SiteFooter.jsx`, `src/components/TechHeading.jsx`, `src/components/ScrollStack/ScrollStackItem.jsx`, `src/components/FlexCarousel/CarouselFallback.jsx`, `src/pages/ModulePage.jsx`, `src/sections/HeroSection.jsx`, `src/sections/AdmissionSection.jsx`, `src/sections/CareersSection.jsx`, `src/sections/ContactSection.jsx`, `src/sections/FaqSection.jsx`, `src/sections/FormationSection.jsx`, `src/sections/ModulesSection.jsx`, `src/sections/ModulesSection/useModulePosters.js`, `playwright.config.js`, `tests/e2e/theme.spec.js`, `tests/e2e/phase02.spec.js`, `docs/PLAN_AMELIORATIONS.md`, `docs/PROPOSITIONS_FONCTIONNELLES.md`.

## Suivi — Phase 02.3

Audit du 5 décembre 2026, branche `feature/phase-02-improvements`, arbre initial propre, base `b6c5d10`. L’historique disponible contient les résultats Phase 01 ci-dessous ; aucun compte rendu distinct Phase 02.1/02.2 n’est présent. Les statuts suivants proviennent donc du code et des recettes réellement disponibles. Ils précisent la roadmap historique sans réinterpréter les propositions fonctionnelles en nouvelles exigences Phase 02.

| Identifiant | Exigence originale | Classification à l’entrée / décision de cette passe | Dépendance restante |
|---|---|---|---|
| T03 | Corriger clavier et liens du carrousel | Déjà terminé ; conserver les régressions existantes | Aucune |
| T04 | Prévoir les secours WebGL et posters | Implémenté à l’entrée, complété et validé : export canvas, contexte absent, fontes en attente, décodage en échec, secours WebGL | Aucune pour ces scénarios |
| T05 | Corriger navigation mobile et débordements FAQ | Implémenté à l’entrée, corrigé et validé : FAQ ouverte à 320/390/768/1440 px, clavier, bornes et captures | Aucune pour cette recette Chromium |
| T06 | Valider contenus et référent éditorial | Bloqué par confirmation éditoriale | Référent, programme, admission, concours, stages et coordonnées sourcés/datés |
| T07 | Ajouter qualité, tests critiques et CI | Prêt à l’entrée ; workflow GitHub Actions livré, commandes locales passantes, sans publication | Exécution distante après push autorisé |
| T10 | Différer les moteurs secondaires | Réservé à une passe ultérieure de performance selon le périmètre demandé ; observateurs existants conservés | Profil et comparaison visuelle |
| T11 | Stabiliser génération et cache des posters | Réservé pour le volet performance ; fontes attendues, ratio et clé contenu/palette déjà présents ; erreurs fonctionnelles couvertes par T04 | Profil/cache à valider |
| T12 | Pré-rendre puis hydrater les pages publiques | Bloqué par décisions de pré-rendu/hébergement ; hors périmètre de cette passe | Stratégie de génération/hydratation |
| T17 | Optimiser fontes/médias ; écarter les démonstrations inutiles | Réservé à une passe ultérieure de performance | Mesures et autorisations médias |
| T18 | Stabiliser budgets de performance et documentation | Documentation mise à jour ici ; budgets réservés à une passe ultérieure | Baseline et budgets approuvés |
| T19 | Centraliser les tokens sans recoloration | Déjà implémenté, en attente de validation visuelle comparative | Référence avant centralisation ; aucun pixel-diff global revendiqué |
| T20 | Appliquer la palette validée | Bloqué par approbation de palette | Palette/logo ; ce blocage ne constitue pas une implémentation des thèmes globaux |
| T21 | Optimiser animations et portée du scroll | Réservé à une passe ultérieure de performance ; adaptation fonctionnelle au mouvement réduit traitée par T23 | Profil et mesures |
| T22 | Compléter SEO et préparer le déploiement statique | Bloqué par décisions d’hébergement/pré-rendu ; hors périmètre de cette passe | Domaine, base URL, hébergeur, vraies 404 |
| T23 | Compléter alternatives HTML et accessibilité | Prêt à l’entrée ; liens HTML, évitement clavier, focus FAQ et mouvement réduit réactif livrés ; tâche partiellement validée | Recette lecteur d’écran/zoom et décision sur le contrôle pause |

**Acceptation des lots :** T04 conserve les huit destinations canoniques utilisables sans attendre les fontes et après échec canvas/décodage, sans exception runtime. T05 ouvre/ferme la FAQ au clavier aux quatre largeurs sans débordement et avec ancêtres visibles ; ses captures doivent être inspectées. T07 exécute lint, tests Node, build et Playwright dans un workflow sans déploiement. T23 offre un lien d’évitement, des liens HTML hors interaction WebGL et un focus visible ; les moteurs écoutent le changement de préférence de mouvement et nettoient leurs abonnements sans remonter la scène.

**Implémentation :** `ModulesSection` affiche les liens canoniques dès le chargement et en cas d’erreur, avec hauteur naturelle et sans masque ; un `<details>` fournit les mêmes destinations lorsque le carrousel fonctionne. Un échec de décodage bascule le carrousel vers son secours textuel pour les éléments avec destination. Le lien « Aller au contenu » cible le main focalisable. Le focus de la pochette utilise un contour solide. ASCII, TechText, Folder et carrousel actualisent leur préférence de mouvement ; le défilement CSS devient immédiat en mouvement réduit. Aucun contenu académique, dépendance ou route produit ajouté. Le thème global sombre et les variantes locales clair/sombre sont conservés ; aucune palette globale claire n’est inventée.

**Régression visuelle confirmée (T05) :** la capture desktop a montré la pochette ouverte débordant à gauche avec `md:justify-start`, alors que `documentElement.scrollWidth <= innerWidth` passait. La pochette est maintenant centrée dans sa colonne, sans changement des titres, données ou dimensions de scène. La recette contrôle aussi les bornes gauche/droite des fiches rendues, les styles calculés des ancêtres et les pixels des captures. Le premier contrôle du focus a également révélé un contour de style `none` : le style solide est désormais explicite.

**Phase 03 restante :** T13 (parcours/catalogue filtrable), T14 (intégration du quiz après validation des règles et du stockage), T15 (projets autorisés), T16 (admission/FAQ/contact sourcés), T24 (relations pédagogiques), T25 (stages/PFE confirmés), T26 (témoignages consentis), T27 (recherche selon corpus/besoin), T28 (partage/impression/checklist selon usage). Le quiz reste uniquement dans sa fixture de test. Les travaux de performance différés ci-dessus ne sont pas déclarés terminés et ne changent pas silencieusement de phase dans la roadmap.

**Validation finale :** `npm run lint` réussi ; `npm test` : 4 fichiers passants, aucun échec ; `npm run build` réussi (160 modules, JS 443,76 kB / 145,78 kB gzip) ; `npm run test:e2e` : **42/42 passants en 7,9 min**, dont 21 en preview de production, 17 en développement et 4 interactions/fixtures ; `git diff --check` réussi. Les 18 nouveaux scénarios exécutent les mêmes neuf recettes Phase 02 dans les deux modes. Les captures de l’accueil desktop et de la FAQ ouverte aux quatre largeurs ont été inspectées ; les ancêtres calculés et les bornes des fiches sont vérifiés automatiquement. La suite conserve historique, navigation mobile, pixels visibles, secours WebGL, thèmes locaux clair/sombre et exceptions runtime. Les commandes navigateur ont nécessité l’exécution hors sandbox pour démarrer les serveurs locaux.

**Verdict : PASSED WITH DOCUMENTED LIMITATIONS.** Les corrections fonctionnelles éligibles sont livrées et validées. T06/T20/T12/T22 restent bloquées ; T19 attend sa comparaison historique ; T07 attend une exécution GitHub ; T23 reste partiel (lecteur d’écran, zoom réel et décision pause). Aucun test Firefox/WebKit ni profil utilisateur Brave n’a été exécuté pour cette passe. Les tâches de performance exclues et les fonctionnalités Phase 03 restent ouvertes. Aucun commit, push, merge ou déploiement effectué.

**Stabilité de la recette :** la première suite complète à deux workers a terminé à 39/42, avec trois timeouts en développement (captures desktop et lecture de l’opacité de la pochette). La trace de cette dernière montre une requête navigateur dépassant le budget de poll de 7 s. La recette utilise désormais un worker pour les scènes partageant le processus GPU, un budget de 60 s pour les checks visuels et 15 s pour les polls de l’intro. La capture desktop réutilise celle du contrôle pixel au lieu d’en produire une seconde. Les assertions de pixels, d’opacité et de navigation sont conservées. Aucun gain de performance du produit n’est revendiqué.

**Fichiers de cette passe (16) :**

- Produit : `src/App.jsx`, `src/index.css`, `src/sections/ModulesSection.jsx`, `src/sections/FaqSection.jsx`.
- Graphismes/accessibilité : `src/components/FlexCarousel/CarouselFallback.jsx`, `src/components/FlexCarousel/useFlexCarouselEngine.js`, `src/components/Folder/Folder.jsx`, `src/components/Folder/animation.js`, `src/components/Folder/useFolderEngine.js`, `src/components/GradientASCII/useGradientASCIIEngine.js`, `src/components/TechText/TechText.jsx`.
- Qualité/suivi : `.github/workflows/quality.yml`, `playwright.config.js`, `tests/e2e/phase02.spec.js`, `tests/e2e/black-screen.spec.js`, `docs/PLAN_AMELIORATIONS.md`.

### Vérification finale avant publication Git

- **Tests Node :** les mentions « 4/4 » désignent quatre fichiers, contenant **11 tests individuels** (layout carrousel : 4 ; rendu : 1 ; géométrie Folder : 3 ; quiz : 3). Ces quatre fichiers sont inchangés depuis le commit Phase 01 `986b440` ; aucun test n’a été supprimé. Sous Node 24.19.0, `npm test -- --test-reporter=tap` rapporte les quatre fichiers ; `node --test --test-isolation=none --test-reporter=tap` confirme **11/11 tests individuels passants**. Cette précision s’applique aussi aux mentions historiques « 4/4 » ci-dessous.
- **Thèmes globaux demandés en Phase 02.2 : non implémentés.** T19 fournit les tokens CSS et `resolveTheme()` ; Folder possède des variantes locales `light`/`dark` et TechText sait se redessiner après mutation des styles/préférence système. Cela ne fournit ni bascule globale, ni persistance du choix, ni application automatique d’une palette claire au site. `App` conserve `lightMode={false}`, la FAQ `theme="dark"`, et les tokens globaux restent sombres. La recette Playwright des thèmes vérifie uniquement les variantes Folder de la fixture, pas un changement global. L’exigence reste ouverte en Phase 02, indépendamment du blocage de la palette institutionnelle T20 ; elle n’est ni terminée ni transférée en Phase 03.
- **CI :** `.github/workflows/quality.yml` utilise Node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e` et `git diff --check`, conformément aux scripts du dépôt. La première exécution GitHub reste à vérifier ; aucun déploiement n’est configuré.
- **Périmètre :** routes, données académiques, pages et quiz sont inchangés dans le diff Phase 02.3 ; aucun enrichissement Phase 03 n’est intégré. La dernière recette **42/42 Playwright** reste la référence : aucun code applicatif modifié, aucune nouvelle capture ni nouvelle exécution navigateur pendant cette vérification.
- **Publication :** changements prêts à être proposés en Git avec ces limites explicites ; le verdict Phase 02.3 reste **PASSED WITH DOCUMENTED LIMITATIONS**, mais une clôture fonctionnelle complète de Phase 02 ne peut pas inclure les thèmes globaux comme livrés. Cette vérification corrige seulement ce plan et `PROPOSITIONS_FONCTIONNELLES.md`.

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
| P0 | T04 — Prévoir les secours WebGL et posters | D2 | Terminé — pannes/attente et secours WebGL validés en dev et production |
| P0 | T05 — Corriger navigation mobile et débordements FAQ | D4 | Terminé — centrage, focus, captures et bornes vérifiés à 320/390/768/1440 px en dev et production |
| P0 | T06 — Valider contenus et référent éditorial | D3 | Bloqué — confirmation éditoriale |
| P0 | T07 — Ajouter qualité, tests critiques et CI | D4 + D1 | Partiel — workflow présent et smoke navigateur exécuté en CI (`test:e2e:smoke`) ; première exécution GitHub et protection de branche non vérifiées |
| P1 | T08 — Alléger App ; extraire layout et sections | D1 | Terminé — build |
| P1 | T09 — Unifier données et destinations | D3 + D1 | Terminé — assertions ciblées |
| P1 | T19 — Centraliser les tokens sans recoloration | D2 | Implémenté — comparaison visuelle requise |
| P1 | T10 — Différer les moteurs secondaires | D2 | Différé — volet performance exclu de 02.3 |
| P1 | T11 — Stabiliser génération et cache des posters | D2 | Partiel — génération/cache existants ; validation performance différée, pannes fonctionnelles couvertes par T04 |
| P1 | T20 — Appliquer la palette validée | D2 + D4 | Partiel — palette UCA (FDF0D5/61210F) appliquée au thème clair en Phase 02.5 ; approbation institutionnelle, logo et variante sombre toujours à valider |
| P1 | T21 — Optimiser animations et portée du scroll | D2 | Différé — profilage ; mouvement réduit fonctionnel traité par T23 |
| P1 | T23 — Compléter alternatives HTML et accessibilité | D4 | Partiel — liens HTML, évitement, focus et mouvement réduit réactif ; lecteur d’écran/zoom et contrôle pause restent ouverts |
| P1 | T12 — Pré-rendre puis hydrater les pages publiques | D1 | Bloqué — stratégie de pré-rendu/hébergement ; hors périmètre 02.3 |
| P1 | T22 — Compléter SEO et préparer le déploiement statique | D1 + D3 | Bloqué — domaine/hébergement/pré-rendu ; hors périmètre 02.3 |
| P2 | T13 — Livrer parcours relié et catalogue filtrable | D3 | À faire |
| P2 | T16 — Enrichir admission, FAQ et contact | D3 + D4 | À faire |
| P2 | T14 — Intégrer OrientationQuiz ; tester scores et stockage | D4 + D3 | À faire |
| P2 | T15 — Publier une galerie de projets réels | D3 + D2 | À faire |
| P2 | T24 — Relier métiers, compétences et modules | D3 | À faire |
| P2 | T25 — Enrichir stages et PFE | D3 + D4 | À faire |
| P3 | T17 — Optimiser fontes/médias ; écarter les démonstrations inutiles | D2 | Différé — volet performance exclu de 02.3 |
| P3 | T18 — Stabiliser budgets de performance et documentation | D4 + D2 | Partiel — documentation actualisée ; budgets différés |
| P3 | T26 — Publier des témoignages consentis | D4 + D3 | À faire |
| P3 | T27 — Ajouter une recherche locale transversale si utile | D1 + D3 | À faire |
| P3 | T28 — Proposer partage, impression et checklist selon l’usage | D4 + D1 | À faire |

**Ordre :** P0 → extractions → données/tokens → chargement/posters/accessibilité → pré-rendu/SEO → fonctionnalités. Palette après centralisation et validation. Un intégrateur annoncé coordonne `App.jsx` et `index.css` ; séparer les PR de structure, couleur et fonctionnalité.

**Acceptation :** build sans diagnostic HTML, tests critiques passants, contenu sourcé et captures contrôlées. Lint et Playwright sont disponibles ; le workflow CI est configuré mais son exécution distante reste à vérifier. La recette visuelle historique complète et les validations éditoriales restent ouvertes.

**À valider :** palette/logo, variante mobile, informations institutionnelles, règles du quiz, autorisations des médias, domaine et hébergeur. Aucun déploiement public sans accord.

Références : [fonctionnalités](PROPOSITIONS_FONCTIONNELLES.md) et [architecture cible](ARCHITECTURE_CIBLE.md).
