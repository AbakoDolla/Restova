# ADR-004 — Socket.io et rooms tenant-scoped

- **Statut :** accepté
- **Date :** 2026-08-10
- **Décideurs :** Restova Architecture

## Contexte

Une commande doit apparaître en cuisine en moins d'une seconde et les serveurs être notifiés lorsqu'elle est prête. Le canal temps réel doit fonctionner sur web et React Native, gérer la reconnexion et ne jamais mélanger deux restaurants.

## Décision

Utiliser Socket.io via NestJS. Le handshake vérifie un access JWT et le serveur assigne les rooms depuis les claims/permissions :

- `restaurant:{restaurantId}` ;
- `restaurant:{restaurantId}:kitchen` ;
- `restaurant:{restaurantId}:waiters` ;
- `user:{userId}`.

Le client ne peut pas choisir une room ou un tenant arbitraire. Les mutations Socket réutilisent les mêmes services et guards que REST. Tout événement métier est émis **après commit PostgreSQL** avec `eventId`, `type`, `restaurantId`, `occurredAt`, `version` et payload minimal.

REST reste la source de rattrapage : après reconnexion ou trou de version, le client refetch. Redis adapter sera utilisé lors du scale horizontal, avec dégradation documentée si Redis est indisponible.

## Conséquences

### Positives

- Reconnexion, acknowledgements et clients multiplateformes disponibles.
- Diffusion ciblée et modèle de rooms lisible.
- Compatible avec plusieurs instances via adapter Redis.

### Risques / mitigations

- Événements dupliqués/retardés : `eventId`, version et reducers idempotents.
- Événement avant commit : publication strictement post-commit, outbox future si fiabilité mesurée insuffisante.
- Fuite tenant : tests de handshake/rooms A/B obligatoires.
- Expiration JWT sur socket long : réauthentification/reconnexion contrôlée.

## Alternatives rejetées

- Polling seul : ne tient pas l'objectif de latence sans charge inutile.
- WebSocket brut : protocole de reconnexion/rooms à reconstruire.
- SSE : moins adapté aux acknowledgements et commandes bidirectionnelles, même si REST reste préféré pour les mutations.
