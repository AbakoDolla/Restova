# Design system Restova

## Principes

Restova doit rester lisible pendant un service chargé : hiérarchie immédiate, actions tactiles, statuts jamais communiqués uniquement par la couleur, et contrastes WCAG AA. Le dashboard est dense mais calme ; le KDS est lisible à deux mètres ; l'app serveur fonctionne à une main.

## Couleurs fondatrices

| Token | Valeur | Usage |
|---|---:|---|
| `color.brand.primary` | `#0F766E` | Marque, action principale, succès opérationnel |
| `color.brand.secondary` | `#2563EB` | Liens, focus, information |
| `color.brand.accent` | `#F59E0B` | Attention, temps d'attente, accent KDS |
| `color.ink.strong` | `#1F2937` | Texte principal, surfaces KDS |

Tokens sémantiques recommandés :

```ts
export const colors = {
  primary: '#0F766E',
  secondary: '#2563EB',
  accent: '#F59E0B',
  ink: '#1F2937',
  danger: '#DC2626',
  success: '#15803D',
  surface: '#FFFFFF',
  canvas: '#F6F8F7',
  muted: '#687681',
  border: '#D7DFDC',
} as const;
```

Chaque badge de statut associe couleur, texte et éventuellement icône. `CANCELLED` et les erreurs utilisent `danger`, jamais l'accent orange.

## Typographie et grille

- Police : Inter, puis `ui-sans-serif, system-ui, sans-serif`.
- Corps : 16 px minimum sur opérations ; KDS : 18 px minimum.
- Échelle : 12, 14, 16, 18, 24, 32, 48 px.
- Espacements : base 4 px ; préférer 8, 12, 16, 24, 32, 48 px.
- Rayons : 8 px contrôles, 12 px cartes, 18 px panneaux majeurs.
- Cible tactile : 44 × 44 px minimum, avec 8 px entre actions destructives et primaires.

## Composants minimaux

Button, IconButton, Input, Select, Dialog, Toast, Badge, OrderStatusBadge, Card, EmptyState, Skeleton et OfflineBanner vivent dans `packages/ui`. Les primitives métier reçoivent les types depuis `packages/types`; elles ne contiennent pas de règle de transition.

## Accessibilité

- Focus visible bleu `#2563EB`, largeur 2 px et offset 2 px.
- Contraste texte normal ≥ 4.5:1 et grand texte ≥ 3:1.
- Navigation clavier complète sur le dashboard et le KDS.
- Labels explicites ; ne pas utiliser un placeholder comme label.
- Alertes sonores KDS doublées d'une alerte visuelle et annoncées aux technologies d'assistance.
- Respect de `prefers-reduced-motion`.

## Références de statut

La couleur d'un statut est une présentation, jamais une source de vérité. Les huit statuts et leurs transitions viennent exclusivement de `packages/types` et `packages/utils`, conformément à [order-state-machine.md](order-state-machine.md).
