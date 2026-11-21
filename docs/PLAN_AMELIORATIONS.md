# Plan d’améliorations — IRISI

> Travaux proposés, à valider en équipe. Aucune implémentation n’est engagée par cette documentation.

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

Comparer avant/après **sur production**, dans les mêmes conditions : poids JS, tâches longues, fluidité, LCP/INP/CLS et captures. Lighthouse reste un diagnostic de laboratoire. Référence de l’audit, **non remesurée ici** : 430,65 kB JS brut / 140,49 kB gzip dans un chunk.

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
| P0 | T01 — Corriger le HTML du favicon | D1 | À faire |
| P0 | T02 — Fiabiliser routes, ancres et introuvables ; dédupliquer Contact | D1 | À faire |
| P0 | T03 — Corriger clavier et liens du carrousel | D4 + D2 | À faire |
| P0 | T04 — Prévoir les secours WebGL et posters | D2 | À faire |
| P0 | T05 — Corriger navigation mobile et débordements FAQ | D4 | À faire |
| P0 | T06 — Valider contenus et référent éditorial | D3 | À faire |
| P0 | T07 — Ajouter qualité, tests critiques et CI | D4 + D1 | À faire |
| P1 | T08 — Alléger App ; extraire layout et sections | D1 | À faire |
| P1 | T09 — Unifier données et destinations | D3 + D1 | À faire |
| P1 | T19 — Centraliser les tokens sans recoloration | D2 | À faire |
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

**Acceptation :** build sans diagnostic HTML, tests critiques passants, contenu sourcé et captures contrôlées. Dépendances de qualité à approuver ; aucun outil installé ici.

**À valider :** palette/logo, variante mobile, informations institutionnelles, règles du quiz, autorisations des médias, domaine et hébergeur. Aucun déploiement public sans accord.

Références : [fonctionnalités](PROPOSITIONS_FONCTIONNELLES.md) et [architecture cible](ARCHITECTURE_CIBLE.md).
