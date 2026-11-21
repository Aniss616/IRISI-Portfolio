# Propositions fonctionnelles — IRISI-Portfolio

> Référence de travail de l’équipe de quatre développeurs, établie le 21 novembre 2026 après relecture du dépôt à la révision `8a8345e`. Document soumis à validation ; aucune fonctionnalité proposée ici n’est réputée développée ou approuvée.

## 1. Périmètre et lecture des documents

Construire une plateforme de présentation de la filière IRISI, utilisable par les candidats, les étudiants et les partenaires, avec React, Vite, JSX et des données locales. Le site demeure entièrement frontend : ni compte utilisateur, ni backend, ni base distante.

La structure, les proportions, la typographie et les moteurs visuels actuels sont la référence. Les ajouts fonctionnels ne doivent pas déplacer les sections existantes sans validation. Privilégier des pages complémentaires employant les gabarits actuels. La seule évolution graphique générale envisagée est la palette orange/noir/blanc, documentée dans le plan et encore à valider.

Documents complémentaires :

- [Architecture cible](ARCHITECTURE_CIBLE.md) : responsabilités, données, routes et rendu.
- [Plan d’améliorations](PLAN_AMELIORATIONS.md) : registre de tâches, dépendances et critères d’acceptation. Les identifiants `T01` à `T28` y font autorité ; leur état initial est **À faire**.

Les identifiants `F01` à `F12` désignent des propositions fonctionnelles, pas des tâches supplémentaires. « MVP » désigne le périmètre utile de première publication ; `P0` à `P3` désignent l’ordre technique de réalisation. Une fonctionnalité MVP peut donc être réalisée en P2 après stabilisation du socle.

**Statuts utilisés :** existant = présent dans le code ; à corriger = défaut identifié ; proposé = développement futur ; à valider = décision éditoriale, institutionnelle ou visuelle non acquise.

## 2. Publics cibles et besoins

| Public | Besoins prioritaires | Réponse attendue du site |
|---|---|---|
| Futurs candidats | Comprendre la formation, les prérequis, l’admission et les perspectives | Parcours lisible, catalogue, guide daté, liens institutionnels |
| Étudiants actuels | Relier les modules aux compétences, préparer stages et PFE, valoriser leurs réalisations | Modules, exemples de projets et sujets autorisés, conseils pratiques |
| Diplômés | Présenter un parcours et conserver un lien avec la filière | Témoignages et liens professionnels publiés avec consentement |
| Entreprises et recruteurs | Identifier les compétences enseignées et les réalisations concrètes | Métiers, projets, technologies et contact confirmé |
| Enseignants et responsables pédagogiques | Présenter une information exacte, corriger et faire évoluer le programme | Données versionnées, sources, responsable éditorial et date de vérification |

Le site n’est pas un ENT : il ne fournit actuellement ni notes, ni emplois du temps, ni documents privés. La mention « Portfolio étudiant — non officiel » doit rester tant qu’une validation institutionnelle n’autorise pas un autre statut.

## 3. Point de départ vérifié

| Élément | Existant | Limite actuelle |
|---|---|---|
| Accueil et filière | Hero animé, objectifs, compétences, chiffres | Navigation mobile et clavier à corriger |
| Formation | Six semestres dans `src/data/program.js`, rendus avec `ScrollStack` | Les champs `stage` ne sont pas affichés dans les cartes |
| Modules | Huit entrées détaillées dans `src/data/modules.js`, carrousel et `ModulePage` | Aucun catalogue complet ni recherche ; données recopiées dans les semestres |
| Métiers | Six fiches dans `CAREERS` | Pas de relation structurée vers modules ou projets |
| FAQ | Cinq réponses, liste HTML et pochette `Folder` | Débordement sur petit écran ; contenu à faire approuver |
| Admission et contact | Deux voies d’accès, brochure et liens `mailto:` | Pas de campagne datée ; coordonnées à confirmer |
| Orientation | `src/components/OrientationQuiz.jsx`, cinq questions et quatre profils | Composant non importé dans l’application |
| Projets, diplômés, recherche transversale | Aucun espace fonctionnel | Corpus absent |

