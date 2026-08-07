# Restova architecture

## Context

Restova serves four operational surfaces from one domain model: the manager dashboard, the waiter application, the kitchen display and guest QR ordering.

## Runtime

- **Next.js** powers browser surfaces and server-rendered dashboard pages.
- **React Native + NativeWind** powers the waiter/tablet application.
- **NestJS** provides the API and keeps business capabilities in modules.
- **Prisma + PostgreSQL** provide the durable relational model.
- **Redis** is used for cache, transient queues and coordination.
- **Socket.io** publishes order and kitchen state changes in real time.
- **Nginx** is the edge reverse proxy for self-hosted deployments.

## Boundaries

Controllers validate transport input and delegate to application services. Services implement use cases. Repositories isolate Prisma access. Domain rules must not depend on HTTP, Prisma or Socket.io details.

## Security

JWT access tokens are short lived and refresh tokens are rotated. Passwords are hashed with a memory-hard algorithm. Every request is validated, protected by role authorization where needed, and logged without credentials or payment data.