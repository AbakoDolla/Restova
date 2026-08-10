# ADR-002 — Multi-tenancy par base partagée et `restaurantId`

- **Statut :** accepté
- **Date :** 2026-08-10
- **Décideurs :** Restova Architecture

## Contexte

Le MVP cible des restaurants indépendants et exige une isolation stricte. Une base par restaurant maximise l'isolation physique mais complexifie provisioning, migrations, connexions et exploitation avant d'avoir cette échelle.

## Décision

Utiliser une instance PostgreSQL et un schéma partagés. Toute donnée tenant-owned possède un `restaurantId` non nullable (directement ou, pour une relation strictement enfant, validé via son parent), des foreign keys et des index composites. Le tenant courant provient du JWT vérifié.

L'isolation est appliquée en profondeur :

1. `TenantGuard` crée un `TenantContext` ;
2. repository/helper Prisma exige ce contexte et filtre par `restaurantId` ;
3. services valident toutes les relations dans le même tenant ;
4. tests d'intégration A/B couvrent chaque opération ;
5. rooms et clés d'idempotence sont également scoppées par tenant.

Un accès par `id` seul à une donnée tenant-owned est interdit. L'exploitation `SUPER_ADMIN` utilise des APIs séparées, explicites et auditées ; aucun bypass implicite.

## Conséquences

### Positives

- Provisioning immédiat et migrations uniques.
- Pool de connexions et coûts d'exploitation raisonnables.
- Index/transactions PostgreSQL utilisables uniformément.

### Risques / mitigations

- Une requête oubliant le tenant peut fuir : helper obligatoire, code review et tests A/B bloquants.
- « noisy neighbor » : index par tenant, limites, métriques et quotas futurs.
- Restauration d'un tenant plus complexe : audit/export tenant-scoped à concevoir.

## Alternatives rejetées

- Base par tenant : coût opérationnel disproportionné au MVP.
- Schéma PostgreSQL par tenant : migrations et pool difficiles.
- Sécurité uniquement dans l'UI : insuffisante. PostgreSQL RLS pourra compléter les couches applicatives après prototype mesuré, sans les remplacer.