Sources locales : `src/App.jsx`, `src/data/program.js`, `src/data/modules.js`, `src/pages/ModulePage.jsx`. Le PDF `public/brochure-irisi.pdf` est identique au document de `Docs/` ; cela confirme une provenance locale, pas son actualité institutionnelle. Aucun rapport d’audit autonome n’a été retrouvé dans le dépôt ; l’audit fourni dans la conversation sert de référence historique.

## 4. Classement des propositions

| Niveau | Proposition | Tâches | Condition de lancement |
|---|---|---|---|
| MVP indispensable | F01 Parcours existant enrichi de liens | T09, T13 | Données validées et navigation fiable |
| MVP indispensable | F02 Catalogue et recherche des modules | T09, T13 | Catalogue identifiable sans inventer de syllabus |
| MVP indispensable | F05 Admission, FAQ et contact fiables | T06, T16 | Référent éditorial et sources à jour |
| MVP indispensable | F11 Sources et date de vérification | T06, T16 | Règles de publication communes |
| Forte valeur ajoutée | F03 Projets étudiants | T15 | Projets réels et autorisations |
| Forte valeur ajoutée | F04 Relations métiers–compétences | T24 | Relations pédagogiques approuvées |
| Forte valeur ajoutée | F06 Quiz existant | T14 | Règles de score et emplacement validés |
| Forte valeur ajoutée | F07 Stages et PFE | T25 | Exemples et conseils vérifiés |
| Évolutions futures | F08 Témoignages et diplômés | T26 | Consentements et corpus suffisant |
| Évolutions futures | F09 Recherche transversale | T27 | Plusieurs corpus utiles et stables |
| Évolutions futures | F10 Parcours partageable et fiche imprimable | T28 | Modèle de données stabilisé |
| Évolutions futures | F12 Liste de préparation personnelle | T28 | Guide officiel validé ; stockage facultatif |

Le MVP comprend également les correctifs P0 et les fondations P1 du plan. Une galerie vide ou des informations d’admission non vérifiées ne doivent pas être publiées pour compléter artificiellement le périmètre.

## 5. Fiches fonctionnelles

### F01 — Parcours pédagogique interactif

1. **Problème résolu :** une succession de noms de modules explique mal la progression sur trois ans et les compétences obtenues.
2. **Valeur ajoutée :** relier un semestre à ses objectifs, à ses modules et aux métiers correspondants, sans transformer la pile animée en visualisation complexe.
3. **Utilisateurs :** candidats, étudiants, enseignants et recruteurs.
4. **Existant :** `SEMESTERS`, six cartes dans `SemesterStack` de `src/App.jsx`, moteur `ScrollStack`. Les durées de stage figurent dans les données et la FAQ.
5. **À développer :** liens vers les modules, objectifs vérifiés, compétences associées et indication des stages dans un emplacement approuvé. Les prérequis entre modules seront des relations éditoriales facultatives ; aucun graphe de dépendances officiel ne sera inventé.
6. **Réutilisation :** `ScrollStack`, `ScrollStackItem`, `SectionHeading`, `TechHeading`, `ModulePage`.
7. **Données :** identifiants de modules, semestres, objectifs, compétences, relations de prérequis et métiers avec source et statut de validation.
8. **Difficulté :** moyenne ; la difficulté principale est la qualité des relations pédagogiques.
9. **Risques et dépendances :** T06, T09 ; lisibilité des cartes à hauteur fixe, focus, empilement et maintien du design. Ne pas ajouter du texte qui déborde des cartes.
10. **Priorité et intégration :** MVP, T13 en P2 après les fondations P1. Dans la future `src/sections/FormationSection.jsx`, puis la page catalogue cible pour les détails plus longs. Les six cartes et leur ordre sont conservés dans la présentation du parcours.

### F02 — Catalogue des modules

