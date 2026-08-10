## Résumé

<!-- Pourquoi ce changement ? Quelle issue ferme-t-il ? -->

Closes #

## Type de changement

- [ ] Types / contrat partagé
- [ ] Utilitaire ou règle métier
- [ ] Backend (repository → service → controller)
- [ ] Interface utilisateur
- [ ] Infrastructure / documentation

## Validation

- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] `pnpm test`
- [ ] `pnpm build`
- [ ] Tests de transitions/permissions ajoutés si la state machine change
- [ ] Test d'isolation cross-tenant ajouté si une donnée tenant-scoped change
- [ ] Documentation API/architecture mise à jour
- [ ] Aucun secret ni PII dans le diff ou les logs

## Definition of Done

- [ ] Flux respecté : **types → utils → repository → service → controller → tests**
- [ ] Entrées validées et erreurs conformes à `docs/api.md`
- [ ] `restaurantId` provient du contexte authentifié, jamais du body pour autoriser l'accès
- [ ] RBAC, audit et idempotence vérifiés lorsque requis
- [ ] Compatibilité offline/Socket.io évaluée
- [ ] Capture d'écran ou vidéo jointe pour tout changement UI
- [ ] Migration Prisma réversible et revue, le cas échéant

## Risques et rollback

<!-- Décrire les risques opérationnels, la migration et le plan de retour arrière. -->
