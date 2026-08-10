# Sprint 0 — registre des 14 issues de fondation

Ce registre reconstitue le périmètre de fondation validable avant Sprint 1. Les cases indiquent les artefacts présents dans cette branche ; elles ne remplacent pas la revue humaine.

| ID | Priorité | Issue | Critères de sortie | État |
|---|---|---|---|---|
| S0-01 | P0 | Formaliser l'architecture système | Diagramme 4 clients → API → backend → PG/Redis ; boundaries | ✅ |
| S0-02 | P0 | Décider le monorepo pnpm | Apps/packages/backend documentés, ADR-001 | ✅ |
| S0-03 | P0 | Décider l'isolation multi-tenant | Shared DB, `restaurantId`, stratégie d'index/tests, ADR-002 | ✅ |
| S0-04 | P0 | Choisir la base durable | PostgreSQL/Prisma et stratégie migrations, ADR-003 | ✅ |
| S0-05 | P0 | Canoniser la state machine | 8 états, graphe, matrice permissions et invariants | ✅ docs / ⏭ implémentation Sprint 1 |
| S0-06 | P0 | Définir l'API v1 | Ressources, pagination, idempotence, erreur standard | ✅ |
| S0-07 | P0 | Définir auth et threat model | JWT 15m/30d, bcrypt12, guards, rotation, menaces | ✅ docs / ⏭ implémentation Sprint 1 |
| S0-08 | P0 | Décider le temps réel | Rooms tenant-safe, enveloppe événement, ADR-004 | ✅ docs / ⏭ implémentation Sprint 1 |
| S0-09 | P1 | Décider la stratégie offline | Queue durable, idempotence, replay/refetch, ADR-005 | ✅ docs |
| S0-10 | P0 | Cartographier la base | 15 entités, relations et index multi-tenant | ✅ cible / ⏭ migration Sprint 1 |
| S0-11 | P1 | Définir le design system | Tokens marque, accessibilité, tactile/KDS | ✅ |
| S0-12 | P0 | Établir stratégie tests | Pyramide, isolation A/B, 100 % state machine | ✅ |
| S0-13 | P0 | Configurer environnements et CI | `.env.example`, `arena/**`, lint/typecheck/test/build | ✅ |
| S0-14 | P0 | Établir le contrat agent et DoD PR | `AGENTS.md`, template PR, handover | ✅ |

## Gate de sortie Sprint 0

- [x] PRD présent et référencé comme source produit.
- [x] Décisions structurantes documentées dans cinq ADR.
- [x] État de commande canonique sans ambiguïté documentaire.
- [x] Menace cross-tenant et tests négatifs obligatoires.
- [x] Convention API et erreur stable.
- [x] Variables d'environnement documentées sans secret.
- [x] CI exécutable sur les branches Arena.
- [x] Contrat types → utils → repository → service → controller → tests.
- [ ] Revue humaine et merge de la PR Sprint 0.

La migration Prisma, la règle `canTransition`, l'auth, le helper tenant et Socket.io sont volontairement des issues P0 Sprint 1. Les modules Payment/Inventory métier restent hors scope jusqu'à leur validation.