1. **Problème résolu :** seuls huit modules disposent d’une fiche détaillée accessible par le carrousel ; le programme complet est difficile à parcourir.
2. **Valeur ajoutée :** trouver immédiatement un enseignement et comprendre son semestre et son domaine.
3. **Utilisateurs :** candidats, étudiants, enseignants et recruteurs.
4. **Existant :** `FEATURED_MODULES`, `findModule`, `ModulesSection`, `ModulePage`, posters générés et noms des modules des six semestres.
5. **À développer :** catalogue HTML, recherche insensible à la casse et aux accents, filtres combinables semestre/domaine, compteur de résultats, réinitialisation et état vide. Conserver le carrousel à sa place et ajouter l’accès au catalogue après validation de son point d’entrée.
6. **Réutilisation :** `ModulePage` pour les détails, `SectionHeading` et `TechHeading` ; `FlexCarousel` reste la sélection éditoriale. N’ajouter un composant de carte HTML partagé que si plusieurs vues utilisent réellement cette structure.
7. **Données :** catalogue unique avec identifiant, intitulé, code officiel si confirmé, semestre, domaines, résumé et statut de détail. Les modules sans syllabus validé restent consultables sans faux objectifs, volumes horaires ou crédits.
8. **Difficulté :** moyenne.
9. **Risques et dépendances :** T09 et T06 ; modules de langues portant des noms proches dans plusieurs semestres, liens invalides et informations manquantes. Ne pas dédupliquer uniquement sur le libellé.
10. **Priorité et intégration :** MVP, T13 en P2. Page cible `src/pages/ModulesPage.jsx`, route proposée `/modules`, détails existants `/modules/:slug`. Extension du manifeste public et du sitemap de T12/T22 lorsque la page est publiée.

**Acceptation fonctionnelle commune F01/F02 :** les huit slugs existants sont conservés ; chaque référence de semestre se résout ; filtrer ne recharge pas la page ; l’état vide est annoncé ; les détails et les liens restent utilisables sans WebGL. Le filtre est un état local, éventuellement représenté par des paramètres d’URL pour le partage.

### F03 — Galerie de projets étudiants

1. **Problème résolu :** les compétences sont annoncées sans preuve de leur mise en pratique.
2. **Valeur ajoutée :** montrer des réalisations concrètes aux candidats et recruteurs.
3. **Utilisateurs :** étudiants, candidats, diplômés, enseignants et entreprises.
4. **Existant :** aucune donnée de projet ni galerie. La page module et les titres offrent des références de composition, pas une galerie déjà implémentée.
5. **À développer :** galerie filtrable par domaine et technologies ; promotion seulement si connue ; captures dimensionnées, résumé, équipe consentante et liens GitHub/démonstration facultatifs. Ne pas rendre une carte inactive si un lien manque.
6. **Réutilisation :** titres, tokens et conventions du site ; carte de projet locale au départ, extraite si sa structure est réutilisée. Ne pas modifier le carrousel des modules pour lui imposer un second modèle métier.
7. **Données :** `id`, titre, résumé, compétences, technologies, promotion éventuelle, médias et alternatives textuelles, liens, auteurs autorisés et provenance.
8. **Difficulté :** moyenne ; collecte et autorisations peuvent être longues.
9. **Risques et dépendances :** autorisations des auteurs et entreprises, données sensibles visibles dans les captures, liens cassés, poids des images ; T09 et conventions visuelles de T19/T20.
10. **Priorité et intégration :** forte valeur ajoutée, T15 en P2. Fichiers cibles conditionnels `src/data/projects.js` et `src/pages/ProjectsPage.jsx`, route proposée `/projets`. Une `ProjectsSection` sur l’accueil n’est pas retenue sans validation supplémentaire.

### F04 — Métiers et débouchés reliés aux compétences

1. **Problème résolu :** les six métiers actuels restent des descriptions isolées du parcours.
2. **Valeur ajoutée :** expliquer des missions et montrer les enseignements et projets pertinents.
3. **Utilisateurs :** candidats, étudiants, recruteurs et responsables pédagogiques.
4. **Existant :** tableau `CAREERS` dans `src/data/program.js` et six articles dans `src/App.jsx`.
5. **À développer :** compétences attendues, exemples de missions, modules associés et projets disponibles. Pas de statistiques d’insertion ni de salaires sans source datée.
6. **Réutilisation :** liste de métiers existante, titres et gabarit de détail inspiré de `ModulePage`, sans renommer ou copier tout ce composant.
7. **Données :** identifiants de métiers, missions, compétences, identifiants de modules et projets, sources et date de vérification.
8. **Difficulté :** moyenne.
9. **Risques et dépendances :** T06, T09 ; éviter de présenter un métier comme une garantie d’emploi. Les liens vers projets dépendent de T15 et ne sont affichés que si la cible existe.
10. **Priorité et intégration :** forte valeur ajoutée, T24 en P2. Section cible `src/sections/CareersSection.jsx` et, si le volume le justifie, page conditionnelle `src/pages/CareersPage.jsx`, route `/metiers`.

