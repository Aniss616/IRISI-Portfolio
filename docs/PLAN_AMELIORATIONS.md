# Plan d’améliorations — IRISI-Portfolio

> Plan proposé le 21 novembre 2026, après relecture du dépôt à la révision `8a8345e`. Tous les travaux sont **À faire** et soumis à validation d’équipe. Cette mission crée seulement les trois documents de `docs/` ; elle n’autorise ni implémentation, ni installation, ni migration, ni déploiement.

## 1. Références, périmètre et preuves

- [Propositions fonctionnelles](PROPOSITIONS_FONCTIONNELLES.md) : besoins et propositions F01–F12.
- [Architecture cible](ARCHITECTURE_CIBLE.md) : organisation des fichiers, contrats et déploiement statique.
- Ce document est le registre canonique des tâches T01–T28. Ne pas renuméroter une tâche lorsqu’elle est déplacée dans le calendrier.

### 1.1 Statuts de l’information

| Statut | Signification |
|---|---|
| Existant / relu | Vérifié dans les fichiers pendant la mission documentaire |
| Audit précédent | Résultat de mesure ou de navigateur communiqué dans l’audit initial ; non remesuré ici |
| Proposé | Solution à réaliser après validation, pas une fonctionnalité existante |
| À valider | Choix visuel, éditorial, institutionnel ou d’exploitation non acquis |

La relecture confirme la présence des causes des principaux défauts. Aucun rapport d’audit autonome n’est enregistré dans le dépôt. Les valeurs **430,65 kB de JavaScript brut et 140,49 kB gzip dans un chunk** viennent de l’audit précédent. Son build retournait le code 0 malgré le diagnostic HTML. Ne pas présenter ces chiffres comme une nouvelle mesure, un budget définitivement adopté ou un score de performance.

Aucun build ou benchmark applicatif n’est relancé pour cette mission de documentation. Les vérifications nouvelles portent sur les fichiers, les références, le logo local, les contrastes des propositions et la cohérence documentaire.

### 1.2 Invariants d’acceptation

- Conserver l’accueil, son ordre de sections, les dispositions, proportions, fontes, espacements, transitions et paramètres d’animation validés.
- Conserver `GradientASCII`, `FlexCarousel`, `Folder`, `ScrollStack` et les titres actuels sous leurs noms.
- Traiter la palette comme une évolution séparée. Ne pas profiter de la migration pour modifier les dimensions ou simplifier visiblement les effets.
- Préserver le desktop. Faire approuver les changements nécessaires au mobile, aux états de secours et à l’accessibilité ; l’absence actuelle de navigation mobile n’est pas une référence fonctionnelle à maintenir.
- Aucune donnée institutionnelle, promesse d’emploi, date d’admission ou couleur officielle n’est inventée.
- Aucun backend, système d’authentification, store global ou framework supplémentaire sans nécessité démontrée.

## Partie A — Bugs et fiabilité

Les références de lignes ci-dessous correspondent au dépôt relu ; elles évolueront après extraction. Les chemins sans mention « cible » existent actuellement. Les chemins futurs sont inventoriés dans l’architecture et dans la roadmap.

| Problème et preuve | Cause et fichiers | Impact | Solution technique proposée | Priorité / difficulté / tâche | Critère d’acceptation |
|---|---|---|---|---|---|
| Diagnostic HTML signalé par l’audit, syntaxe toujours présente | `index.html:14` : lien favicon non fermé avant le lien suivant | Parsing incorrect, préconnect `fonts.gstatic.com` absorbé | Fermer le premier `<link>` et séparer les deux balises ; conserver le dessin du favicon | P0 / faible / T01 | Build sans diagnostic de parsing ; DOM contenant les deux préconnects et un favicon valide |
| Navigation depuis une page module | `src/App.jsx:111–126` transmet `#formation` au routeur | Chemin conservé `/modules/:slug#formation`, section absente ; reproduit dans l’audit | Destination canonique `/#formation` ; unifier les destinations et le défilement après montage | P0 / moyenne / T02 | Tous les liens de sections fonctionnent depuis chaque page module |
| Suivi de section périmé et ancres incohérentes | `src/App.jsx:43–76` collecte une fois ; `:184–194` emploie `offsetTop` plutôt que le retrait CSS | Indicateur actif absent/obsolète après retour ; position d’ancre différente au chargement | Recollecter après transition ; harmoniser avec `scroll-margin-top`, sans concurrencer restauration et snap | P0 / moyenne / T02 | Retour module→accueil, rechargement avec fragment et précédent/suivant donnent une position cohérente |
| Routes inconnues et encodage | `src/App.jsx:181` : test du préfixe et `decodeURIComponent` non protégé | Autre chemin affichant l’accueil ; encodage invalide pouvant vider la racine en navigation client | Résolution explicite, décodage protégé, `src/pages/NotFoundPage.jsx` cible ; HTTP 404 traité avec l’hébergement | P0 / moyenne / T02 | Aucun crash sur slug invalide ; message introuvable ; statut public vérifié à T12/T22 |
| Navigation inaccessible au clavier | `src/components/LineSidebar.jsx:166–174` : `<li onClick>` | Tabulation sautant la barre ; observé dans l’audit | Vrais liens avec `href`, focus et `aria-current` sur le lien, styles et graduations conservés | P0 / moyenne / T03 | Chaque destination utilisable par Tab puis Entrée et ouvrable dans un autre onglet |
| Entrée bloquée dans le carrousel | `src/components/FlexCarousel.jsx:1166–1196` : gestionnaire conteneur interceptant le lien enfant | Lien focalisé qui ne s’ouvre pas par Entrée ; reproduit dans l’audit | Ne gérer les raccourcis que pour le carrousel, ignorer liens et autres contrôles enfants | P0 / moyenne / T03 | Flèches/Home/End/Échap fonctionnent ; Entrée active le lien enfant sans refermer la carte |
| Racine vide sans WebGL | `src/components/FlexCarousel.jsx:347` : constructeur OGL non protégé | Audit sans WebGL simulé : exception `Cannot set properties of null (setting 'renderer')`, racine vide | Détection, initialisation protégée, frontière d’erreur graphique et secours HTML ; ne pas englober le contenu entier dans le moteur | P0 / moyenne / T04 | Sans WebGL, site et liens module lisibles ; aucune exception non traitée ni racine vide |
| Échec de posters sans état de secours | `src/components/ModulesSection.jsx:35–55` : `catch` limité à la console | Message de chargement pouvant rester indéfiniment ; pas de liste utilisable | États chargement/prêt/erreur, liste canonique et abandon des travaux différés au démontage | P0 / moyenne / T04 | Erreur de fonte/canvas simulée : aucun chargement infini, lien de chaque module disponible |
| Barre mobile absente et tablette trop large | `src/App.jsx:90–112`, `LineSidebar` : largeurs fixes et `hidden md:flex` | Audit : barre de 792 px dans 768 px ; aucun remplacement à 390/320 px | Adapter la barre ou fournir un accès compact aux mêmes destinations ; option visuelle à faire approuver | P0 / moyenne / T05 | Accès aux sections à 320–1024 px, sans modifier le rendu desktop validé |
| FAQ ouverte débordante | `src/App.jsx:406–425`, `src/components/Folder.jsx:102–134` : géométrie fixe et étalement | Audit : largeur document 348 px pour viewport 320 px | Contraindre la scène interactive ou son placement selon l’espace ; garder la pochette et éviter de masquer des contrôles par un simple overflow global | P0 / moyenne / T05 | Fiches fermées/ouvertes/focalisées utilisables sans défilement horizontal du document |
| Contact dupliqué au footer | `src/App.jsx:511` ajoute Contact déjà présent dans `NAV_ITEMS` | Lien répété et clés React identiques | Source de navigation unique, suppression de l’ajout redondant après validation de l’anomalie visuelle | P0 / faible / T02 | Destination présente une fois, pas de clé dupliquée |
| Contenus non établis par la seule brochure | `src/data/program.js:162`, détails de `src/data/modules.js`, contact dans `src/App.jsx` | Matières de concours, syllabus détaillés et coordonnées potentiellement non approuvés | Sources, dates et statut éditorial ; faire confirmer, reformuler ou retirer une affirmation non vérifiée après arbitrage | P0 / moyenne / T06 | Aucune information présentée comme officielle sans source validée |

