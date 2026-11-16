Portfolio de la filière **IRISI** — Ingénierie en Réseaux Informatique et Systèmes d'Information, FST Marrakech (Université Cadi Ayyad).

React + Vite + Tailwind CSS v4. Aucun backend : le test d'orientation est calculé dans le navigateur et conservé dans `localStorage`.

## Lancer le projet en local

Prérequis : **Node.js 20.19+ ou 22.12+** (exigence de Vite 7) et npm. Rien d'autre à installer,
aucun backend, aucune base de données, aucune variable d'environnement.

```bash
# 1. récupérer le dépôt
git clone https://github.com/Aniss616/IRISI-Portfolio.git
cd IRISI-Portfolio

# 2. installer les dépendances (React, Vite, Tailwind, ogl)
npm install

# 3. lancer le serveur de développement
npm run dev
```

Le site est alors disponible sur **http://localhost:5173** (le port s'affiche dans le terminal ;
ajouter `-- --port 5199` à la commande pour en changer). Les modifications de `src/` rechargent la
page automatiquement.

Pour vérifier le rendu de production :

```bash
npm run build     # génère dist/
npm run preview   # sert dist/ sur http://localhost:4173
```

`npm run build` doit passer sans erreur ; la sortie pèse environ 380 ko de JS (121 ko gzip) et
29 ko de CSS. `dist/` peut être publié sur n'importe quel hébergeur statique (GitHub Pages,
Netlify, Vercel…), à condition que les URLs inconnues — dont `/modules/<slug>` — soient réécrites
vers `index.html` (comportement par défaut de `vite dev` et `vite preview`).

Les fichiers nécessaires au fonctionnement sont : `index.html`, `package.json`, `vite.config.js`,
`public/`, et `src/`. `node_modules/` et `dist/` ne sont pas versionnés.

## Structure

```
index.html                     polices (Inter, Geist Mono, Geist Pixel) + page hôte
src/App.jsx                    navigation, hero et sections
src/components/GradientASCII.jsx  fond WebGL : champ de glyphes ASCII (forme « horizon »)
src/components/TechText.jsx    titres animés (canvas) — patché pour le multi-ligne
src/components/TechHeading.jsx enveloppe h1/h2 : texte réel en sr-only + titre TechText
src/components/FlexCarousel.jsx  rangée de cartes WebGL (ogl) — patchée (calque enfant + onFocus)
src/components/ModulesSection.jsx  section « Modules à la une » + posters
src/components/OrientationQuiz.jsx  test d'orientation (5 questions -> profil)
src/data/program.js            contenu issu de la brochure (semestres, modules, métiers, FAQ)
src/data/modules.js            les 8 modules à la une (code, semestre, description, thèmes)
src/lib/poster.js              posters des cartes générés en canvas (dégradé + texte baké)
src/pages/ModulePage.jsx       page /modules/<slug>
src/router.js                  routage minimal (history API, sans dépendance)
src/index.css                  tokens de style (palette, échelle typographique, polices)
public/brochure-irisi.pdf      brochure officielle
design.md                      référence de style (Dala)
maquette/                      maquettes (wireframe + référence de mise en page)
```

## Design

Palette de `design.md` : noir pur, un seul violet d'action (`#8052ff`), ambre pour les sur-titres.
Typographie : Inter pour les titres et le corps de texte, **Geist Mono** pour les étiquettes techniques
(nav, boutons, chiffres, liste des modules) et **Geist Pixel** pour les sur-titres et le logo.

La signature visuelle est `GradientASCII` : un fond WebGL plein écran qui rend une forme « horizon »
en glyphes ASCII (`=+xX0S8#@`), colorée par un dégradé vert profond → blanc → violet, avec halo, grain,
révélation à l'introduction et interactions souris (traînée + onde au clic). Il reste à pleine intensité
dans le hero puis s'efface au scroll (opacité 1 → 0,32) pour laisser le texte lisible.

Réglages principaux (`src/App.jsx`) : `shape`, `colors`, `characters`, `cellSize`, `density`,
`gradientOpacity`. Passer `colors={["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]}` pour le rendu bleu
d'origine. Sur pointeur tactile (`pointer: coarse`), `dpr={1}` est passé pour diviser par quatre le
nombre de pixels du champ.

## Titres (TechText)

Les grands titres de chaque section sont rendus par `TechText` (canvas). Trois adaptations :

- **Multi-ligne** : le composant d'origine ne gère qu'une ligne. `text` accepte des `\n`, toutes les
  lignes sont dimensionnées à la même taille et le bloc est centré.
- **Taille responsive sans JS** : la hauteur du canvas vaut `1.45em` par ligne, donc la taille de rendu
  (fit interne sur `height * 0.66`) retombe sur le `font-size` CSS. `TechHeading` passe la taille en
  `clamp(...)` et recale la boîte du titre sur la hauteur d'encre réellement dessinée.
- **Coût au repos** : `sweep={false}` — sans survol, aucune frame n'est calculée (les titres ne
  consomment rien au scroll ni à l'idle). Le survol révèle les contours pointillés, le clic fait
  rebondir la lettre, le glisser déplace la lettre. Tout est désactivé sous
  `prefers-reduced-motion`, et chaque instance est mise en pause hors du viewport
  (`IntersectionObserver`).

Chaque titre garde un `<h1>`/`<h2>` réel avec le texte en `sr-only` : hiérarchie, recherche et
lecteurs d'écran fonctionnent, le canvas est `aria-hidden`.

## Section « Modules à la une »

`ModulesSection` affiche huit cartes (`src/data/modules.js`) dans un `FlexCarousel` (WebGL, via `ogl`)
en preset *Ribbon*, pleine largeur : la section sort du conteneur `max-w-[1280px]` et les cartes sont
coupées par les bords de l'écran, avec un fondu (`mask-image`) plutôt qu'une coupe nette.

Chaque carte est une image générée en canvas par `src/lib/poster.js` : dégradé propre au module
(bord à bord), grille, grain, puis le texte **à l'intérieur** de la carte — code, semestre, index,
nom, description et « Voir le module → ». Deux modules partagent le même gabarit, seules les teintes
changent. Les posters sont mis en cache et attendent le chargement des polices (`document.fonts`).

Interaction : on glisse la rangée (souris, tactile, flèches ← →), on clique une carte pour l'agrandir.
Une fois ouverte, la carte devient un lien : un `<a>` transparent est posé exactement sur sa surface
(`--flex-carousel-card`, exposé par le composant) et mène à `/modules/<slug>`. Échap ou un clic à
côté referme.

Deux réglages diffèrent de la capture d'origine :

- `captureWheel={false}` — la molette reste au scroll de la page au lieu d'être capturée par la
  rangée (sinon impossible de traverser la section à la molette). Une ligne à changer dans
  `ModulesSection.jsx` pour revenir au comportement initial.
- `cardHeight={0.68}` — cartes un peu plus grandes que le 0,52 d'origine.

Coût : c'est un second contexte WebGL, en plus du fond ASCII. Il ne rend des frames qu'au repos
pendant l'intro, puis uniquement pendant une interaction, et il est mis en pause hors du viewport.

## Routes

`/` — page d'accueil (sections `#filiere`, `#formation`, `#modules`, `#metiers`, `#orientation`,
`#admission`, `#contact`). `/modules/<slug>` — page d'un module (description, programme, poster,
module suivant). Le routeur fait ~30 lignes (`src/router.js`) : `pushState` + événement maison, sans
dépendance ; le serveur doit servir `index.html` pour `/modules/*` (c'est le cas de `vite dev` et
`vite preview`).