### F05 — Guide d’admission, FAQ et contact

1. **Problème résolu :** une présentation générale ne suffit pas pour préparer une candidature et peut devenir obsolète.
2. **Valeur ajoutée :** expliquer le parcours de candidature avec des informations datées et un renvoi clair vers l’organisme compétent.
3. **Utilisateurs :** candidats et responsables pédagogiques.
4. **Existant :** `ADMISSIONS`, cinq FAQ, brochure, section de contact et liens `mailto:`. Les matières du test indiquées dans la FAQ ne sont pas établies par la brochure locale.
5. **À développer :** étapes et pièces uniquement confirmées, campagne/année, date de vérification, liens institutionnels et coordonnées approuvées. FAQ recherchable si son volume augmente ; la pochette et la liste actuelles restent présentes.
6. **Réutilisation :** `Folder`, `SectionHeading`, liste FAQ et blocs Admission/Contact existants.
7. **Données :** sources institutionnelles, modalités, dates ou statut « non communiqué », documents, contact et responsable éditorial. Ne pas inférer des échéances annuelles à partir d’une campagne antérieure.
8. **Difficulté :** moyenne, avec dépendance institutionnelle forte.
9. **Risques et dépendances :** T06, T02–T05 ; conditions erronées, lien d’inscription périmé et confusion avec un portail officiel. Aucun dépôt de candidature ou envoi de formulaire n’est simulé.
10. **Priorité et intégration :** MVP. T06 en P0 pour la fiabilité, T16 en P2 pour l’enrichissement. Sections cibles Admission/FAQ/Contact ; page cible conditionnelle `src/pages/AdmissionPage.jsx`, route `/admission`, si le contenu dépasse le gabarit actuel.

### F06 — Réutiliser le quiz d’orientation

1. **Problème résolu :** un candidat peut difficilement relier ses centres d’intérêt aux domaines techniques présentés.
2. **Valeur ajoutée :** exploration guidée, courte et explicable ; aucune valeur de sélection ou d’évaluation psychométrique.
3. **Utilisateurs :** candidats et étudiants en découverte.
4. **Existant :** `src/components/OrientationQuiz.jsx`, tableaux `QUIZ` et `PROFILES`, cinq questions, quatre profils, retour et remise à zéro, clé locale `irisi.profil`. Le composant n’est pas intégré.
5. **À développer :** intégration et tests ; traiter les égalités explicitement, vérifier la forme complète d’un résultat enregistré, gérer stockage refusé et ancienne version. Déplacer le focus et annoncer la question/réponse utile aux lecteurs d’écran. Conserver le composant actuel.
6. **Réutilisation :** `OrientationQuiz`, ses boutons et les titres existants ; pas de second moteur de questionnaire.
7. **Données :** questions relues, profils et relations vers les identifiants du catalogue. Définir la version du résultat si la structure change.
8. **Difficulté :** moyenne.
9. **Risques et dépendances :** T09, T03, T23 ; biais des questions et égalités aujourd’hui départagées par l’ordre des clés. La persistance reste facultative et effaçable ; aucun suivi central des réponses.
10. **Priorité et intégration :** forte valeur ajoutée, T14 en P2. Page cible conditionnelle `src/pages/OrientationPage.jsx`, route `/orientation`, avec point d’entrée validé. Ne pas réorganiser le hero pour imposer un second CTA.

### F07 — Stages et PFE

1. **Problème résolu :** les étapes de professionnalisation restent peu visibles et peu concrètes.
2. **Valeur ajoutée :** aider l’étudiant à préparer un stage et l’entreprise à comprendre les compétences mobilisables.
3. **Utilisateurs :** étudiants, candidats, enseignants et entreprises.
4. **Existant :** stage d’initiation de 30 jours, stage technicien de 60 jours et PFE mentionnés dans `program.js` et la brochure ; actualité à confirmer.
5. **À développer :** objectifs et conseils approuvés, sujets anonymisés ou autorisés, relations vers modules/projets et entreprises seulement avec autorisation.
6. **Réutilisation :** données des semestres, titres, liste de projets lorsque T15 est disponible ; aucune duplication des durées dans plusieurs fichiers.
7. **Données :** étapes, durées vérifiées, compétences, sujets, autorisations et sources. Ne pas inventer une durée de PFE.
8. **Difficulté :** moyenne.
9. **Risques et dépendances :** T06, T09 ; confidentialité et absence de mise à jour. Les projets liés sont un enrichissement conditionnel après T15.
10. **Priorité et intégration :** forte valeur ajoutée, T25 en P2. Page cible conditionnelle `src/pages/StagesPage.jsx`, route `/stages-pfe` ; contenu initial dans `src/data/program.js` tant que sa taille reste raisonnable.

