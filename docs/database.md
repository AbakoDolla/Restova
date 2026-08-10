# Modèle de données PostgreSQL

**Décision :** PostgreSQL + Prisma, base partagée et isolation par `restaurantId`.

**Important :** ce document décrit la cible Sprint 1. Le schéma actuel doit être aligné par migration avant toute feature métier.

## Règles globales

- UUID pour les identifiants publics ; timestamps UTC `createdAt`/`updatedAt`.
- Montants en unités mineures entières (`priceCents`, `totalCents`), jamais en flottants.
- Toute donnée tenant-owned porte `restaurantId`, directement ou via une contrainte parent vérifiée.
- Unicité métier généralement composite avec `restaurantId`.
- Suppression logique (`archivedAt`/`isActive`) pour les produits, utilisateurs et données référencées par l'historique.
- Aucune requête métier tenant-scoped sans prédicat `restaurantId`.
- Les transitions de commande utilisent transaction + contrôle de version pour éviter le double clic KDS.

## Quinze entités de fondation

| # | Entité | Champs/relations essentiels | Scope tenant et index attendus |
|---:|---|---|---|
| 1 | `Restaurant` | name, slug, country, currency, timezone | `UNIQUE(slug)` |
| 2 | `User` | restaurantId, email, passwordHash, role, isActive | `UNIQUE(restaurantId,email)`, `INDEX(restaurantId,role)` |
| 3 | `RefreshToken` | restaurantId, userId, tokenHash, familyId, expiresAt, revokedAt | `UNIQUE(tokenHash)`, `INDEX(userId,familyId)`, `INDEX(expiresAt)` |
| 4 | `Table` | restaurantId, number, name, zone, capacity, qrToken, isActive | `UNIQUE(restaurantId,number)`, `UNIQUE(qrToken)`, `INDEX(restaurantId,isActive)` |
| 5 | `Category` | restaurantId, name, color, icon, sortOrder, isActive | `UNIQUE(restaurantId,name)`, `INDEX(restaurantId,sortOrder)` |
| 6 | `Product` | restaurantId, categoryId, name, priceCents, available, prepMinutes, allergens | `INDEX(restaurantId,categoryId,available)`, `INDEX(restaurantId,name)` |
| 7 | `Order` | restaurantId, tableId, waiterId, orderNumber, status, totalCents, version | `UNIQUE(restaurantId,orderNumber)`, `INDEX(restaurantId,status,createdAt)`, `INDEX(restaurantId,tableId,status)` |
| 8 | `OrderItem` | restaurantId, orderId, productId, quantity, unitPriceCents, notes | `INDEX(restaurantId,orderId)`, snapshot nom/prix conservé |
| 9 | `OrderStatusHistory` | restaurantId, orderId, fromStatus, toStatus, changedById, reason | `INDEX(restaurantId,orderId,createdAt)` |
| 10 | `Payment` | restaurantId, orderId, method, status, amountCents, transactionRef | `INDEX(restaurantId,orderId)`, référence unique par provider si renseignée |
| 11 | `Customer` | restaurantId, name, email, phone | `INDEX(restaurantId,email)`, pas d'unicité globale de PII |
| 12 | `Inventory` | restaurantId, productId, quantity, unit, lowStockAt | `UNIQUE(restaurantId,productId)`, `INDEX(restaurantId,quantity)` |
| 13 | `StockMovement` | restaurantId, inventoryId, delta, reason, actorId | `INDEX(restaurantId,inventoryId,createdAt)` |
| 14 | `Notification` | restaurantId, userId, type, payload, readAt | `INDEX(restaurantId,userId,readAt,createdAt)` |
| 15 | `AuditLog` | restaurantId, actorId, action, entityType, entityId, metadata | `INDEX(restaurantId,createdAt)`, `INDEX(restaurantId,entityType,entityId)` |

Les rôles sont un enum canonique pour le MVP (`OWNER`, `MANAGER`, `WAITER`, `CHEF`, `CASHIER`; `SUPER_ADMIN` réservé à l'exploitation). Si une table `Role` est conservée, son usage ne doit pas rendre un rôle global ambigu entre tenants.

## État de commande canonique

```text
DRAFT -> SENT_TO_KITCHEN -> IN_PREPARATION -> READY -> SERVED -> PAID -> CLOSED
   \             \                 \            \
    +-------------- transitions autorisées vers CANCELLED selon rôle
```

L'enum Prisma doit être strictement identique aux types partagés : `DRAFT`, `SENT_TO_KITCHEN`, `IN_PREPARATION`, `READY`, `SERVED`, `PAID`, `CLOSED`, `CANCELLED`. Voir [order-state-machine.md](order-state-machine.md).

## Pattern de requête tenant-safe

```ts
await prisma.order.findFirstOrThrow({
  where: { id: orderId, restaurantId: tenant.restaurantId },
});
```

Un `findUnique({ where: { id } })` seul est interdit pour une ressource tenant-owned. Les créations prennent `restaurantId` du contexte authentifié. Les relations entrantes (table, produit, utilisateur) sont vérifiées dans le même tenant avant écriture.

## Transactions, concurrence et audit

Une transition de commande doit atomiquement :

1. relire l'ordre avec `restaurantId`, statut et version attendue ;
2. vérifier `canTransition` et la permission ;
3. mettre à jour statut/version ;
4. insérer `OrderStatusHistory` et `AuditLog` ;
5. persister l'identifiant de l'événement à publier après commit.

Le second acteur sur une version obsolète reçoit `409 CONFLICT`. Les paiements et mouvements de stock seront implémentés uniquement après validation de cette fondation.

## Migrations

- Une migration par changement cohérent, SQL relu dans la PR.
- Les renommages d'enum sensibles suivent expand → migrate data → contract.
- CI exécute `prisma validate`/`prisma generate`; les tests d'intégration utilisent une base isolée.
- Ne jamais exécuter `prisma migrate dev` contre staging ou production.
