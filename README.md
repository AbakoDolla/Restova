# Restova

**AI-powered restaurant management platform for modern restaurants.**

Restova is a Restaurant Operating System that brings restaurant operations into one reliable workspace: service, kitchen synchronization, catalog, inventory, payments and operational intelligence.

## Monorepo structure

```text
apps/
├── web-dashboard/    # Next.js administrator dashboard
├── waiter-app/       # React Native waiter/tablet application
├── kitchen-display/  # Kitchen display system
└── customer-order/   # QR-code customer ordering
backend/              # NestJS API and Prisma data layer
packages/
├── ui/               # Shared Restova design system
├── types/            # Shared domain types
└── utils/            # Shared utilities
infrastructure/       # Docker, Nginx and deployment assets
docs/                 # Architecture, database, API and roadmap
tests/                # Cross-package and integration tests
```

## Quick start

### Requirements

- Node.js 20+
- pnpm 10+
- Docker and Docker Compose

### Local development

```bash
cp .env.example .env
docker compose up -d postgres redis
pnpm install
pnpm --filter backend prisma:generate
pnpm --filter backend prisma:migrate
pnpm dev
```

The API runs on `http://localhost:4000`. The dashboard runs on `http://localhost:3000` once its app dependencies are installed.

### Useful commands

```bash
pnpm build
pnpm lint
pnpm test
pnpm typecheck
pnpm docker:validate
```

## Architecture principles

- **Modular backend:** each business capability owns its module, API surface and application logic.
- **Clean boundaries:** transport, application services, domain concepts and persistence are kept separable.
- **Type safety:** TypeScript and Prisma types are the source of truth for application contracts.
- **Secure by default:** validated configuration, short-lived access tokens, hashed passwords, least-privilege roles and audit-friendly events.
- **Operational resilience:** PostgreSQL is the source of truth, Redis supports transient workloads, and Socket.io broadcasts real-time operational changes.

See [docs/architecture.md](docs/architecture.md) for the detailed system view.

## License

Restova is released under the MIT License. See [LICENSE](LICENSE).