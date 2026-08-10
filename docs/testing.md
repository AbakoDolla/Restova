# Stratégie de tests Restova

## Objectifs de qualité

Les tests protègent en priorité l'isolation tenant, la state machine, les permissions et l'absence de perte/double traitement. Un test vert ne remplace pas une contrainte de base ou un guard ; les protections sont superposées.

## Pyramide

1. **Unitaires** — fonctions pures de `packages/utils`, services avec ports mockés, mapping DTO.
2. **Intégration** — repositories Prisma sur PostgreSQL de test, transactions, contraintes et guards.
3. **Contract/API** — statut HTTP, enveloppe d'erreur, validation, rotation JWT.
4. **E2E** — service critique : onboarding → commande → cuisine → service → paiement/clôture lorsque ces modules existent.
5. **UI ciblés** — interactions critiques, accessibilité, reconnexion et file offline.

## Commandes de référence

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Avant les tests Prisma : `pnpm db:generate`. Les tests d'intégration utilisent une URL dédiée, jamais la DB de développement ou production.

## State machine

`canTransition(from, to)` exige **100 % de couverture lignes, branches, fonctions et statements**. Tester explicitement les 64 couples des huit états, les self-transitions, les états terminaux et l'immuabilité de la table d'adjacence. Les permissions par rôle ont une matrice séparée, avec contraintes waiter assigné/approbation manager.

## Isolation cross-tenant obligatoire

Pour toute ressource tenant-owned, créer au minimum les restaurants A et B puis vérifier :

- une liste A n'inclut aucune donnée B ;
- get/update/delete A sur un id B répond 404 ;
- une relation A ne peut pas référencer table, produit ou user B ;
- l'ID de tenant envoyé dans le body est ignoré/rejeté ;
- l'utilisateur/socket A ne reçoit aucun événement B ;
- les clés d'idempotence sont scoppées par tenant.

Un seul test « happy path » tenant n'est pas suffisant. Toute régression cross-tenant est P0 et bloque le merge.

## Auth

Couvrir : signup atomique restaurant+owner, email normalisé, bcrypt cost 12, mauvais credentials génériques, access 15 min, refresh 30 j, rotation, détection de réutilisation, double refresh concurrent, token révoqué, utilisateur désactivé, issuer/audience erronés, role 403, CORS/Origin et rate limit.

## Repositories et services

- Le repository reçoit un `TenantContext` explicite et ajoute le filtre.
- Les tests d'intégration démontrent les index/contraintes d'unicité composites.
- Les transactions critiques vérifient rollback et concurrence optimiste.
- Les services testent règle métier et permissions sans dépendre de HTTP.
- Les controllers testent validation et mapping, pas les règles déjà couvertes.

## Socket.io et offline

Tester handshake invalide, rooms calculées serveur, expiration/reconnexion, ordre/duplication d'événements, version obsolète et rattrapage REST. Pour la file offline : ordre FIFO, persistance, backoff, idempotence, payload divergent et retrait uniquement après succès définitif.

## Couverture et stabilité

- Règles critiques (state machine, tenant helper, rotation refresh) : 100 % branches ciblées.
- Code métier nouveau : objectif ≥ 80 % lignes/branches, sans réduire la couverture existante.
- Aucun test ne dépend de l'ordre, de l'heure locale ou d'un service externe réel.
- Horloge, UUID et réseau sont injectés/fakés.
- Pas de snapshot massif pour masquer une assertion métier.

## Definition of Done test

Une PR n'est mergeable que si lint, typecheck, tests et build sont verts, avec tests négatifs de permission/isolation, documentation mise à jour, migration revue et preuve UI lorsque pertinente. Un test ignoré (`skip`, `todo`) doit avoir une issue liée et ne peut pas couvrir un critère P0.
