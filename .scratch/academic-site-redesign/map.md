# Refonte éditoriale du site académique de Karen Pelletier

Label: wayfinder:map

## Destination

Disposer d'un prototype bilingue desktop/mobile validé et d'un brief de design complet, prêt à être implémenté pour refondre le site académique de Karen Pelletier. La carte s'arrête avant l'implémentation de production.

## Notes

- Domaine : site public d'une chercheuse en médias sociaux et communication.
- Public prioritaire : chercheurs, partenaires académiques et comités de recrutement ; étudiants, médias et grand public en second.
- Parcours prioritaire : comprendre le positionnement de recherche, vérifier la crédibilité académique, puis accéder aux publications, au CV ou au contact.
- Ton : 70 % autorité académique, 30 % chaleur personnelle ; esthétique éditoriale contemporaine conservant une palette chaleureuse sans codes lifestyle.
- Langues : anglais par défaut et français disponible ; les publications conservent leur titre original.
- Surfaces prévues : accueil éditorial et archive de publications ; projets et enseignements restent sur l'accueil tant que leur volume est modeste.
- Photographie : un portrait professionnel de Karen comme seul visuel humain principal ; aucune image de stock.
- Mouvement : animations discrètes au service de la hiérarchie et de l'orientation, avec réduction de mouvement respectée.
- Technique : Astro, Tailwind et GitHub Pages sont conservés ; DaisyUI ne doit pas dicter l'identité ; aucun CMS à ce stade.
- Qualité : WCAG 2.2 AA, navigation clavier, contraste vérifié, performance mobile et absence de dépendances externes fragiles.
- Contenu : réorganiser, clarifier et traduire les contenus fournis est autorisé ; aucun fait académique ne doit être inventé et toute formulation substantielle doit être validée.
- Mode de travail : planification uniquement. Consulter `wayfinder`, `grilling`, `domain-modeling`, `prototype` et `impeccable` selon le type de ticket.
- Tracker : fichiers Markdown locaux uniquement ; aucune écriture GitHub.

## Decisions so far

<!-- Les décisions résolues seront indexées ici par leur nom et un lien vers leur ticket. -->

- [Rassembler et valider le corpus académique réel](./issues/01-rassembler-corpus-academique.md) — Le CV anglais et le portrait fourni forment le corpus canonique ; l'identité, les contenus publics, la confidentialité et les règles de liens sont fixés.
- [Choisir le langage visuel éditorial](./issues/02-choisir-langage-visuel-editorial.md) — La variante I « Opening Current » est retenue : accueil chaud sans portrait inspiré de l'original, vague beige bordée d'olive, typographie éditoriale de H et longue page académique indexée.

## Not yet specified

- Le système final de composants et le modèle de données ne pourront être spécifiés qu'après validation de l'architecture et des prototypes.
- Les choix typographiques définitifs, leur licence et leur mode d'hébergement dépendront du concept visuel retenu.

## Out of scope

- Implémentation du site de production, migration du code, déploiement et publication.
- Création ou invention de contenus, résultats, titres, affiliations ou références académiques.
- Ajout d'un CMS, d'un backend ou de fonctionnalités éditoriales privées.
