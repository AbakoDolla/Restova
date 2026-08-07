# Database

PostgreSQL is the source of truth for restaurants, users, menus, tables, orders, payments, customers, inventory and notifications.

The Prisma schema is in `backend/prisma/schema.prisma`. Monetary values are stored as integer cents to avoid floating-point errors. Restaurant-scoped records include a foreign key to enforce tenant boundaries in application queries.

Create a local migration with:

```bash
pnpm --filter backend prisma:generate
pnpm --filter backend prisma:migrate
```