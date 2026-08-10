# Contrat des agents IA — Restova

Ce fichier s'applique à tout le dépôt. Une instruction plus locale peut préciser le style, jamais affaiblir les règles de sécurité ou d'isolation.

## Avant de modifier

Lire dans cet ordre :

1. `docs/PRD.md`
2. `docs/architecture.md`
3. `docs/order-state-machine.md`
4. `docs/database.md`, `docs/api.md`, `docs/security.md`, `docs/testing.md`
5. les ADR dans `docs/adr/`
6. l'issue GitHub assignée et le code voisin

Vérifier la branche assignée, `git status` et les changements existants. Ne jamais écraser le travail non lié d'un autre contributeur.

## Workflow obligatoire

Implémenter une capability dans cet ordre :

```text
packages/types
  -> packages/utils (règles pures)
  -> backend repository (Prisma tenant-safe)
  -> backend service (cas d'usage/transaction/permission)
  -> backend controller ou gateway (transport/validation)
  -> tests unitaires + intégration + isolation cross-tenant
  -> UI/E2E/documentation si dans le scope
```

Ne pas importer Prisma/Nest/React dans `packages/types` ou les règles pures de `packages/utils`. Ne pas mettre de logique métier dans les controllers, gateways ou composants UI.

## Invariants non négociables

- Les huit statuts canoniques sont ceux de `docs/order-state-machine.md`; aucune variante locale.
- `restaurantId` vient du contexte JWT vérifié et borne chaque requête tenant-owned.
- Ne jamais autoriser un accès avec un `restaurantId` fourni par le body.
- Toute feature de données ajoute des tests négatifs restaurant A → ressource B.
- JWT access 15 min, refresh 30 j avec rotation ; bcrypt cost 12.
- Les rooms Socket.io sont calculées côté serveur depuis l'identité authentifiée.
- PostgreSQL est la source de vérité ; Redis/Socket.io ne garantissent pas la durabilité.
- Les mutations offline sont idempotentes et revalidées côté serveur.
- Argent, annulation, prix et stock sont auditables ; aucun secret/PII sensible dans les logs.
- Aucune implémentation métier Payment ou Inventory avant validation des fondations P0.

## Discipline de scope

Une issue = un changement cohérent. Ne pas ajouter une abstraction « au cas où », une nouvelle dépendance sans justification, ni refactorer un module non lié. En cas de contradiction, arrêter et documenter la décision ; un changement d'architecture nécessite un ADR.

Respecter l'ordre P0 de fondation :

1. schéma Prisma aligné sur la state machine ;
2. types + `canTransition` couvert à 100 % ;
3. auth signup/login/refresh + guards ;
4. helper Prisma tenant-safe ;
5. rooms Socket.io sécurisées.

## Validation avant livraison

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Puis vérifier le diff, l'absence de secrets, les migrations, la documentation et les critères de l'issue. Ne pas affirmer qu'une commande est verte sans l'avoir exécutée. Signaler précisément toute commande impossible et sa cause.

## Definition of Done

- Critères d'acceptation de l'issue couverts.
- Types partagés et API documentés.
- Erreurs conformes à `docs/api.md`.
- Permissions et isolation cross-tenant testées.
- Concurrence/idempotence/audit traités si mutation critique.
- Lint, typecheck, tests et build verts.
- PR focalisée, avec risques et rollback.
