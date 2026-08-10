# Environnements et configuration

## Matrice

| Environnement | Usage | Données | Secrets | Déploiement |
|---|---|---|---|---|
| Local | Développement individuel | Docker PostgreSQL/Redis locaux | `.env` ignoré | Manuel |
| Test | Unit/intégration/CI | DB éphémère dédiée | Secrets jetables CI | Par job |
| Preview | Validation d'une PR | Données seed non réelles | Secret manager preview | Par PR si activé |
| Staging | Recette proche production | Synthétiques/anonymisées | Secret manager | Automatique depuis main validée |
| Production | Restaurants réels | PII minimale, sauvegardée | Secret manager + rotation | Promotion contrôlée |

Node.js 20 et pnpm 10.12.4 sont les versions de référence CI. Les services sont conteneurisables et le backend écoute sur `0.0.0.0`.

## Démarrage local

```bash
corepack enable
cp .env.example .env
docker compose up -d postgres redis
pnpm install --frozen-lockfile
pnpm db:generate
pnpm db:migrate
pnpm dev
```

Ne pas utiliser les placeholders JWT de `.env.example` hors local. `.env`, `.env.*`, dumps et credentials restent ignorés par Git.

## Variables requises

| Groupe | Variables | Règle |
|---|---|---|
| Runtime | `NODE_ENV`, `PORT`, `API_PREFIX`, `APP_URL`, `CORS_ORIGIN`, `LOG_LEVEL` | CORS allowlist, pas `*` avec credentials |
| PostgreSQL | `DATABASE_URL`, `DIRECT_DATABASE_URL` | TLS et compte least-privilege en production |
| Redis | `REDIS_URL` | Backend doit dégrader sans perte durable |
| JWT | `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, expirations, issuer, audience | Secrets distincts ≥256 bits |
| Cookie | `REFRESH_COOKIE_NAME`, `COOKIE_SECURE` | `COOKIE_SECURE=true` hors local HTTP |
| Realtime | `SOCKET_IO_PATH`, `SOCKET_CORS_ORIGIN` | Même politique tenant/CORS que REST |
| Clients | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SOCKET_URL`, `NEXT_PUBLIC_APP_ENV` | Toute variable `NEXT_PUBLIC_*` est publique |
| Protection | rate limits, `BCRYPT_ROUNDS` | Bcrypt reste à 12 sans benchmark/revue |

La validation de configuration doit échouer au démarrage si une variable requise manque en staging/production. Aucun fallback secret codé en dur.

## CI

Le workflow s'exécute sur `main`, `develop`, `arena/**` et toute PR vers `main`/`develop`. Il installe avec lockfile figé, puis exécute lint, typecheck, tests, build et validation Docker. La génération Prisma reste un prérequis de runtime et des tests d'intégration DB, pas des contrôles statiques Sprint 0. Les jobs n'utilisent pas de données réelles.

## Migrations et promotion

1. Générer et relire la migration en local.
2. Tester forward et rollback/mitigation sur une copie synthétique.
3. Sauvegarder avant migration destructive.
4. Appliquer la migration via un job unique avant le nouveau backend.
5. Déployer des changements compatibles selon expand → migrate → contract.
6. Surveiller erreurs, latence et conflits après promotion.

`prisma migrate dev` est interdit en staging/production ; utiliser `prisma migrate deploy` dans le job dédié.

## Exploitation production

- TLS obligatoire, cookies Secure, CORS explicite.
- Sauvegardes PostgreSQL chiffrées avec restauration testée.
- Rétention minimale des PII et logs redigés.
- Health/readiness distinguent PostgreSQL requis et Redis dégradable.
- Rollback applicatif rapide ; les migrations non rétrocompatibles exigent un plan spécifique.
- Les clés JWT et accès DB/Redis suivent une rotation et un journal d'accès.
