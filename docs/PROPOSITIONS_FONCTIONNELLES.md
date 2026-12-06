# Propositions fonctionnelles — IRISI

> Document de travail à valider en équipe. Les propositions ne sont pas des fonctionnalités livrées.

## Objectif et utilisateurs

Présenter la filière IRISI, sa formation et ses débouchés dans une plateforme frontend utile et accessible.

- **Candidats :** comprendre le parcours et préparer leur candidature.
- **Étudiants :** explorer les modules, projets, stages et PFE.
- **Diplômés :** partager leur expérience avec leur consentement.
- **Entreprises et recruteurs :** identifier compétences et réalisations.
- **Enseignants et responsables :** disposer de contenus fiables et faciles à actualiser.

## Fonctionnalités et priorités

**MVP :** première publication utile. **Importante :** enrichissement prioritaire après stabilisation. **Future :** à développer seulement si les données et le besoin le justifient.

| Fonctionnalité | Valeur ajoutée | Priorité | État |
|---|---|---|---|
| Accueil animé et présentation de la filière | Expliquer l’identité et les objectifs de la formation | MVP | Existant |
| Thème clair prioritaire et mode sombre | S’adapter aux préférences de lecture et au confort visuel | MVP | Implémenté en Phase 02.5 (`light-mode-colors`) : le clair est le thème par défaut et porte la palette UCA crème `#FDF0D5` / brun `#61210F` ; basculement à deux états (soleil/lune) persisté et restauré avant rendu. Le sombre conserve l’identité noir + violet. Le suivi automatique du système a été retiré avec l’option « Système ». Approbation institutionnelle de la palette et du logo (T20) toujours requise |
| Parcours de six semestres | Présenter la progression pédagogique | MVP | Existant ; liens et stages à enrichir avec T13/T25 |
| Carrousel et huit pages de modules | Donner un aperçu des enseignements | MVP | Existant ; clavier et secours WebGL/posters validés — T03/T04 |
| Six fiches de métiers | Présenter les débouchés | MVP | Existant ; relations pédagogiques à enrichir |
| FAQ et pochette interactive | Répondre aux questions fréquentes | MVP | Existant ; responsive et focus validés — T05 ; accessibilité partielle — T23 |
| Admission, contact et brochure | Orienter les candidats vers les bonnes informations | MVP | Existant ; sources et coordonnées à valider |
| Catalogue des modules, recherche et filtres | Trouver un module par semestre ou domaine | MVP | Proposé — T13 |
| Guide d’admission daté et sourcé | Expliquer étapes, pièces et liens officiels | MVP | Proposé — T06/T16 |
| Relations modules–compétences–métiers | Comprendre les usages des enseignements | Importante | Proposé — T13/T24 |
| Quiz d’orientation | Aider à explorer les domaines techniques | Importante | Composant existant non intégré — T14 |
| Galerie de projets réels | Montrer les compétences en pratique, avec captures et liens | Importante | Proposé — T15 ; données et autorisations nécessaires |
| Stages et PFE | Présenter objectifs, conseils et sujets autorisés | Importante | Mentions existantes ; espace à développer — T25 |
| Témoignages de diplômés | Donner des retours d’expérience concrets | Future | Proposé — T26 ; consentements nécessaires |
| Recherche transversale locale | Retrouver modules, métiers, projets et compétences | Future | Proposé — T27, après constitution des corpus |
| Partage de parcours, impression et checklist personnelle | Conserver une sélection ou préparer une candidature | Future | Proposé — T28, selon l’usage |

## Conditions de publication

- Réutiliser `OrientationQuiz` ; valider ses égalités de scores et son stockage local avant intégration.
- Faire confirmer programme, admissions, concours, stages et coordonnées ; ne pas inventer de syllabus ou de dates.
- Publier uniquement des projets, médias et témoignages autorisés ; conserver la mention de site étudiant non officiel sans accord institutionnel.
- Valider les points d’entrée des nouvelles pages sans réorganiser l’accueil. Aucun compte, backend ou dépôt de candidature n’est prévu.

Les corrections techniques précèdent les enrichissements : voir le [plan d’améliorations](PLAN_AMELIORATIONS.md). Leur intégration suit l’[architecture cible](ARCHITECTURE_CIBLE.md).
