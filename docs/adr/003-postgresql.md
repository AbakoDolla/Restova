# ADR-003 — PostgreSQL comme source de vérité

- **Statut :** accepté
- **Date :** 2026-08-10
- **Décideurs :** Restova Architecture

## Contexte

Commandes, paiements, inventaire et audit ont des relations fortes, des invariants transactionnels et des mutations concurrentes. Le KDS doit survivre aux doublons et Redis peut être indisponible sans perdre de commande.

## Décision

Utiliser PostgreSQL 16 comme stockage durable et Prisma comme ORM/migrations. Redis reste un cache, mécanisme de coordination/pub-sub éphémère et ne porte aucune donnée irrécupérable.

Principes :

- foreign keys et contraintes d'unicité en DB ;
- montants en cents entiers, dates UTC ;
- transactions pour transitions/audit et plus tard paiements/stock ;
- contrôle de version optimiste pour concurrence KDS ;
- index composites tenant + pattern de requête ;
- migrations relues, compatibles et déployées séparément.

## Conséquences

### Positives

- ACID pour les workflows critiques.
- Modèle relationnel naturel et requêtes analytics accessibles.
- Écosystème mature de sauvegarde, réplication et observabilité.

### Négatives / mitigations

- Migrations d'enums et grosses tables demandent de la discipline : expand/migrate/contract.
- Prisma peut masquer le SQL : revue du SQL généré et métriques de requêtes lentes.
- Montée en charge verticale initiale : stateless backend, pool et index préparent la suite.

## Alternatives rejetées

- MongoDB comme source principale : intégrité relationnelle et transactions moins naturelles pour ce domaine.
- Redis comme primaire : durabilité et reconstruction insuffisantes.
- SQLite : adapté au prototypage local, pas à la concurrence multi-tenant du MVP.
