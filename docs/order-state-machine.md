# State machine canonique des commandes

Ce document est normatif. Prisma, `packages/types`, `packages/utils`, l'API et toutes les interfaces doivent employer exactement les mêmes huit états.

## États

| État | Sens |
|---|---|
| `DRAFT` | Commande en composition, invisible de la cuisine |
| `SENT_TO_KITCHEN` | Commande durable envoyée et visible sur le KDS |
| `IN_PREPARATION` | Commande acceptée par la cuisine |
| `READY` | Préparation terminée, serveur notifié |
| `SERVED` | Service à table confirmé |
| `PAID` | Total intégralement encaissé |
| `CLOSED` | Commande clôturée et immuable |
| `CANCELLED` | Commande annulée avec raison ; état terminal |

## Graphe de transitions

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> SENT_TO_KITCHEN: send
  DRAFT --> CANCELLED: cancel
  SENT_TO_KITCHEN --> IN_PREPARATION: accept
  SENT_TO_KITCHEN --> CANCELLED: cancel
  IN_PREPARATION --> READY: mark ready
  IN_PREPARATION --> CANCELLED: manager cancel
  READY --> SERVED: confirm served
  READY --> CANCELLED: manager cancel
  SERVED --> PAID: record full payment
  PAID --> CLOSED: close
  CLOSED --> [*]
  CANCELLED --> [*]
```

Toutes les autres transitions, y compris les retours arrière, sont interdites. Une correction après envoi produit une mutation auditée ou une annulation explicite, jamais un recul silencieux de statut.

## Table de transitions et permissions

| De | Vers | OWNER | MANAGER | WAITER | CHEF | CASHIER | Contraintes |
|---|---|:---:|:---:|:---:|:---:|:---:|---|
| DRAFT | SENT_TO_KITCHEN | ✓ | ✓ | ✓ | — | — | Waiter assigné, ≥1 item disponible |
| DRAFT | CANCELLED | ✓ | ✓ | ✓ | — | — | Waiter assigné, raison obligatoire |
| SENT_TO_KITCHEN | IN_PREPARATION | ✓ | ✓ | — | ✓ | — | Version attendue |
| SENT_TO_KITCHEN | CANCELLED | ✓ | ✓ | approbation | — | — | Raison + audit manager si waiter |
| IN_PREPARATION | READY | ✓ | ✓ | — | ✓ | — | Version attendue |
| IN_PREPARATION | CANCELLED | ✓ | ✓ | — | — | — | Raison obligatoire + alerte cuisine |
| READY | SERVED | ✓ | ✓ | ✓ | — | — | Waiter assigné |
| READY | CANCELLED | ✓ | ✓ | — | — | — | Raison obligatoire |
| SERVED | PAID | ✓ | ✓ | ✓ | — | ✓ | Paiements validés = total ; waiter assigné |
| PAID | CLOSED | ✓ | ✓ | — | — | ✓ | Audit présent, aucune dette |

`SUPER_ADMIN` n'est pas un rôle opérationnel et n'effectue pas de transition restaurant hors procédure de support auditée. Un rôle `CUSTOMER`, s'il existe dans les types historiques, ne possède aucune transition MVP.

## Contrat de la règle pure

Sprint 1 doit exposer une règle déterministe unique dans `packages/utils` :

```ts
canTransition(from: OrderStatus, to: OrderStatus): boolean
```

La table d'adjacence est immutable et couverte à 100 %, y compris les 64 couples d'états, les terminaux et les self-transitions. La permission par rôle est une règle distincte : une transition structurellement valide peut rester interdite à l'acteur.

## Invariants

- `CLOSED` et `CANCELLED` sont terminaux.
- Aucun statut n'est accepté depuis une chaîne libre.
- `SENT_TO_KITCHEN` n'est enregistré qu'après validation et persistance des items.
- `PAID` exige que la somme des paiements validés égale `totalCents`.
- Toute annulation exige une raison non vide.
- Toute transition écrit `from`, `to`, acteur, date, raison éventuelle et version.
- Le broadcast Socket.io intervient après commit ; un client refetch en cas d'événement manqué.
- Les changements concurrents utilisent une version optimiste et renvoient `409` au perdant.

## Changement de la state machine

Toute évolution nécessite dans la même PR : ADR ou justification, types partagés, migration Prisma, utilitaire, matrice permissions, tests exhaustifs, documentation API et stratégie de compatibilité des clients offline.
