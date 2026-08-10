# Convention API REST v1

## Base et transport

- Base : `/api/v1`
- JSON UTF-8, noms de champs en `camelCase`, dates ISO 8601 UTC.
- Auth : `Authorization: Bearer <access-token>` ; refresh token en cookie `httpOnly` sécurisé.
- Tous les DTO entrants sont validés et les propriétés inconnues rejetées.
- Le `restaurantId` d'autorisation vient du token, jamais du body ou d'un header client arbitraire.

## Ressources prévues

| Groupe | Exemples |
|---|---|
| Auth | `POST /auth/signup-restaurant`, `/auth/login`, `/auth/refresh`, `/auth/logout` |
| Restaurant | `/restaurants/me`, `/users`, `/tables`, `/categories`, `/products` |
| Opérations | `/orders`, `/orders/:id/status`, `/kitchen/orders` |
| Suite MVP | `/payments`, `/inventory`, `/customers`, `/analytics`, `/notifications` |

Les paiements et l'inventaire métier ne sont pas implémentés avant validation des fondations tenancy/auth/state machine.

## Réponses

Une création renvoie `201`, une lecture/mutation `200`, et une suppression sans corps `204`. Les listes utilisent :

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "pageSize": 25,
    "total": 0,
    "hasNextPage": false
  }
}
```

`pageSize` vaut 25 par défaut et 100 au maximum. Le tri et les filtres sont allowlistés par endpoint.

## Format d'erreur standard

Toute erreur applicative suit la même enveloppe :

```json
{
  "error": {
    "code": "ORDER_INVALID_TRANSITION",
    "message": "La transition DRAFT vers READY est interdite.",
    "details": {
      "from": "DRAFT",
      "to": "READY"
    },
    "requestId": "req_01J...",
    "timestamp": "2026-08-10T12:00:00.000Z"
  }
}
```

`message` est sûr pour le client ; aucune stack, requête SQL, existence d'un autre tenant ou donnée sensible n'est exposée. `details` est optionnel et les erreurs de validation peuvent y inclure une liste `{ field, reason }`.

| HTTP | Usage | Exemples de code |
|---:|---|---|
| 400 | Entrée invalide | `VALIDATION_FAILED` |
| 401 | Auth absente/invalide | `AUTH_REQUIRED`, `TOKEN_EXPIRED` |
| 403 | Rôle/tenant interdit | `FORBIDDEN` |
| 404 | Ressource absente dans le tenant courant | `ORDER_NOT_FOUND` |
| 409 | Conflit/version/idempotence | `ORDER_VERSION_CONFLICT`, `EMAIL_ALREADY_USED` |
| 422 | Règle métier refusée | `ORDER_INVALID_TRANSITION` |
| 429 | Limite dépassée | `RATE_LIMITED` |
| 500 | Erreur inattendue | `INTERNAL_ERROR` |
| 503 | Dépendance durable indisponible | `SERVICE_UNAVAILABLE` |

Une ressource appartenant à un autre restaurant répond comme une ressource inexistante (`404`) afin de ne pas divulguer son existence.

## Idempotence et concurrence

Les créations/mutations rejouées par la file offline acceptent `Idempotency-Key`. La clé est scoppée par restaurant, utilisateur et route. Une même clé avec un payload différent renvoie `409`. Les transitions utilisent une `version` attendue (`If-Match` ou champ DTO documenté) et renvoient `409 ORDER_VERSION_CONFLICT` si elle est obsolète.

## Auth v1

- `POST /auth/signup-restaurant` crée atomiquement restaurant + owner.
- `POST /auth/login` retourne l'access token et pose le cookie refresh.
- `POST /auth/refresh` révoque l'ancien token et fait tourner toute la famille.
- `POST /auth/logout` révoque le token courant ; logout-all révoque la famille/utilisateur.

Les réponses auth ne contiennent jamais `passwordHash` ni hash de refresh token.

## Socket.io

Le handshake fournit le JWT. Le serveur assigne les rooms à partir des claims vérifiés. Événements de base : `order:created`, `order:updated`, `order:status_changed`. Chaque enveloppe contient `eventId`, `type`, `restaurantId`, `occurredAt`, `version` et `data`. Le REST reste le mécanisme de rattrapage et la source de vérité.

## Versioning

Les ajouts optionnels sont compatibles dans v1. Toute suppression, renommage ou sémantique incompatible nécessite dépréciation mesurée puis version majeure d'API. Les types partagés sont modifiés avant controller et clients.
