# Modèle de sécurité Restova

## Objectifs

1. Un utilisateur ne lit ni ne modifie jamais les données d'un autre restaurant.
2. Une permission serveur ne dépend pas de l'interface cliente.
3. Une compromission de refresh token est détectable et contenue.
4. Les opérations commande/argent sont attribuables et auditables.
5. Les secrets, tokens et PII ne fuient pas dans les logs ou erreurs.

## Authentification

- Mot de passe hashé avec **bcrypt cost 12**. Minimum recommandé : 12 caractères ; refuser les secrets connus/compromis lorsque le service sera disponible.
- Access JWT : durée **15 minutes**, signé avec un secret dédié, claims minimaux `sub`, `restaurantId`, `role`, `jti`, `iss`, `aud`.
- Refresh token : durée **30 jours**, cookie `httpOnly`, `SameSite=Lax`, `Secure` hors local, chemin limité aux routes auth.
- Access et refresh utilisent des secrets distincts, au moins 256 bits, fournis par le secret manager.
- Le token refresh brut n'est jamais stocké : seule une empreinte cryptographique est persistée.

### Rotation refresh

Chaque refresh révoque le token présenté et émet un nouveau token dans la même `familyId`. La réutilisation d'un token déjà consommé révoque toute la famille et force une reconnexion. La rotation s'effectue dans une transaction afin que deux refresh concurrents ne réussissent pas. Logout révoque le token courant ; « logout all » révoque toutes les familles de l'utilisateur.

Les réponses login restent génériques afin de ne pas révéler si un email existe. Les routes auth sont rate-limitées par IP et identifiant normalisé.

## Autorisation et isolation tenant

Ordre obligatoire :

```text
JwtAuthGuard -> TenantGuard -> RolesGuard -> handler
```

- `JwtAuthGuard` vérifie signature, expiration, issuer/audience et utilisateur actif.
- `TenantGuard` construit un `TenantContext` à partir du JWT et interdit tout tenant arbitraire.
- `RolesGuard` applique les rôles de la route.
- Le service vérifie les contraintes contextuelles (waiter assigné, version, approbation manager).
- Le repository ajoute `restaurantId` à chaque filtre et création tenant-owned.

`OWNER`, `MANAGER`, `WAITER`, `CHEF` et `CASHIER` sont les rôles opérationnels. `SUPER_ADMIN` est réservé à l'exploitation et n'est jamais un bypass implicite dans un repository. Un endpoint public Customer n'obtient qu'un scope opaque et minimal.

Tests obligatoires pour chaque ressource : un acteur du restaurant A ne peut ni lister, lire, modifier, supprimer, relier ou recevoir par Socket.io une ressource du restaurant B. Une tentative cross-tenant répond `404` sans fuite d'existence.

## Validation et protections HTTP

- Validation stricte des DTO, whitelist et rejet des champs inconnus.
- Helmet, TLS en production, CORS par allowlist exacte.
- CSRF protégé sur les endpoints utilisant le cookie refresh (SameSite + contrôle Origin/CSRF selon déploiement).
- Limites de taille et type MIME sur uploads ; noms générés côté serveur.
- Requêtes Prisma paramétrées ; aucune concaténation SQL non revue.
- `Idempotency-Key` et verrou/version pour mutations offline et double clic KDS.
- Erreurs conformes à `docs/api.md`, sans stack en production.

## Socket.io

Le handshake authentifie le JWT ; l'identité et les rooms sont calculées côté serveur. Les noms de room fournis par le client ne sont jamais considérés comme autorisation. À expiration du token, le socket doit se réauthentifier. Les événements entrants sont validés, rate-limitées et passent par les mêmes services/permissions que REST.

## Journalisation et données sensibles

À auditer : login/refresh suspects, gestion utilisateurs, transitions de commande, annulations, paiements futurs, changement de prix et stock futur. Chaque entrée contient `requestId`, acteur, restaurant, action, cible et résultat, sans mot de passe, token, cookie, numéro carte ou PII non requise. Les logs d'audit sont append-only au niveau applicatif.

## Threat model MVP

| Menace | Exemple | Contrôles | Test attendu |
|---|---|---|---|
| IDOR / fuite tenant | Modifier `/orders/{id}` d'un autre restaurant | TenantContext + filtre composite + 404 | Matrice CRUD A→B |
| Escalade de rôle | Waiter modifie prix ou force `PAID` | Guards + permission service + state machine | Tests par rôle |
| Vol/rejeu refresh | Cookie copié puis réutilisé | Rotation, hash, family revocation, Secure | Test de reuse concurrent |
| Brute force | Rafale sur login | Rate limit IP/email, réponse générique | 429 sans enumeration |
| CSRF | Refresh déclenché par site tiers | SameSite, Secure, Origin/CSRF | Origine interdite |
| Injection | Filtre/tri non borné | DTO, allowlist, Prisma | Fuzz validation |
| Double mutation | Deux chefs marquent READY | Version optimiste + transaction | Un succès, un 409 |
| Fuite WebSocket | Client rejoint room B | Rooms serveur depuis claims | Aucun événement B |
| Secret dans logs | Header Authorization journalisé | Redaction structurée | Snapshot de logs |
| File offline altérée | Payload ancien ou rejoué | Auth serveur, idempotence, revalidation | Payload divergent → 409 |
| Déni Redis | Redis indisponible | PG source de vérité, REST fallback | Dégradation sans perte |
| Supply chain | Dépendance malveillante | Lockfile, Dependabot/revue, CI frozen | Install reproductible |

## Gestion des secrets et incidents

`.env.example` ne contient que des placeholders. Staging/production utilisent un secret manager, rotation documentée et accès minimal. En cas de fuite : rotation des secrets concernés, révocation des familles refresh, inspection d'audit, notification et post-mortem. Ne jamais committer un secret même temporaire.
