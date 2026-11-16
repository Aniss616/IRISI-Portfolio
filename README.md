# IRISI Portfolio

Site vitrine de la filière **Ingénierie en Réseaux Informatique et Systèmes d'Information (IRISI)**
FST Marrakech · Université Cadi Ayyad · Semestre 3 · Module M236 (Développement Front-End)

## Contenu

| Dossier | Contenu |
| --- | --- |
| `maquette/` | Maquette filaire de la page d'accueil en HTML brut (noir et blanc, sans CSS) + aperçu PNG |
| `rapport/` | Rapport préliminaire en LaTeX (4 pages) et PDF compilé |

## Équipe (groupe IRISI2)

Walid IDRISSI LABKHATI · Rayane JAOUHARI · Mohamed Aniss HACH · Mafuleti LUWI · Outmane BELGASSIM

Le travail est collectif : pas de répartition figée, une branche par fonctionnalité et une relecture
par un autre membre avant fusion.

## Pile technique

HTML5 · CSS3 · JavaScript (ES6+) · React · Git et GitHub
Aucun backend : contenu statique et interactions exécutées dans le navigateur.

## Maquette filaire

`maquette/index.html` s'ouvre dans n'importe quel navigateur. Elle est volontairement **sans CSS** :
seule la structure HTML sémantique est utilisée, les blocs sont matérialisés par des tableaux à
bordures et les contenus provisoires sont notés entre crochets `[ … ]`. Les liens restent noirs grâce
aux attributs `link`/`vlink` de `<body>`, pour rester strictement noir et blanc.

L'aperçu complet est `maquette/apercu-complet.png` ; la figure du rapport en est un recadrage
(`rapport/images/maquette-filaire.png`).

## Compiler le rapport

```bash
cd rapport
latexmk -pdf Rapport_Preliminaire_IRISI.tex
```

Les noms de l'équipe se règlent dans le bloc `\newcommand{\membreA}` … `\membreE` en tête du `.tex`.
