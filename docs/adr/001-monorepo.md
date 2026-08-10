# ADR-001 — Monorepo pnpm

- **Statut :** accepté
- **Date :** 2026-08-10
- **Décideurs :** Restova Architecture

## Contexte

Restova livre quatre clients (dashboard, serveur, KDS, customer order), un backend et des contrats communs. Les statuts de commande, rôles et composants visuels ne doivent pas diverger entre dépôts, tandis que chaque application doit pouvoir être construite séparément.

## Décision

Utiliser un monorepo pnpm avec workspaces :

- `apps/*` pour les surfaces clientes ;
- `backend` pour NestJS/Prisma ;
- `packages/types` pour les contrats sans framework ;
- `packages/utils` pour les règles pures ;
- `packages/ui` pour tokens/composants ;
- `infrastructure`, `docs` et `tests` pour les préoccupations transverses.

Les dépendances internes utilisent `workspace:*`. Le lockfile racine est la seule résolution autorisée. CI exécute les gates depuis la racine.

## Conséquences

### Positives

- Une PR atomique peut faire évoluer type, implémentation et clients.
- Installation et CI reproductibles.
- State machine et design system partageables sans publication prématurée.
- Refactors et recherche cross-app facilités.

### Négatives / mitigations

- CI peut construire plus que nécessaire : introduire filtrage/cache seulement lorsque mesuré.
- Risque de couplage : types/utils restent sans framework et les apps n'importent pas le backend.
- Versions React différentes entre web/mobile : `packages/ui` doit déclarer ses peers avec soin avant partage mobile.

## Alternatives rejetées

- Polyrepo : synchronisation/versionnement des contrats trop coûteux au MVP.
- Nx/Turborepo dès Sprint 0 : puissance non nécessaire ; pnpm suffit, décision réversible si les temps CI l'exigent.
