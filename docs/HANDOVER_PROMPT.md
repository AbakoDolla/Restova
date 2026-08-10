# Handover — Restova Sprint 0 → Sprint 1

Copier ce document comme contexte du prochain agent, puis lui attribuer **une seule issue P0** à la fois.

## Mission et état

Tu es Lead Architecte Tech de Restova, Restaurant OS. Le PRD est dans `docs/PRD.md`. La fondation Sprint 0 documente l'architecture, la sécurité, la base cible, l'API, la state machine, les tests, les environnements, le design system et cinq ADR. Le code métier Sprint 1 n'est pas encore implémenté.

Commence par vérifier la branche réellement assignée par l'environnement, `git status`, la PR ouverte et les issues GitHub. Ne change jamais de branche si l'environnement Arena impose une branche de session.

## Sources normatives

1. `AGENTS.md`
2. `docs/PRD.md`
3. `docs/architecture.md`
4. `docs/order-state-machine.md`
5. `docs/database.md`
6. `docs/api.md`
7. `docs/security.md`
8. `docs/testing.md`
9. `docs/environments.md`
10. `docs/adr/001-005`

En cas de divergence, ouvrir une discussion/ADR au lieu d'inventer un troisième contrat.

## Décisions irréversibles à respecter

- Monorepo pnpm : `apps/*`, `backend`, `packages/*`.
- PostgreSQL/Prisma, base et schéma partagés, isolation stricte par `restaurantId`.
- State machine exacte : `DRAFT → SENT_TO_KITCHEN → IN_PREPARATION → READY → SERVED → PAID → CLOSED`, plus terminal `CANCELLED`.
- JWT access 15 min ; refresh 30 jours avec rotation/reuse detection ; bcrypt cost 12.
- Guards : JwtAuthGuard → TenantGuard → RolesGuard ; autorisation contextuelle dans le service.
- Socket.io rooms calculées côté serveur par restaurant/rôle/user.
- Queue offline locale, FIFO, idempotente ; REST/PG restent source de vérité.
- Toute ressource ajoute des tests cross-tenant restaurant A/B.
- Flux : types → utils → repository → service → controller/gateway → tests.
- Aucun métier Payment/Inventory avant validation de toutes les fondations P0.

## Backlog P0 Sprint 1 — ordre de dépendance

### 1. Aligner le schéma Prisma sur le domaine canonique

Remplacer les anciens statuts, ajouter les entités/champs/index nécessaires (notamment refresh tokens, historique statut/audit et version optimiste), garantir `restaurantId`, produire une migration relue et `prisma validate`. Prévoir la stratégie expand/migrate/contract si des données existent. Ne pas implémenter les services métier.

### 2. Implémenter types + utils de state machine

Déclarer la constante/type `OrderStatus` une seule fois dans `packages/types`. Implémenter `canTransition(from,to)` pur et immutable dans `packages/utils`, sans Prisma/Nest. Tester les 64 couples et atteindre 100 % lignes/branches/fonctions/statements. Séparer transition structurelle et permission par rôle.

### 3. Auth foundation

Implémenter `signup-restaurant`, `login`, `refresh` avec rotation atomique et détection de reuse, logout minimal, bcrypt12, access 15m/refresh 30d, DTO validation et erreur standard. Ajouter JwtAuthGuard, TenantGuard, RolesGuard/decorator. Tests : onboarding atomique, mauvais login générique, rotation concurrente, révocation, rôles et isolation A/B.

### 4. PrismaService tenant helper

Introduire un `TenantContext` et une API/repository helper qui rend le filtre `restaurantId` explicite et difficile à oublier. Couvrir list/get/create/update/delete et relations cross-tenant. Ne pas proposer un bypass global implicite ; les tâches SUPER_ADMIN utilisent une voie séparée et auditée.

### 5. Socket.io foundation rooms

Authentifier le handshake, dériver les rooms `restaurant:{id}`, `:kitchen`, `:waiters`, `user:{id}` côté serveur, définir l'enveloppe d'événement versionnée, et tester qu'un client A ne rejoint/reçoit jamais B. Pas encore de logique KDS métier.

## Critères de PR

Pour chaque issue : scope focalisé, issue liée, types avant backend, tests négatifs, docs ajustées, aucun secret, et :

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

La PR décrit risque, migration et rollback. Ne jamais annoncer 100 % de couverture sans rapport mesuré.

## Points d'attention du dépôt initial

Le schéma Prisma historique utilise encore `PENDING`, `CONFIRMED`, `PREPARING`, `COMPLETED` : il n'est pas canonique. Les modules backend sont des coquilles. Les packages partagés contiennent seulement des bases. Cette divergence est volontairement traitée par les deux premières issues P0 ; ne bâtir aucun workflow Order dessus avant leur merge.