Le rafraîchissement d’une page module et l’historique fonctionnaient avec Vite Preview dans l’audit. Cela ne valide pas le futur CDN. Une règle de routes appropriée ou les fichiers pré-rendus restent nécessaires.

## Partie B — Optimisation du rendu

### B.1 Protocole de mesure avant/après

À établir à T07/T18, puis à appliquer aux changements concernés :

1. Mesurer le **build de production**, servi localement pour le laboratoire et sur une preview pour les conditions réseau du CDN. Ne pas comparer un serveur de développement au build optimisé.
2. Enregistrer commit, versions Node/navigateur, machine, viewport, DPR, préférence de mouvement, cache froid/chaud et limitations CPU/réseau identiques.
3. Comparer accueil, entrée directe sur un module, défilement vers le carrousel, ouverture d’un module et FAQ ouverte. Inclure un appareil mobile réel si disponible.
4. Faire au moins trois exécutions comparables pour les temps variables, garder les rapports bruts, médiane et dispersion. Aucun résultat n’est garanti avant mesure.
5. Relever octets JS initiaux bruts/gzip, requêtes, chunks différés, longueurs des tâches principales, mémoire indicative et coût des interactions. Les compteurs d’appels WebGL ne sont pas des FPS.
6. Contrôler LCP, CLS et les interactions avec les outils navigateur ; Lighthouse fournit une mesure de laboratoire et des diagnostics, pas un INP terrain représentatif. Le texte dessiné en canvas peut être mal représenté par le seul élément LCP : examiner aussi le moment où le titre est effectivement lisible.
7. Comparer les captures aux mêmes dimensions, fontes prêtes, même position et état d’animation. Pour le bruit procédural, utiliser une horloge/graine contrôlée en test, sans modifier le rendu de production.
8. Après publication et trafic suffisant, examiner le 75e percentile terrain, segmenté mobile/desktop. Cibles usuelles : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 ; **ce sont des objectifs, pas des résultats du projet**. [Référence web.dev](https://web.dev/articles/vitals).

Un changement n’est accepté que si son gain est constaté sans régression fonctionnelle, visuelle ou d’accessibilité. Un score global ne remplace pas cette décision.

### B.2 Optimisations concrètes

| Axe | Existant et problème à traiter | Proposition et fichiers | Mesures avant/après | Tâches |
|---|---|---|---|---|
| JavaScript initial | Imports statiques des moteurs ; chunk unique dans l’audit | Différer les sections graphiques secondaires avec import dynamique ; conserver HTML et dimensions. `App`, `ModulesSection`, `Folder`, `FlexCarousel` | Octets et requêtes avant interaction, waterfall et moment d’apparition ; vérifier que le découpage n’est pas seulement un transfert chargé immédiatement | T08, T10 |
| Déclenchement des moteurs | Posters déjà différés à 800 px, moteur et OGL néanmoins importés dès le départ | Séparer chargement du code, préparation des posters et démarrage graphique ; précharger avant visibilité avec marge mesurée | Entrée dans la section, latence du premier dessin, nombre d’initialisations et absence de flash vide | T10 |
| Fond ASCII | DPR 1 tactile/1,5 sinon, champ à demi-résolution, halo au quart, cinq passes avec glow, suspension onglet masqué | Conserver ces paramètres ; regrouper les événements pointeur, mémoriser les lectures géométriques utiles, éviter les redimensionnements inutiles, traiter le contexte perdu. `GradientASCII`, composition dans `App` | Profil CPU/GPU, tâches longues, allocations, comparaison aux mêmes temps et dimensions | T21 |
| Autres animations | `TechText`, `Folder`, `FlexCarousel` disposent déjà de boucles à la demande dans certains états | Corriger les réveils superflus seulement après profil ; aucun moteur partagé universel. Libérer textures/listeners après démontage | Traces au repos, hors viewport, après aller-retour et reprise d’onglet ; stabilité mémoire indicative | T21 |
| Re-renders | Suivi du scroll déjà isolé dans `LineNav` et regroupé en rAF | Préserver cette isolation après extraction ; références pour la physique, état React pour le résultat visible ; mémoriser seulement une dérivation réellement coûteuse | React Profiler en comparaison contrôlée, commits par interaction et temps de calcul | T08, T21 |
| Scroll et snap | `ScrollStack` écoute `wheel` sur window en mode flux | Mesures groupées avant écritures ; limiter l’interception à la zone utile et respecter scroll imbriqué/zoom/navigation. Pas de suppression de l’effet | Traces de layout, comportement trackpad/tactile, ancre et zoom avant/après | T21, T23 |
| Posters | Génération 720 × 960, cache et temps morts existants ; appel direct dans le rendu de ModulePage | Sortir la préparation du rendu, attendre les fontes, annuler les travaux devenus inutiles, clé incluant contenu/index/palette/polices. `poster.js`, `ModulePage`, `ModulesSection` | Durée par poster, tâches longues, mémoire, répétition d’une visite et comparaison des images | T11 |
| Posters à la compilation | Coût de dessin/encodage répété sur les nouveaux appareils | Étudier plus tard des assets préproduits avec les mêmes dimensions, fontes et composition ; pas de générateur à ajouter sans gain mesuré | Coût client évité, poids réseau ajouté, qualité et cache | T17, T18 |
| Chargements inutiles | Démonstrations par défaut incluses ; quiz non importé déjà exclu | Ne pas charger des données de pages futures globalement ; nettoyer les démonstrations après vérification de tous les usages | Inventaire de bundle, requêtes et taille gzip ; aucun objectif de retrait d’OGL tant qu’il sert | T10, T17 |
| Polices | Google Fonts ; préconnect cassé ; graisse Inter 300 utilisée mais non explicitement demandée | Corriger d’abord T01, vérifier les fontes réellement sélectionnées ; étudier auto-hébergement WOFF2 avec licence, couverture française/arabe utile et mêmes métriques | Requêtes, octets, temps de disponibilité, redessins des titres, CLS et captures | T01, T17 |
| Images | Posters procéduraux ; futurs projets avec médias non disponibles | Ratio/width/height, décodage asynchrone, lazy loading sous la ligne de flottaison, variantes responsives adaptées. Ne pas lazy-loader une image critique sans mesure | Octets par écran, temps d’affichage, CLS et qualité aux DPR testés | T11, T15, T17 |
| Stabilité et interactions | Hauteurs de titres et de carrousel déjà réservées en partie | Conserver les boîtes de layout pendant import, secours et dessin ; éviter une longue tâche au clic | CLS, tâche au clic, trace d’interaction et apparition réelle du contenu | T10–T12, T21 |

**Interdictions de principe pour gagner un score :** supprimer le fond, changer les glyphes ou leur densité, baisser visiblement le DPR, retirer halo/grain, modifier les ressorts ou arrêter l’animation simplement après le hero. Le fond est fixe et reste visible sous les autres sections ; son observateur ne signifie donc pas qu’il devient hors écran. Un mode statique demandé par l’utilisateur ou par `prefers-reduced-motion` constitue un état d’accessibilité distinct, pas une dégradation silencieuse.

## Partie C — Migration graphique vers l’identité Cadi Ayyad

### C.1 Palette actuelle et endroits concernés

| Usage actuel | Valeur observée | Emplacement existant |
|---|---|---|
| Fond, texte principal | `#000000`, `#FFFFFF` | `src/index.css:5–6` |
| Textes secondaires | `#9A9A9A`, `#BDBDBD` | `src/index.css:7–8` |
| Accent violet | `#8052FF`, hover `#6D3FF2` | `src/index.css:9`, `:115`, props de `App` et `TechHeading` |
| Ambre et vert | `#FFB829`, `#15846E` | `src/index.css:10–11`, fond et données |
| Teintes complémentaires | `#6F8DFF`, `#2FAE8C`, `#A06BFF` | `src/data/program.js` |
| Surfaces et blancs translucides | `#1B1B1F`, plusieurs `rgba` et `white/10` | `ScrollStack`, classes des sections et composants graphiques |
| Couleur de poster spécifique | `#C9B8FF` et paires de couleurs | `src/lib/poster.js`, `src/data/modules.js` |
| Favicon violet | `%238052ff` | `index.html:14` |

Un remplacement global de chaînes serait insuffisant : couleurs des données, canvas, SVG encodé et shaders ont des chemins différents. Les couleurs par défaut de démonstration ne sont pas toutes visibles dans le site actuel.

### C.2 Source et fiabilité de l’orange

**Ressource locale inspectée :** `rapport/images/logo-fst.png`, 1369 × 475, combinant le signe de l’Université Cadi Ayyad et le nom de la FST. Un comptage des pixels orangés RGB de l’image donne comme valeur dominante **(164, 82, 25), soit `#A45219`**, avec des variantes proches dues au raster et à l’anticrénelage. C’est une mesure de cette image, **pas un code HEX institutionnel certifié**.

Le commentaire de `rapport/Rapport_Preliminaire_IRISI.tex:125` attribue le logo de repli à une brochure ; il ne constitue pas une charte normative ni une preuve de provenance complète. Les fichiers séparés de logos mentionnés dans la branche conditionnelle du document ne sont pas présents dans le dépôt.

Une [page institutionnelle de l’ENSA Marrakech](https://ensa-marrakech.uca.ma/archives/prolongement-de-lappel-a-participation-au-challenge-meilleur-logo-uca-a-40-ans/) mentionne la charte UCA et un lien de consultation. Le lien ZIP `https://ensa-marrakech.uca.ma/divers/Charte_graphique.zip` a renvoyé **404** lors de la consultation du 21 novembre 2026. Cette référence confirme l’existence d’une charte, pas ses codes actuels. Aucun catalogue de logos tiers n’est retenu comme source normative.

**Décision proposée :** utiliser l’échantillon local comme base d’une palette de travail orange/noir/blanc. La palette entière reste **provisoire et non officielle** jusqu’à réception de la charte ou validation écrite par le référent compétent. Ne pas recolorer le logo institutionnel lui-même ; obtenir un fichier et des conditions d’usage adaptés au fond sombre.

### C.3 Palette de travail proposée

| Token sémantique | Valeur de travail | Provenance / rôle |
|---|---|---|
| `--color-brand-primary` | `#A45219` | Échantillon raster local ; fond des actions principales, non certifié |
| `--color-brand-primary-hover` | `#8F4413` | Variante de travail plus sombre, non officielle |
| `--color-brand-text` | `#F0AA72` | Variante claire de travail pour texte accentué sur fond sombre, non officielle |
| `--color-background` | `#000000` | Fond actuel conservé |
| `--color-surface` | `#1B1B1F` | Graphite actuel des cartes conservé |
| `--color-text-primary` | `#FFFFFF` | Texte actuel conservé |
| `--color-text-secondary` | `#BDBDBD` | Texte secondaire actuel conservé |
| `--color-text-muted` | `#9A9A9A` | Libellés secondaires actuels ; vérifier les opacités appliquées |
| `--color-border` | `rgb(255 255 255 / 0.1)` | Bordure secondaire existante ; pas une couleur de marque |
| `--color-focus` | `#F0AA72` | Focus de travail ; adapter à la surface sans masquer l’indicateur blanc utile |

Les variantes de lumière et d’ombre des semestres et posters sont dérivées de ces tokens, pas déclarées comme des couleurs officielles supplémentaires. Garder des noms de rôle ou de variante plutôt que de conserver des noms « iris » ou « verdant » pour des valeurs orange.

### C.4 Tokens CSS et Tailwind CSS 4

Exemple **documentaire à implémenter seulement après validation**, dans le fichier existant `src/index.css` :

```css
@import "tailwindcss";

/* Palette de travail NON OFFICIELLE. Remplacer seulement après validation. */
:root {
  --color-brand-primary: #a45219;
  --color-brand-primary-hover: #8f4413;
  --color-brand-text: #f0aa72;
  --color-background: #000000;
  --color-surface: #1b1b1f;
  --color-text-primary: #ffffff;
  --color-text-secondary: #bdbdbd;
  --color-text-muted: #9a9a9a;
  --color-border: rgb(255 255 255 / 0.1);
  --color-focus: #f0aa72;
}

@theme inline {
  --color-brand: var(--color-brand-primary);
  --color-brand-hover: var(--color-brand-primary-hover);
  --color-brand-ink: var(--color-brand-text);
  --color-page: var(--color-background);
  --color-panel: var(--color-surface);
  --color-ink: var(--color-text-primary);
  --color-muted: var(--color-text-secondary);
  --color-subtle: var(--color-text-muted);
  --color-line: var(--color-border);
  --color-ring: var(--color-focus);
}
```

Ces alias permettent par exemple `bg-brand`, `hover:bg-brand-hover`, `text-brand-ink`, `bg-page`, `border-line` et `outline-ring`. Garder les tokens de fontes, dimensions et rayons existants. Éviter de redéfinir une variable par une référence à elle-même. La syntaxe `@theme inline` pour référencer d’autres variables est documentée par [Tailwind CSS](https://tailwindcss.com/docs/theme#referencing-other-variables).

Le fichier cible `src/lib/theme.js` fournit une résolution partagée pour les moteurs : couleurs CSS calculées puis normalisées en valeurs acceptées par leurs parseurs. `poster.js` attend actuellement des HEX ; il ne sait pas interpréter une chaîne `var(...)`. Lire les tokens au montage/changement explicite, pas à chaque frame. Un cache doit inclure la révision de palette pour éviter de conserver des posters violets après migration.

### C.5 Mapping par rôle

| Ancien usage | Nouveau rôle proposé | Règle de migration |
|---|---|---|
| Violet de bouton / hover | `brand-primary` / `brand-primary-hover` | Conserver texte blanc, forme, padding et transition ; vérifier tous les états |
| Violet de petit texte | `brand-text` | Ne pas remplacer par l’orange brun si le contraste devient insuffisant |
| Ambre des libellés | `brand-text` ou blanc selon hiérarchie validée | Maintenir le rôle d’accent sans multiplier les surfaces orange |
| Vert/violet du champ ASCII | Deux tons chauds dérivés + blancs/gris conservés | Même nombre et ordre des points de palette, mêmes paramètres et structure d’interpolation |
| Teintes des six semestres | Variantes chaudes et neutres centralisées | Conserver l’identification par numéro et titre ; la couleur seule ne distingue pas les semestres |
| Paires `module.colors` | Paires de tokens résolus par variante visuelle | Préserver orientations, positions des stops et gabarit des posters |
| `#C9B8FF` du texte poster | Accent clair dérivé | Contrôle de contraste après encodage JPEG et affichage à taille réelle |
| Bordures blanches translucides | `border` neutre conservé | Pas de contour orange partout ; accent réservé au focus et à l’état utile |
| Accent des titres TechText et de Folder | Tokens de marque résolus | Garder mouvement, ressorts et profondeur ; adapter seulement la couleur |
| Favicon violet encodé | Couleur issue de la référence validée | Synchronisation contrôlée avec les tokens ; ne pas supposer une résolution CSS dans la data URL |

**Navigation :** conserver les graduations, la disposition et le niveau de contraste. L’état actif peut recevoir l’accent approuvé sans rendre tous les liens orange ; `aria-current` et le focus portent l’information accessible.

**Effets lumineux et dégradés :** conserver temps, géométrie, alpha, blur, glow, grain, densité et interactions. La même valeur RGB remplacée par une autre n’assure pas la même luminosité perçue ; ajuster les variantes chromatiques dans les seuls tokens si nécessaire, avec contrôle visuel. Ne pas compenser en modifiant arbitrairement l’intensité ou la mécanique des animations.

### C.6 Lisibilité et contrastes

Calculs sur aplats sRGB des valeurs de travail, réalisés pour cette documentation :

| Paire | Ratio approximatif | Conséquence |
|---|---:|---|
| Blanc sur `#A45219` | 5,53:1 | Compatible avec texte de bouton courant sur aplat |
| Blanc sur `#8F4413` | 6,99:1 | Hover à vérifier également en contexte |
| `#A45219` sur noir | 3,80:1 | Insuffisant pour petit texte informatif à 4,5:1 |
| `#A45219` sur graphite | 3,11:1 | Ne pas utiliser comme petit texte informatif |
| `#F0AA72` sur noir | 10,70:1 | Variante claire pertinente pour texte accentué |
| `#F0AA72` sur graphite | 8,75:1 | Variante claire pertinente sur cartes |
| `#BDBDBD` sur graphite | 9,14:1 | Texte secondaire lisible sur aplat |

Les seuils de référence sont 4,5:1 pour le texte courant et 3:1 pour le grand texte, avec les exceptions définies par le [W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Les valeurs ci-dessus ne certifient ni les textes translucides, ni les dégradés, ni le fond animé, ni tous les états de focus. Contrôler en situation normale, survol, focus et mouvement réduit. Ne pas confondre contraste du logo et contraste des commandes.

### C.7 Méthode progressive

1. **Référence avant changement :** capturer accueil, module, pile, carrousel focalisé et FAQ ouverte aux mêmes viewports ; documenter fontes, DPR et temps d’animation.
2. **T19 — centralisation sans recoloration :** ajouter les rôles sémantiques et le pont JS avec les valeurs actuelles. Comparaisons visuelles identiques, aucune modification de géométrie.
3. **Validation de la référence :** obtenir charte ou accord sur la palette de travail et sur l’usage du logo. La valeur échantillonnée ne devient pas « officielle » par vote interne.
4. **T20 — migration chromatique :** appliquer d’abord textes/actions/navigation, puis titres et pochette, puis semestres/posters/fond. Une PR par famille, avec la même source de tokens.
5. **Contrôle :** captures avant/après aux dimensions identiques, contraste, états clavier, absence de déplacement des éléments et animation conservée. Invalider les caches d’images.
6. **Validation collective :** D2 conduit la migration, D4 vérifie la lisibilité, D1 l’intégration, D3 les usages institutionnels. Publier uniquement après validation de la palette et de la plateforme.

## Partie D — SEO

| Sujet | Action proposée | Validation | Tâches |
|---|---|---|---|
| Métadonnées | Titre et description propres à l’accueil et à chaque module ; données éditoriales sans surpromesse | Inspecter HTML initial et après navigation client ; pas de doublons résiduels | T12, T22 |
| Structure HTML | Un h1 utile par page, titres ordonnés, landmarks et listes ; texte visible de secours pour canvas | JavaScript désactivé, lecteur d’écran et DOM | T23, T12 |
| URLs | Slugs stables, canonical absolu de chaque page, politique de slash et base cohérente | Accès direct, rechargement, redirections et statut 404 | T02, T12, T22 |
| Pré-rendu | Accueil et huit modules d’abord ; étendre aux nouvelles pages publiées | HTML contenant descriptions et liens avant JavaScript, aucune erreur d’hydratation | T12 |
| Sitemap | Générer `dist/sitemap.xml` depuis le manifeste de routes publiées ; ne pas saisir une seconde liste | XML valide, URLs absolues, aucune ancre/preview/route vide, dates réelles si disponibles | T22 |
| Robots | Fichier cible `public/robots.txt` adapté à l’environnement et lien sitemap | Bon type MIME, absence de réponse HTML de fallback ; ressources utiles non bloquées | T22 |
| Open Graph | Titre, description, URL et média partageable validé ; métadonnées dans l’HTML pré-rendu | Vérification du HTML et des liens absolus ; pas de capture fictive | T22 |
| Liens internes | Liens HTML vers les huit modules indépendamment d’un clic WebGL ; catalogue à T13 | Parcours explorables sans interaction graphique | T04, T12, T13 |
| Chargement | Pré-rendu, chunks et fontes maîtrisés | Mesures de la partie B ; aucun score promis | T10–T12, T17 |
| Previews et erreurs | Preview en noindex, canonical de production cohérent ; vrai traitement 404 | Vérification HTTP sur la plateforme retenue | T12, T22 |

L’absence actuelle de `robots.txt` n’est pas en soi une interdiction d’indexation. Google sait rendre JavaScript, mais les contenus et liens ne doivent pas dépendre d’un geste dans un canvas. [Principes SEO JavaScript de Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

Ne pas ajouter de données structurées institutionnelles ou de FAQ uniquement pour espérer un résultat enrichi : elles doivent correspondre au contenu approuvé et aux conditions applicables. Aucun domaine de production n’est supposé ici.

## Partie E — Accessibilité et responsive

| Axe | Traitement et garde-fou | Recette |
|---|---|---|
| Clavier | Liens natifs, séquence de tabulation utile, raccourcis limités au carrousel, aucune action essentielle par drag uniquement | Tab/Shift+Tab, Entrée/Espace, flèches et Échap ; sortie des zones sans piège |
| Mobile | Variante de navigation approuvée ; conserver le desktop et ses dimensions | 320, 360, 390, 640, 768, 820, 1024 et 1440 px ; tester aussi les seuils avant/après breakpoint |
| Focus | Visible sur toutes les commandes ; focus après changement de page, restauration après fermeture | Vérifier masquage sous header, ordre, visibilité et absence de focus sur éléments cachés |
| Contenus graphiques | Titres et modules en HTML ; secours visuel en cas d’échec ; pas d’annonces doublées | Sans JavaScript, sans WebGL, WebGL1 seulement et contexte perdu |
| Mouvement réduit | CSS sans smooth scroll, effets non essentiels statiques ou adaptés, préférence réactive | Préférence avant chargement puis changement en session ; contenu et interactions accessibles |
| Animation continue | Examiner un contrôle pause accessible sans modifier l’état normal ; emplacement à approuver | Pause/reprise au clavier ; ne pas considérer prefers-reduced-motion comme preuve automatique de conformité |
| Contrastes | Tokens adaptés aux surfaces ; couleur jamais seule porteuse du sens | Textes, numéros, boutons, focus, opacités et fond animé ; partie C |
| Lecteurs d’écran | Libellés français, region du carrousel nommée, annonces utiles ; revoir boutons imbriqués de Folder | NVDA/Firefox ou VoiceOver/Safari selon matériel disponible ; consigner les limites |
| Débordements | Corriger les géométries, pas un `overflow-x:hidden` global dissimulant les erreurs | FAQ ouverte/focalisée, pile complète, carrousel et contenu long à chaque petite largeur |
| Zoom et tactile | Préserver zoom et scroll natifs, cibles actionnables ; ne pas bloquer pinch-to-zoom | Zoom 200–400 %, paysage, tactile physique et scroll imbriqué |

Les corrections P0 sont T03–T05. La couverture plus large, le mouvement réduit et les alternatives pré-rendues relèvent de T23. Aucun certificat WCAG ni conformité complète n’est revendiqué avant recette.

## Partie F — Qualité et tests

### F.1 Outils proportionnés

| Outil proposé | Besoin précis | Moment et limite |
|---|---|---|
| ESLint | JSX, imports inutiles, règles React et hooks | T07 ; pas de migration ni réglage TypeScript imposé |
| Prettier | Style de code stable entre quatre personnes | T07 ; vérification, puis formatage limité aux fichiers touchés pour éviter les conflits |
| Playwright | Navigation réelle, clavier, fallback WebGL, responsive et hydratation | T07 ; serveur issu du build de production, pas seulement Vite dev |
| Vitest | Fonctions de recherche, résolution de route, intégrité des données et scores | Seulement si ces tests sont ajoutés à T09/T13/T14 ; ne pas installer pour tester des constantes sans risque |
| React Testing Library | Interaction et annonces du quiz ou des filtres | Avec Vitest si ces comportements justifient une recette de composant ; pas de seconde suite E2E |
| GitHub Actions | Contrôles reproductibles à chaque PR | T07 ; permissions minimales, aucun déploiement public sans décision séparée |
| Lighthouse | Diagnostics de production et comparaison contrôlée | T18 ou contrôle manuel plus tôt ; pas de seuil global arbitraire ni confusion avec les données terrain |

Ces outils ne sont pas installés dans le dépôt relu et ne le seront pas pendant cette mission. Pas de Storybook, serveur de test distant, outil de snapshots supplémentaire ou moteur de recherche à ajouter par défaut.

### F.2 Scénarios prioritaires

1. Build et HTML valides ; un simple code de sortie 0 ne suffit pas si le diagnostic de parsing persiste.
2. Accueil → module → ancre de formation ; accès module direct puis rafraîchissement ; précédent/suivant ; fragment initial ; route absente et encodage invalide.
3. Navigation par Tab et activation des liens ; flèches du carrousel ; Entrée sur son lien enfant ; FAQ Entrée/Échap.
4. WebGL indisponible, WebGL1 seul et erreur de poster : site lisible, aucune racine vide ni chargement infini.
5. Header tablette/mobile et FAQ ouverte à 320 px ; vérifier les contrôles visibles, pas seulement `scrollWidth`.
6. Identifiants uniques, références de semestres/métiers résolues, huit slugs préservés ; aucun lien de projet non publié.
7. Quiz : aller/retour, égalités selon règle approuvée, recommencement, stockage refusé ou mal formé, résultat annoncé.
8. Pré-rendu : texte et liens sans JavaScript, métadonnées par route, absence d’accès serveur à `window` et d’erreur d’hydratation.

Ne pas écrire de test qui duplique le JSX ou impose une implémentation interne de ressort. Les captures sont prises sur des états contrôlés ; une animation procédurale non stabilisée ne doit pas rendre les tests aléatoires.

### F.3 CI proposée

Fichier cible `.github/workflows/ci.yml` : checkout, Node compatible fixé, `npm ci`, lint, contrôle de formatage, tests unitaires/composants s’ils existent, build, vérification HTML/route et tests E2E sur production. Les noms de scripts futurs seront définis à T07 ; seul `build` existe déjà.

Conserver les rapports de test et captures d’échec comme artefacts de CI. Les mesures Lighthouse peuvent commencer en information non bloquante ; fixer des budgets seulement après une référence reproductible et un accord d’équipe. Prévoir une preview par PR si le fournisseur le permet ; la publication publique reste une autorisation distincte.

## Partie G — Roadmap canonique

### G.1 Responsables et conventions

- **D1 :** architecture, routage et intégration.
- **D2 :** composants graphiques, animations et performance.
- **D3 :** données pédagogiques, modules et contenu fonctionnel.
- **D4 :** responsive, accessibilité, tests et qualité.

Chaque responsable coordonne une tâche avec au moins une revue extérieure. Tous participent aux tests et à la validation visuelle. Les références de tâches sont stables ; les chemins marqués « cible » désignent des créations/déplacements futurs, pas des fichiers à créer pendant la documentation.

### G.2 P0 — Bugs critiques et stabilité

| ID / description et objectif | Fichiers concernés | Responsable | Priorité | Difficulté | Dépendances | Critères d’acceptation | État initial |
|---|---|---|---|---|---|---|---|
| T01 — Réparer le HTML d’entrée pour supprimer le défaut de parsing | `index.html` | D1 | P0 | Faible | Aucune | Favicon préservé, deux préconnects, build sans diagnostic HTML | À faire |
| T02 — Unifier navigation, ancres, suivi et introuvables | `src/App.jsx`, `src/router.js`, cible `src/pages/NotFoundPage.jsx` | D1 | P0 | Moyenne | T01 pour validation complète | Parcours module/accueil/fragment, historique, décodage invalide et déduplication du footer vérifiés ; HTTP final contrôlé à T12 | À faire |
| T03 — Rendre la navigation et le carrousel utilisables au clavier | `src/components/LineSidebar.jsx`, `src/components/FlexCarousel.jsx`, appel dans `src/App.jsx` | D4 ; revue D2 | P0 | Moyenne | T02 | Liens natifs et focus ; raccourcis conservés ; Entrée active le lien enfant | À faire |
| T04 — Garantir le contenu malgré une erreur graphique ou de poster | `src/components/FlexCarousel.jsx`, `src/components/ModulesSection.jsx`, `src/pages/ModulePage.jsx`, cible `src/components/VisualErrorBoundary.jsx` | D2 ; recette D4 | P0 | Moyenne | Aucune | Sans WebGL ou poster, contenu et destinations disponibles ; aucune racine vide ou attente infinie | À faire |
| T05 — Corriger accès mobile, largeur tablette et FAQ ouverte | `src/App.jsx`, `src/components/LineSidebar.jsx`, `src/components/Folder.jsx`, styles communs uniquement si nécessaire | D4 ; revue D2 | P0 | Moyenne | T03 ; validation de la variante mobile | Aucun débordement aux largeurs testées ; contrôles accessibles ; rendu desktop conservé | À faire |
| T06 — Établir des contenus fiables et un responsable éditorial | `src/data/program.js`, `src/data/modules.js`, contact dans `src/App.jsx`, documents de `docs/` | D3 | P0 | Moyenne | Référent et sources institutionnelles | Programme, admission, courriel et concours sourcés ou signalés à valider ; aucune nouvelle donnée inventée | À faire |
| T07 — Mettre en place la qualité et les scénarios de non-régression | `package.json`, `package-lock.json` seulement après validation d’outillage ; cibles `eslint.config.js`, `.prettierrc.json`, `.prettierignore`, `playwright.config.js`, `tests/e2e/navigation.spec.js`, `tests/e2e/resilience.spec.js`, `.github/workflows/ci.yml` | D4 ; intégration D1 | P0 | Moyenne | T01–T05 pour une suite verte complète | Contrôles documentés, build de production et scénarios critiques en CI ; rapports d’échec conservés | À faire |

T07 peut commencer par les scénarios et configurations pendant les correctifs ; sa recette finale dépend de leur livraison. Ne pas désactiver une assertion utile pour obtenir une CI verte.

### G.3 P1 — Architecture, performance et palette graphique

| ID / description et objectif | Fichiers concernés | Responsable | Priorité | Difficulté | Dépendances | Critères d’acceptation | État initial |
|---|---|---|---|---|---|---|---|
| T08 — Répartir les responsabilités sans modifier l’accueil | `src/App.jsx` ; cibles HomePage, SiteHeader, SiteFooter et huit sections détaillées dans l’architecture ; déplacement de ModulesSection | D1 ; extractions réparties après contrat commun | P1 | Moyenne | T02–T05, T07 | Même ordre, mêmes dimensions et interactions ; imports corrigés ; aucun doublon de composant ; captures validées | À faire |
| T09 — Créer le catalogue canonique et les relations pédagogiques | `src/data/modules.js`, `src/data/program.js`, cible `src/data/site.js`, consommateurs ; cible conditionnelle `tests/unit/data.test.js` | D3 ; revue D1 | P1 | Moyenne | T06, T08 | Huit slugs inchangés ; références et identifiants valides ; aucune fusion sur simple libellé ; sélection dérivée | À faire |
| T19 — Centraliser les tokens avec les couleurs actuelles | `src/index.css`, `src/App.jsx` ou sections déplacées, `src/components/TechHeading.jsx`, données visuelles, `src/lib/poster.js`, cible `src/lib/theme.js` | D2 ; revue D4 | P1 | Moyenne | T08, T09 | Couleurs encore identiques ; une source de tokens ; consommateurs canvas compatibles ; aucune variation géométrique | À faire |
| T10 — Différer les moteurs secondaires au bon moment | Sections cibles Modules/Faq, `src/components/FlexCarousel.jsx`, `src/components/Folder.jsx`, composition de HomePage | D2 | P1 | Moyenne | T04, T07, T08 | Moins de JS initial mesuré ; absence d’effet manquant, de fallback de taille différente ou de retard visible lors de l’approche | À faire |
| T11 — Sortir les posters du rendu et stabiliser leur chargement | `src/lib/poster.js`, `src/pages/ModulePage.jsx`, ModulesSection déplacé | D2 | P1 | Moyenne | T04, T09, T19 | Attente des fontes, ratio réservé, cache cohérent avec palette/contenu ; navigation directe sans travail canvas pendant le rendu | À faire |
| T20 — Migrer progressivement vers la palette approuvée | `src/index.css`, pont de thème, configurations de GradientASCII/TechHeading/Folder, semestres, posters et favicon | D2 ; validations D4 et D3 | P1 | Moyenne | T05, T11, T19 ; validation de la palette et du logo | Captures avant/après identiques en géométrie ; contrastes contrôlés ; animations préservées ; aucune couleur présentée à tort comme officielle | À faire |
| T21 — Réduire le travail graphique inutile et encadrer le scroll | `src/components/GradientASCII.jsx`, `TechText.jsx`, `FlexCarousel.jsx`, `Folder.jsx`, `ScrollStack.jsx`, composition du fond | D2 ; recette D4 | P1 | Moyenne | T07, T08 ; référence de mesure | Gain mesuré sur tâches/allocations ou coût de rendu ; repos et démontage propres ; aucun changement visible des paramètres validés | À faire |
| T23 — Compléter les alternatives HTML et l’accessibilité | Titres, carrousel, Folder, ScrollStack, header cible, `src/index.css`, pages | D4 ; appui D2 | P1 | Moyenne | T03–T05, T08, T19 | Mouvement réduit réactif, texte de secours visible, lecteurs d’écran et zoom vérifiés ; pause à valider ; pas d’annonces doublées | À faire |
| T12 — Pré-rendre les pages publiques et hydrater React | `src/main.jsx`, `src/router.js`, `src/App.jsx`, `src/pages/ModulePage.jsx`, composants concernés ; cibles `src/entry-server.jsx`, `scripts/prerender.mjs` ; build Vite | D1 ; appui D2/D3 | P1 | Élevée | T02, T08–T11, T23 ; essai de faisabilité | Accueil et huit modules en HTML statique, mêmes données initiales, aucune erreur d’hydratation, contenus utiles sans JS, routes directes et 404 validées | À faire |
| T22 — Compléter les métadonnées et préparer l’hébergement public | `index.html`, routeur/manifeste, données site, script de pré-rendu ; cible `public/robots.txt`, sorties générées sitemap/404 | D1 ; contenu D3, recette D4 | P1 | Moyenne | T12 ; domaine, base et fournisseur validés | Métadonnées propres, sitemap canonique, bon HTTP/MIME, previews non indexables, stratégie cache/HTTPS documentée ; aucun déploiement sans accord | À faire |

### G.4 P2 — Fonctionnalités à forte valeur ajoutée

| ID / description et objectif | Fichiers concernés | Responsable | Priorité | Difficulté | Dépendances | Critères d’acceptation | État initial |
|---|---|---|---|---|---|---|---|
| T13 — Relier le parcours et livrer le catalogue utile, F01/F02 | Données canoniques, FormationSection cible, ModulePage, cible `src/pages/ModulesPage.jsx` ; ModuleCard seulement si partagé | D3 | P2 | Moyenne | T09, T12, T23 ; point d’entrée validé | Recherche normalisée, filtres semestre/domaine combinables, état vide, relations valides et liens utilisables sans WebGL | À faire |
| T16 — Enrichir guide, FAQ, contact et provenance, F05/F11 | `src/data/program.js`, fichier site cible, sections Admission/Faq/Contact ; `src/pages/AdmissionPage.jsx` seulement si nécessaire | D3 ; recette D4 | P2 | Moyenne | T06, T09, T12 ; campagne et sources approuvées | Étapes et pièces sourcées, dates réelles ou non communiquées, liens officiels vérifiés, contact confirmé, aucun faux dépôt de candidature | À faire |
| T14 — Intégrer le quiz existant, F06 | `src/components/OrientationQuiz.jsx` ; cibles `src/pages/OrientationPage.jsx`, `src/data/orientation.js`, test de composant conditionnel | D4 ; validation des relations D3 | P2 | Moyenne | T09, T12, T23 ; règle d’égalité et emplacement approuvés | Cinq questions réutilisées après revue, égalités explicites, historique interne et reset, stockage invalide/refusé sans crash, annonce accessible | À faire |
| T15 — Publier des projets réels, F03 | Cibles `src/data/projects.js`, `src/pages/ProjectsPage.jsx` ; ProjectCard si partagé ; médias publics autorisés | D3 ; médias/performance D2 | P2 | Moyenne | T09, T12, T20, T23 ; corpus et autorisations | Projets réels, filtres utiles, captures dimensionnées, liens facultatifs traités, aucun contenu sensible ou fictif | À faire |
| T24 — Relier métiers, modules et compétences, F04 | `src/data/program.js`, catalogue ; CareersSection cible, CareersPage conditionnelle | D3 ; revue fonctionnelle D4 | P2 | Moyenne | T09, T12, T13 ; projets liés seulement après T15 | Missions et compétences approuvées, liens valides, aucune promesse d’emploi ni statistique inventée | À faire |
| T25 — Documenter stages et PFE, F07 | `src/data/program.js`, FormationSection ; cible conditionnelle `src/pages/StagesPage.jsx` | D3 ; appui D4 | P2 | Moyenne | T06, T09, T12 ; sujets autorisés | Durées confirmées et uniques, conseils sourcés, sujets autorisés ; relations projets uniquement si cibles livrées | À faire |

Les tâches éditoriales se répartissent en binômes pour équilibrer l’effort : D4 collecte et relit le guide/FAQ, D2 prépare les médias et vérifie la galerie, D1 contrôle liens et génération. D3 coordonne la source de vérité ; il n’est pas l’unique producteur de contenu.

### G.5 P3 — Optimisations avancées et améliorations secondaires

| ID / description et objectif | Fichiers concernés | Responsable | Priorité | Difficulté | Dépendances | Critères d’acceptation | État initial |
|---|---|---|---|---|---|---|---|
| T17 — Optimiser fontes/médias et retirer le code de démonstration inutile | `index.html`, `src/index.css`, `src/lib/poster.js`, moteurs concernés ; assets seulement si solution retenue | D2 ; revue D4 | P3 | Moyenne | T10–T12, T20 ; mesures, licences et captures | Même typographie et qualité ; réduction mesurée ; aucun retrait de dépendance nécessaire ni suppression sans accord explicite | À faire |
| T18 — Stabiliser budgets, matrice de recette et documentation d’exploitation | `README.md`, trois documents de `docs/`, CI et tests cibles déjà créés | D4 ; mesures D2, intégration D1 | P3 | Moyenne | T07, T12, T21, T22 ; référence reproductible | Budgets justifiés, rapports avant/après, limites terrain explicites et procédures équipe à quatre à jour | À faire |
| T26 — Publier des témoignages consentis, F08 | Cibles `src/data/alumni.js`, `src/pages/AlumniPage.jsx`, médias autorisés | D4 ; contenu D3 | P3 | Moyenne | T12, T23 ; corpus et consentements | Attribution autorisée, dates réelles, correction/retrait possibles, aucune donnée privée publiée | À faire |
| T27 — Ajouter une recherche transversale locale, F09 | Cibles `src/lib/search.js`, `src/pages/SearchPage.jsx`, projections des corpus canoniques | D1 ; revue D3 | P3 | Moyenne | T13, T24 ; T15 pour projets ; besoin démontré | Résultats typés, index dérivé, aucune cible non publiée, clavier/état vide, aucun backend ni bibliothèque inutile | À faire |
| T28 — Proposer partage et préparation personnelle, F10/F12 | Pages catalogue/admission/recherche livrées, routeur ; pas de nouveau système d’export universel | D4 ; revue D1 | P3 | Faible à moyenne | T13 pour partage, T16 pour checklist ; T27 seulement pour partage de recherche | URL partageable cohérente, impression native si utile, checklist facultative et réinitialisable, aucune pièce personnelle stockée | À faire |

### G.6 Ordre d’intégration limitant les conflits Git

1. **Validation des trois documents**, puis T01 et contrat de navigation T02. D3 lance T06 en parallèle, sans modification concurrente de la navigation dans App.
2. Intégrer T03 et T04 par PR courtes ; D2 et D4 séquencent les modifications partagées de `FlexCarousel`. T05 suit avec captures et option mobile approuvée.
3. D4 établit les contrôles T07, D1 prépare T08 sur une fenêtre courte annoncée. Pendant les déplacements, les autres travaillent sur données/tests ou attendent l’emplacement stabilisé plutôt que de modifier les anciens blocs App.
4. Après T08, répartir les sections entre développeurs. Intégrer T09, puis T19 **sans changement de couleur**. Une seule PR possède temporairement `src/index.css` et le mapping de palette.
5. T10 et T11 précèdent la recoloration complète T20 ; intégrer les migrations de moteurs/posters une par une pour éviter des caches incohérents. T21 et T23 s’appuient sur des références de mesure et de captures identifiées.
6. T12 commence par un essai isolé puis une intégration coordonnée par D1 ; T22 prépare le contrat d’hébergement. Aucun fournisseur ou DNS n’est modifié à ce stade sans autorisation.
7. T13 et T16 ouvrent le périmètre fonctionnel utile ; T14/T15/T24/T25 suivent selon les données disponibles. Chaque nouvelle route étend la même liste publique et ses tests, sans modifier globalement App si le contrat le permet.
8. Réaliser P3 seulement après retour sur l’usage et les mesures ; ne pas développer une recherche transversale ou une galerie de témoignages vide.

Conventions de branche, commits et PR : voir la section Collaboration de l’architecture. Interdire les reformattages globaux dans une PR de fonctionnalité et séparer extraction, palette et contenu. Aucun rebase destructif ou force push n’est une étape prescrite.

## 2. Décisions humaines à enregistrer

| Décision | Conséquence | Responsable de coordination |
|---|---|---|
| Référent et contenu institutionnel | Autorité sur programme, admissions, concours, coordonnées et statut non officiel | D3 avec interlocuteur compétent |
| Charte, logo et palette | Valider la référence officielle ou accepter une palette de travail sans la qualifier d’officielle | D2 avec D3 et référent institutionnel |
| Navigation mobile et secours | Arbitrer les changements visibles nécessaires, en conservant le desktop | D4 avec l’équipe |
| Nouvelles pages et points d’entrée | Préserver la composition de l’accueil et limiter le MVP | D1 avec l’équipe |
| Pré-rendu et outils | Accepter l’essai de faisabilité et les seules dépendances de qualité justifiées | D1 et D4 |
| Quiz | Approuver règles de score, égalités, texte explicatif et persistance facultative | D3 et D4 |
| Projets, entreprises et diplômés | Consentement, droits des médias et procédure de correction/retrait | D3 avec les personnes concernées |
| Domaine, CDN et déploiement | Coûts, comptes, HTTPS, cache, previews, 404 et autorisation de publication | D1 avec le propriétaire du projet |

## 3. Les cinq premières tâches proposées

1. **T01 — HTML** : correction minimale du favicon et validation du parsing.
2. **T02 — Navigation** : routes, ancres, suivi de lecture et introuvables cohérents.
3. **T03 — Clavier** : liens natifs et activation correcte du lien du carrousel.
4. **T04 — Résilience** : contenu utilisable quand WebGL ou les posters échouent.
5. **T05 — Responsive** : accès mobile, largeur tablette et pochette ouverte à 320 px.

T06 commence en parallèle pour ne pas retarder la validation du contenu ; T07 prépare la non-régression pendant ces correctifs. Aucun travail d’implémentation n’a été engagé par la présente mission.