### F08 — Témoignages et diplômés

1. **Problème résolu :** le site ne donne pas de retour d’expérience sur les études et les transitions professionnelles.
2. **Valeur ajoutée :** apporter des exemples humains, contextualisés et non publicitaires.
3. **Utilisateurs :** candidats, étudiants, diplômés et recruteurs.
4. **Existant :** aucun témoignage ni corpus de diplômés.
5. **À développer :** fiches éditoriales, portrait facultatif, promotion et liens professionnels consentis ; procédure simple de correction et de retrait auprès de l’équipe.
6. **Réutilisation :** titres, styles de texte et conventions de médias. Éviter un nouveau carrousel animé sans besoin établi.
7. **Données :** témoignages approuvés, date, contexte, attribution et consentement conservé hors des données publiques ; ne publier que les informations autorisées.
8. **Difficulté :** moyenne, essentiellement éditoriale.
9. **Risques et dépendances :** consentement, biais de sélection, obsolescence des fonctions ; pas d’annuaire exhaustif ni de coordonnées privées.
10. **Priorité et intégration :** évolution future, T26 en P3. Fichiers cibles conditionnels `src/data/alumni.js` et `src/pages/AlumniPage.jsx`, route `/diplomes`.

### F09 — Recherche transversale locale

1. **Problème résolu :** à mesure que les contenus augmentent, une recherche limitée aux modules ne suffit plus.
2. **Valeur ajoutée :** retrouver un module, métier, projet ou une compétence avec un seul terme.
3. **Utilisateurs :** tous les publics.
4. **Existant :** données locales exploitables, mais aucune recherche.
5. **À développer :** index dérivé en mémoire, normalisation des accents, classement simple par titre puis mots-clés, types de résultats et état vide. Commencer avec `includes` et un tri explicite ; mesurer avant tout ajout de bibliothèque.
6. **Réutilisation :** catalogue et fonctions de recherche locale de F02 si elles sont réellement partagées ; liens générés par le routeur.
7. **Données :** projection des corpus canoniques, jamais une seconde copie manuelle ; `type`, `id`, titre, termes et destination publiée.
8. **Difficulté :** moyenne.
9. **Risques et dépendances :** T13, T24 et présence réelle de plusieurs corpus ; T15 pour rechercher des projets. Ne pas indexer une route non publiée. Aucun moteur distant ni télémétrie des requêtes requis.
10. **Priorité et intégration :** évolution future, T27 en P3. Fichiers cibles conditionnels `src/lib/search.js` et `src/pages/SearchPage.jsx`, route `/recherche`. Charger l’index lorsque la recherche est utilisée si son poids le justifie.

### F10 — Parcours partageable et fiche imprimable

1. **Problème résolu :** un utilisateur perd le contexte d’un filtre ou d’une sélection lorsqu’il veut en discuter.
2. **Valeur ajoutée :** partager une exploration concrète, par exemple un catalogue filtré sur un semestre et le cloud, ou imprimer ses liens utiles.
3. **Utilisateurs :** candidats, étudiants, enseignants et recruteurs.
4. **Existant :** URLs des huit modules et brochure PDF ; aucun export de sélection.
5. **À développer :** paramètres d’URL validés, bouton de copie avec solution de secours, présentation imprimable seulement si demandée. Pas de générateur PDF ni de bibliothèque de capture par défaut.
6. **Réutilisation :** filtres de F02, routeur et liens existants.
7. **Données :** identifiants publics uniquement ; aucune réponse personnelle au quiz dans l’URL sans choix explicite.
8. **Difficulté :** faible à moyenne.
9. **Risques et dépendances :** T13, T27 si la recherche est concernée ; compatibilité du presse-papiers et distinction entre fiche personnelle et document officiel.
10. **Priorité et intégration :** évolution future, T28 en P3, dans les pages catalogue/recherche déjà livrées. Aucun composant universel d’export n’est justifié.

### F11 — Provenance et fraîcheur des informations

