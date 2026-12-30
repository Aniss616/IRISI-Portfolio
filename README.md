# Portfolio IRISI — FST Marrakech

Site vitrine de la filière **IRISI** (*Ingénierie en Réseaux Informatique et Systèmes d'Information*) de la FST Marrakech, Université Cadi Ayyad.

Le projet présente la formation, son parcours en six semestres, les huit modules enseignés, les métiers visés, les conditions d'admission et les moyens de contact — dans une interface bilingue **français / anglais**, avec un thème clair et un thème sombre.

![Page d'accueil du portfolio IRISI](rapport/images/hero.png)

## Fonctionnalités

- **Présentation de la filière** : identité, objectifs et vue d'ensemble de la formation.
- **Parcours pédagogique** : progression sur six semestres, avec les enseignements et les stages associés.
- **Catalogue de modules** : carrousel interactif et une page dédiée par module (huit modules), avec descriptions et liens vers les enseignements.
- **Quiz par module** : questions à choix multiples, correction et révision des réponses.
- **Débouchés** : fiches des métiers accessibles après la formation.
- **FAQ** : réponses aux questions fréquentes des candidats et étudiants.
- **Admission, club et contact** : informations pratiques, brochure PDF téléchargeable et coordonnées.
- **Bilingue FR / EN** : bascule instantanée de tous les contenus.
- **Thème clair / sombre** : préférence persistée et appliquée avant le premier rendu ; le thème clair est le thème par défaut.
- **Animations WebGL et curseur personnalisé** : effets visuels réalisés avec OGL, avec secours HTML et respect de `prefers-reduced-motion`.
- **Accessibilité** : navigation clavier, liens réels, focus visible et libellés explicites.

## Aperçu

| Accueil — vue d'ensemble | Parcours en six semestres |
| --- | --- |
| ![Vue d'ensemble de la filière](rapport/images/overview.png) | ![Présentation du programme](rapport/images/programme.png) |

| Catalogue des modules | Page d'un module |
| --- | --- |
| ![Carrousel des modules](rapport/images/modules.png) | ![Détail d'un module](rapport/images/modulepage.png) |

| Quiz d'un module | Débouchés métiers |
| --- | --- |
| ![Quiz de module](rapport/images/quiz.png) | ![Fiches métiers](rapport/images/careers.png) |

| FAQ et pochette interactive | Admission |
| --- | --- |
| ![Questions fréquentes](rapport/images/faq.png) | ![Admission](rapport/images/admission.png) |

| Club étudiant | Contact | Thème clair |
| --- | --- | --- |
| ![Club étudiant](rapport/images/club.png) | ![Contact](rapport/images/contact.png) | ![Thème clair](rapport/images/light.png) |

## Stack technique

- **React 19** avec **Vite 7**
- **JavaScript / JSX** et **Tailwind CSS 4**
- **OGL** pour les scènes WebGL (particules, carrousel, dossier interactif)
- Routeur client personnalisé, sans dépendance externe
- Contenus et traductions locaux (`src/data/`) — aucun backend, aucun CMS
- **Déploiement statique uniquement** : le build produit un dossier `dist/` prêt à être hébergé

## Lancer le projet en local

Prérequis : **Node.js 20.19+ ou 22.12+** (exigence de Vite 7) et npm. Rien d'autre à installer, aucun backend, aucune variable d'environnement.

```bash
git clone https://github.com/Aniss616/IRISI-Portfolio.git
cd IRISI-Portfolio

npm install     # React, Vite, Tailwind, OGL
npm run dev     # http://localhost:5173
```

Pour vérifier le rendu de production :

```bash
npm run build     # génère dist/
npm run preview   # sert dist/ sur http://localhost:4173
```

## Déploiement sur Vercel

Le projet est prêt pour Vercel : `vercel.json` configure le build (`npm run build`), le dossier de sortie (`dist/`) et une réécriture SPA vers `index.html` afin que les routes comme `/fr/` ou `/modules/<slug>` fonctionnent au rechargement direct.

1. Importer le dépôt sur [vercel.com/new](https://vercel.com/new) (ou lancer `npx vercel`).
2. Laisser Vercel détecter Vite — le build et le dossier de sortie sont déjà définis.
3. Déployer : le site est servi en HTTPS statique, sans variable d'environnement.

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Sert le build de production en local |
| `npm run lint` | Analyse ESLint |
| `npm test` | Tests unitaires Node (`node --test`) colocalisés avec le code |
| `npm run test:e2e` | Suite Playwright complète (développement, production, interactions) |
| `npm run test:e2e:smoke` | Sous-ensemble critique de smoke tests de production |
| `npm run test:e2e:ui` | Interface graphique Playwright |

## Organisation du projet

```text
src/
├── pages/            # HomePage, ModulePage, NotFoundPage
├── sections/         # Sections de l'accueil (Hero, Formation, Modules, FAQ…)
├── components/
│   ├── layout/       # SiteHeader, SiteFooter, ThemeToggle, LangToggle
│   ├── FlexCarousel/ # Carrousel des modules (moteur, rendu, shaders)
│   ├── Folder/       # Pochette interactive de la FAQ
│   ├── ModuleQuiz/   # Quiz par module
│   ├── GradientASCII/# Fond animé
│   ├── CustomCursor/ # Curseur personnalisé
│   └── …             # TechText, CardDeal, DotLoader, LineSidebar…
├── data/             # Modules, programme, quiz, traductions, navigation
└── lib/              # Utilitaires partagés (posters, thème, hooks)
tests/e2e/            # Tests navigateur Playwright
docs/                 # Architecture, plan d'améliorations, propositions
```

## Qualité et tests

- **ESLint** pour le lint JavaScript/JSX.
- **Tests unitaires Node** pour la logique pure (calculs de layout, quiz, traductions, routeur).
- **Tests navigateur Playwright** sous `tests/e2e/`, en français et en anglais, sur les thèmes clair et sombre, en développement et en production.

Avant une contribution :

```bash
npm run lint
npm test
npm run build
npm run test:e2e:smoke
```

## Documentation

- [`design.md`](design.md) — référence de style et palette (thème clair UCA, thème sombre d'origine)
- [`docs/ARCHITECTURE_CIBLE.md`](docs/ARCHITECTURE_CIBLE.md) — organisation cible du code
- [`docs/PLAN_AMELIORATIONS.md`](docs/PLAN_AMELIORATIONS.md) — suivi des améliorations et correctifs
- [`docs/PROPOSITIONS_FONCTIONNELLES.md`](docs/PROPOSITIONS_FONCTIONNELLES.md) — périmètre fonctionnel et priorités

> Projet étudiant non officiel. Les informations institutionnelles doivent être vérifiées auprès de la FST Marrakech.
