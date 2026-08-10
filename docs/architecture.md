# Architecture technique de Restova

**Statut :** fondation Sprint 0 — source normative avec les ADR et le PRD

**Dernière mise à jour :** 2026-08-10

## Objectifs

Restova sert quatre surfaces opérationnelles sur un seul modèle métier multi-tenant : dashboard manager, application serveur, écran cuisine (KDS) et menu/commande client. L'architecture privilégie l'isolation des restaurants, la cohérence des commandes, une latence salle-cuisine inférieure à une seconde et une dégradation gracieuse lorsque Redis ou le réseau client sont indisponibles.

## Vue système

```mermaid
flowchart LR
  Dashboard[Dashboard Manager\nNext.js]
  Waiter[Waiter App\nReact Native]
  KDS[Kitchen Display\nNext.js]
  Customer[Customer Order\nNext.js]

  Dashboard --> Edge[API REST v1 / Socket.io]
  Waiter --> Edge
  KDS --> Edge
  Customer --> Edge

  Edge --> Backend[Backend modulaire\nNestJS]
  Backend --> PG[(PostgreSQL\nsource de vérité)]
  Backend --> Redis[(Redis\ncache, coordination, pub/sub)]
  Backend --> Socket[Socket.io\nrooms restaurant:*]
  Socket --> Dashboard
  Socket --> Waiter
  Socket --> KDS
  Socket --> Customer
```

Nginx termine TLS et route HTTP/WebSocket en production. Le backend est stateless ; PostgreSQL reste la source de vérité. Redis ne doit jamais être requis pour reconstruire l'état durable d'une commande.

## Monorepo et responsabilités

| Zone | Responsabilité | Ne doit pas contenir |
|---|---|---|
| `apps/web-dashboard` | Administration, catalogue, salle, rapports | Règles métier dupliquées |
| `apps/waiter-app` | Prise de commande touch-first et file offline | Décision d'autorisation finale |
| `apps/kitchen-display` | Flux cuisine temps réel | Mutation directe de la DB |
| `apps/customer-order` | Menu QR, parcours client | Données privées d'un tenant |
| `packages/types` | Contrats, enums et DTO partagés | Dépendance Nest/Prisma/UI |
| `packages/utils` | Règles pures et déterministes | I/O, état global, framework |
| `packages/ui` | Tokens et composants accessibles | Appels réseau et règles métier |
| `backend` | Auth, autorisation, cas d'usage, persistance, événements | Logique métier dans les controllers |

Voir [ADR-001](adr/001-monorepo.md).

## Flux d'implémentation obligatoire

Toute capability suit cet ordre :

1. **Types** — contrats et états dans `packages/types`.
2. **Utils/domain** — invariants purs, dont `canTransition`, dans `packages/utils`.
3. **Repository** — accès Prisma toujours contraint par `restaurantId`.
4. **Service** — transaction, autorisation contextuelle et orchestration.
5. **Controller/gateway** — validation transport, mapping et réponse.
6. **Tests** — unitaires, intégration DB, isolation cross-tenant et E2E ciblé.

Un controller ne construit pas de requête Prisma. Un repository ne décide pas d'un rôle. Une UI ne redéfinit pas la state machine.

## Backend modulaire

Chaque module NestJS possède ses DTO, repository, service, controller et tests. Les dépendances entre modules passent par des interfaces explicites. Les mutations métier critiques s'exécutent dans une transaction PostgreSQL : mise à jour de commande, journal de statut, audit et enregistrement d'un événement à publier.

Ordre global des guards :

```text
JwtAuthGuard -> TenantGuard -> RolesGuard -> controller
```

Le `restaurantId` est dérivé du token vérifié. Il n'est jamais accepté depuis le body comme preuve d'autorisation.

## Multi-tenancy

Le MVP utilise une base et un schéma partagés. Toute donnée appartenant à un restaurant porte `restaurantId`, avec index composites adaptés. Une requête tenant-scoped sans filtre de tenant est un défaut de sécurité bloquant. Les relations indirectes (`OrderItem`, par exemple) doivent être validées par un parent appartenant au même restaurant ou dénormaliser `restaurantId` lorsque cela réduit le risque. Voir [ADR-002](adr/002-shared-database-multitenancy.md) et [database.md](database.md).

## Temps réel

Après commit durable, le backend émet des événements Socket.io dans des rooms dérivées côté serveur :

- `restaurant:{restaurantId}` — événements communs ;
- `restaurant:{restaurantId}:kitchen` — tickets et alertes KDS ;
- `restaurant:{restaurantId}:waiters` — statuts prêts et changements de salle ;
- `user:{userId}` — notification privée.

L'abonnement exige un JWT valide ; le client ne choisit jamais librement un autre `restaurantId`. Les événements transportent un `eventId`, un `occurredAt`, une `version` et un payload minimal. À la reconnexion, le client refetch l'état REST avant de rejouer sa file locale. Voir [ADR-004](adr/004-socketio-rooms.md) et [ADR-005](adr/005-offline-command-queue.md).

## Résilience et observabilité

- PostgreSQL est requis ; Redis est un accélérateur et un bus éphémère.
- Chaque requête reçoit un `requestId`, propagé aux logs et erreurs.
- Les mutations rejouables acceptent une clé d'idempotence.
- Aucun mot de passe, token, cookie, donnée carte ou PII inutile n'est loggé.
- Les métriques minimales sont latence p95, taux 5xx, reconnexions Socket, commandes bloquées et échecs de file offline.
- Les migrations sont appliquées séparément avant le déploiement applicatif et disposent d'un plan de rollback.

## Contraintes de Sprint 1

La fondation doit être validée avant tout métier paiement ou inventaire. L'ordre P0 est : schéma Prisma canonique, types et state machine pure, auth/guards, helper tenant Prisma, puis rooms Socket.io. Les modules Payment et Inventory restent des coquilles tant que ces prérequis ne sont pas mergés.
