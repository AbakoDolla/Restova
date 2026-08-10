# ADR-005 — File locale offline et rejeu idempotent

- **Statut :** accepté
- **Date :** 2026-08-10
- **Décideurs :** Restova Architecture

## Contexte

Les réseaux des restaurants sont intermittents. Le serveur doit pouvoir continuer à composer/envoyer une action durant une coupure courte sans perdre ni doubler la commande au retour. Une simple retry mémoire disparaît au redémarrage de l'app.

## Décision

Les clients opérationnels maintiennent une file locale persistante de commandes mutatives. Chaque entrée contient :

- identifiant client UUID et `Idempotency-Key` stable ;
- utilisateur/restaurant attendus ;
- type de commande et version de schéma ;
- payload minimal, date de création et nombre de tentatives ;
- précondition/version serveur connue.

La file est FIFO par agrégat, rejouée avec backoff + jitter après réauthentification. Le serveur revalide token, tenant, rôle, payload, disponibilité et transition ; aucune décision d'autorisation offline n'est fiable. Une clé déjà réussie retourne le même résultat ; la même clé avec payload différent renvoie 409. L'entrée n'est retirée qu'après succès/duplicat confirmé, ou placée en erreur visible après refus métier définitif.

Après reconnexion, le client refetch l'état REST avant/après rejeu et réconcilie les versions. Les tokens et secrets ne sont pas stockés dans le payload de queue.

## Conséquences

### Positives

- Tolérance aux coupures courtes sans double création.
- UX explicite : pending, syncing, conflict, failed.
- Le serveur conserve l'autorité métier et tenant.

### Risques / mitigations

- Conflits sur état ancien : contrôle de version et résolution utilisateur, jamais last-write-wins silencieux.
- Données locales sensibles : minimisation, stockage sécurisé natif lorsque nécessaire, purge à logout/changement de tenant.
- Changement de schéma : versionner les commandes et migrer/rejeter explicitement.
- Rejeu massif : batch borné, backoff et rate limit conscient de l'idempotence.

## Alternatives rejetées

- Optimistic UI sans persistance : perte au crash/reload.
- Service worker uniquement : ne couvre pas uniformément React Native.
- Accepter aveuglément le payload offline : faille d'autorisation et incohérences.