1. **Problème résolu :** une information exacte à une date donnée peut devenir trompeuse sans contexte de publication.
2. **Valeur ajoutée :** rendre le site crédible et permettre des mises à jour ciblées par l’équipe.
3. **Utilisateurs :** tous, particulièrement candidats et responsables pédagogiques.
4. **Existant :** commentaire de provenance dans `program.js`, brochure locale et mention de site non officiel.
5. **À développer :** métadonnées éditoriales et indications discrètes de source/date aux endroits appropriés ; liste de vérification avant chaque campagne.
6. **Réutilisation :** blocs de texte et liens existants, sans créer un composant pour une seule date.
7. **Données :** source, date de vérification réelle, statut et responsable de validation ; une date de commit n’est pas une date d’approbation institutionnelle.
8. **Difficulté :** faible techniquement, moyenne pour l’organisation.
9. **Risques et dépendances :** interlocuteur institutionnel disponible ; ne pas afficher « vérifié » sans vérification.
10. **Priorité et intégration :** MVP, T06 puis T16. Métadonnées des objets canoniques et coordonnées communes dans le fichier cible `src/data/site.js`.

### F12 — Liste personnelle de préparation à la candidature

1. **Problème résolu :** un candidat souhaite suivre sa préparation sans créer de compte.
2. **Valeur ajoutée :** cocher des étapes ou documents à partir du guide approuvé, uniquement sur son appareil.
3. **Utilisateurs :** candidats.
4. **Existant :** aucun suivi ; le quiz montre déjà un usage prudent du stockage local.
5. **À développer :** liste facultative, remise à zéro et usage sans persistance si stockage indisponible. Ne pas collecter de fichiers, notes ou pièces d’identité.
6. **Réutilisation :** données du guide F05 ; contrôles HTML natifs et styles existants.
7. **Données :** identifiants d’étapes publiques et booléens locaux, liés à une campagne/version.
8. **Difficulté :** faible à moyenne.
9. **Risques et dépendances :** T16 ; données locales effaçables et changements annuels. Aucune checklist ne certifie la recevabilité d’un dossier.
10. **Priorité et intégration :** évolution future optionnelle, T28 en P3, dans la page Admission si celle-ci a été approuvée et livrée.

## 6. Fonctionnalités déconseillées dans le périmètre actuel

| Proposition | Pourquoi l’écarter | Alternative proportionnée |
|---|---|---|
| Comptes, authentification, messagerie et réseau social de diplômés | Données personnelles, modération et backend hors périmètre | Témoignages éditoriaux et contact institutionnel |
| Dépôt de candidature ou téléversement de dossiers | Nécessite un processus institutionnel et un stockage sécurisé | Lien vers le portail officiel |
| Assistant IA répondant sur l’admission | Risque d’information inventée et coût externe sans nécessité | FAQ et recherche locale sourcées |
| CMS et base distante dès le départ | Complexité d’exploitation pour quatre développeurs et contenu limité | Fichiers de données relus en PR |
| Moteur de recherche externe et indexation distante | Disproportionné pour ce corpus | Recherche en mémoire après mesure |
| Planning « temps réel », offres d’emploi ou statistiques non alimentés | Fonctionnalités rapidement périmées ou fictives | Liens utiles et contenus datés |
| Gamification et nouvelles animations partout | Coût de maintenance et risque de dénaturer le design | Interactions utiles avec les moteurs existants |
| PWA et cache hors ligne généralisé immédiatement | Risque de servir d’anciennes admissions et besoin non établi | Site statique rapide et cache HTTP maîtrisé |

## 7. Décisions à obtenir avant développement fonctionnel

- Valider le périmètre MVP et les points d’entrée des nouvelles pages sans réorganiser l’accueil.
- Nommer un responsable éditorial et un interlocuteur institutionnel.
- Confirmer programme, admissions, stages, coordonnées et statut non officiel du site.
- Définir les règles d’égalité du quiz et sa portée uniquement exploratoire.
- Obtenir les autorisations pour projets, captures, entreprises, portraits et témoignages.
- Confirmer l’identité graphique : aucun code HEX échantillonné ne vaut charte officielle.
- Prioriser T13, T16, puis T14/T15/T24/T25 selon la disponibilité de données réelles. Reporter T26–T28 si leur valeur n’est pas démontrée.
