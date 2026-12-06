# Architecture cible — IRISI

> Organisation proposée, à appliquer progressivement après validation. Les éléments marqués « cible » ne sont pas encore créés.

## Stack et organisation

Conserver **React 19, Vite 7, JavaScript/JSX et Tailwind CSS 4**, ainsi qu’OGL et le routeur personnalisé. Données locales, état local par défaut ; aucun backend, CMS ou gestionnaire d’état global nécessaire.

```text
src/
├── main.jsx                       # entrée ; hydratation après pré-rendu
├── App.jsx                        # composition commune et sélection de page
├── router.js                      # routes, destinations et historique
├── index.css                      # tokens et styles partagés
├── entry-server.jsx               # cible : rendu à la compilation
├── pages/
│   ├── HomePage.jsx               # composition de l’accueil
│   ├── ModulePage.jsx
│   └── NotFoundPage.jsx           # route introuvable
├── components/
│   ├── layout/                    # SiteHeader.jsx, SiteFooter.jsx, ThemeToggle.jsx
│   ├── CustomCursor/              # CustomCursor.jsx + useCustomCursor.js (moteur du curseur)
│   ├── SectionHeading.jsx
│   ├── TechHeading.jsx
│   ├── LineSidebar.jsx
│   ├── TechText/                  # hôte, layout des glyphes, dessin, utilitaires
│   ├── GradientASCII/             # hôte, moteur, shaders, WebGL
│   ├── FlexCarousel/              # hôte, moteur, interactions, rendu, shaders
│   ├── Folder/                    # hôte, moteur, animation, géométrie, rendu
│   ├── HoverExpand.jsx            # bande de cartes qui s’élargissent (parcours)
│   ├── OrientationQuiz/           # existant, à intégrer
│   └── VisualErrorBoundary.jsx    # cible : isoler les erreurs graphiques
├── sections/                      # sections fonctionnelles de l’accueil
│   ├── HeroSection.jsx
│   ├── OverviewSection.jsx
│   ├── FormationSection.jsx       # garde SemesterStack localement
│   ├── ModulesSection.jsx         # carrousel, secours et liens canoniques
│   ├── CareersSection.jsx
│   ├── FaqSection.jsx
│   ├── AdmissionSection.jsx
│   └── ContactSection.jsx
├── data/
│   ├── modules.js                 # catalogue canonique
│   ├── program.js                 # semestres, métiers, admission et FAQ
│   └── site.js                    # navigation et coordonnées
└── lib/
    ├── poster.js                  # génération et cache des posters
    ├── theme.js                   # tokens résolus pour les moteurs
    └── useTheme.js                # abonnement au store de thème
tests/
└── e2e/                           # Playwright : site, thème, curseur, phase 02, interactions
scripts/
└── prerender.mjs                  # cible : génération des pages publiques
```

Créer les nouvelles pages et données de projets, orientation ou diplômés uniquement lors de leur réalisation. Ne pas ajouter de fichiers ou répertoires vides.

Depuis la Phase 01, les moteurs visuels sont découpés en dossiers colocalisés : `TechText.jsx`, `GradientASCII.jsx`, `FlexCarousel.jsx`, `Folder.jsx` et `OrientationQuiz.jsx` restent à la racine de `components/` comme enveloppes de compatibilité, tandis que les sous-modules (hôte, moteur, interactions, rendu, shaders, tests purs) vivent dans le dossier homonyme. La section parcours utilise `HoverExpand.jsx`, remplaçant le `ScrollStack` supprimé.

## Responsabilités et réutilisation

| Dossier | Responsabilité |
|---|---|
| `pages/` | Contenu et composition d’une URL |
| `sections/` | Sections fonctionnelles de l’accueil, sans changement de disposition |
| `components/` | Éléments réellement partagés et moteurs visuels existants |
| `data/` | Informations canoniques, identifiants, sources et dates de vérification |
| `lib/` | Fonctions partagées, posters et résolution des tokens |
| `scripts/` | Génération statique à la compilation |

- Alléger `App` par extraction ; conserver les noms et le comportement des composants existants.
- Réutiliser `SectionHeading`, `TechHeading`, `ModulePage` et les moteurs ; garder `OrientationQuiz` plutôt que créer un second quiz.
- Extraire un composant pour une responsabilité claire ou une structure réellement répétée, jamais pour chaque texte ou balise.
- Définir les modules une seule fois ; semestres et sélection référencent leurs identifiants. Conserver les huit slugs existants ; ne pas fusionner des enseignements sur leur seul libellé.
- Employer props et tableaux de données ; dériver les filtres et index de recherche du catalogue. Aucun composant universel regroupant tous les types de cartes.
- Garder la physique des animations dans les références des moteurs, avec nettoyage des ressources ; fournir un secours HTML en cas d’échec.

## Navigation, rendu et déploiement

- Centraliser les destinations dans le routeur et les entrées de navigation dans `data/site.js` cible. Utiliser de vrais liens ; depuis un module, cibler `/#formation`, pas `#formation`.
- Préserver historique, fragments, ouverture dans un autre onglet et focus. Recollecter les sections après navigation ; protéger les slugs invalides et traiter les routes inconnues.
- Conserver le rendu client pendant les corrections, puis tester le pré-rendu de l’accueil et des huit modules. Hydrater avec React à partir du même HTML initial.
- Déplacer les accès à `window`, `document`, canvas et WebGL hors du rendu de compilation. Garder textes et liens HTML disponibles sans JavaScript ; réserver les dimensions des visuels.
- Prévoir un CDN statique avec HTTPS, cache long des assets empreintés, revalidation du HTML et traitement explicite des routes/404. Domaine, chemin de base et hébergeur restent à choisir.
- Prévoir des previews de PR non indexables et un déploiement après validation ; ne pas utiliser Vite Preview comme serveur de production.

## Conventions d’équipe

- D1 coordonne architecture/routage ; D2 les moteurs/performance ; D3 les données/contenus ; D4 le responsive/accessibilité/qualité. Tous testent et relisent.
- Branches courtes, Conventional Commits et PR ciblées, relues par une autre personne. Séparer extraction, palette et nouvelle fonctionnalité.
- Extraire d’abord les sections ; annoncer un intégrateur temporaire pour `App.jsx` et `index.css` afin d’éviter quatre modifications concurrentes.
- ESLint, Playwright et GitHub Actions sont en place (`eslint.config.js`, `playwright.config.js`, `.github/workflows/quality.yml`) ; les tests Node restent colocalisés et les tests navigateur dans `tests/e2e/`. Prettier n’est pas installé. Ajouter Vitest ou React Testing Library seulement pour des comportements ou règles qui justifient des tests ciblés.
- Vérifier le build, les parcours critiques et les captures avant fusion. Ne pas installer d’outil sans besoin précis.

Les [fonctionnalités](PROPOSITIONS_FONCTIONNELLES.md) définissent le périmètre ; le [plan](PLAN_AMELIORATIONS.md) porte les tâches et la migration de palette.
