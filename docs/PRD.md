# Restova — Product Requirements Document (PRD)

> **Le système d'exploitation intelligent des restaurants modernes.**

| Meta | Valeur |
| :--- | :--- |
| **Produit** | Restova - Restaurant Operating System |
| **Version** | v1.0 - MVP Definition |
| **Date** | 2026-08-09 |
| **Statut** | Draft - Ready for Review |
| **Auteurs** | Product Team - Restova |
| **Stakeholders** | Owner, Engineering (Human + AI Agents), Design |
| **Branche** | `arena/019fe783-restova` |

---

## Table des Matières

1. [Product Overview](#1-product-overview)
2. [Problem Statement](#2-problem-statement)
3. [Target Users](#3-target-users--personas)
4. [MVP Scope](#4-mvp-scope)
5. [Future Roadmap](#5-future-roadmap)
6. [User Stories](#6-user-stories)
7. [Success Metrics](#7-success-metrics)
8. [Product Principles](#8-product-principles)
9. [MVP Development Priority](#9-mvp-development-priority)
10. [Annexes](#10-annexes)

---

## 1. Product Overview

### 1.1 Présentation de Restova

Restova est un **Restaurant Operating System (rOS)** SaaS, cloud-native, conçu pour unifier l'ensemble des opérations d'un restaurant dans une seule plateforme intelligente.

Contrairement aux POS traditionnels qui ne font que encaisser, Restova orchestre 5 flux critiques en temps réel :

1.  **Service (Salle)** : Prise de commande, gestion des tables, coordination serveurs
2.  **Cuisine** : KDS (Kitchen Display System), priorisation, temps de préparation
3.  **Gestion** : Menu, prix, tables, employés, rôles
4.  **Finance** : Paiements multi-canaux, clôture de caisse, rapports
5.  **Opérations** : Stock de base, alertes, analytics d'exploitation

**Architecture technique cible MVP :**
Monorepo pnpm • Backend NestJS + Prisma + PostgreSQL + Redis + Socket.io • Frontend Next.js (Dashboard) + React Native (Waiter App) + KDS Web + Customer QR PWA • Shared packages (ui, types, utils).

### 1.2 Vision

> Devenir l'OS de référence pour 1 million de restaurants dans le monde d'ici 2030, en combinant gestion opérationnelle, intelligence artificielle et analytics prédictive pour rendre chaque restaurant plus rentable, plus rapide et plus résilient.

**Vision long terme (3-5 ans) :**
Restova évoluera vers une plateforme complète et autonome combinant :
- Gestion restaurant multi-sites
- Commandes omnicanal (salle, QR, à emporter, livraison)
- Cuisine intelligente et orchestrée
- Paiement unifié et réconciliation automatique
- Gestion de stock avancée et anti-gaspillage
- Fidélité client et CRM
- Intelligence artificielle opérationnelle (prédiction, recommandation, assistant)
- Analytics comportementale et financière en temps réel

### 1.3 Mission

Permettre aux restaurants — du petit bistro indépendant au groupe multi-sites — de gérer leurs opérations quotidiennes grâce à une plateforme **simple, rapide, fiable et intelligente**, sans formation complexe ni infrastructure lourde.

Nous voulons réduire de 50% le temps perdu en frictions opérationnelles et augmenter de 15-25% le revenu moyen par table.

### 1.4 Proposition de Valeur

| Pour | Proposition de valeur |
| :--- | :--- |
| **Propriétaire** | Contrôle total de l'activité en temps réel, + de revenus, - de pertes, décisions basées sur les données |
| **Manager** | Opérations fluides, équipe synchronisée, zéro papier, clôture en 5 min |
| **Serveur** | Prise de commande en 15s, zéro aller-retour cuisine, pourboires augmentés |
| **Chef / Cuisine** | Flux clair, pas de tickets perdus, priorités visibles, stress réduit |
| **Client final** | Menu toujours à jour, commande rapide via QR, attente réduite, expérience moderne |

**Piliers de valeur :**
- **Temps réel** : Socket.io partout. Une commande créée salle apparaît en <500ms en cuisine.
- **Offline-first degradé** : Le service ne s'arrête jamais (cache local, reconnexion auto).
- **Mobile-first** : Conçu pour tablettes et smartphones en conditions réelles (mains mouillées, bruit, rush).
- **Data-first** : Chaque action génère de la donnée exploitable dès le jour 1.

### 1.5 Différenciation par rapport aux systèmes POS classiques

| POS Classique (Legacy) | Restova (rOS) |
| :--- | :--- |
| Caisse enregistreuse + imprimante | OS complet salle > cuisine > stock > data |
| Communication papier / vocale salle-cuisine | Synchronisation temps réel bidirectionnelle |
| Données = rapport de fin de journée PDF | Dashboard live, alertes, prédictions |
| Installation lourde, licence matérielle | SaaS cloud, onboarding en 10 min, BYOD |
| Un rôle = caissier | RBAC complet : Owner, Manager, Waiter, Chef, (Customer) |
| Pas d'intelligence | IA native pour prédiction, recommandation, optimisation |
| Support client Europe/US uniquement | Conçu pour Afrique + Europe : Mobile Money, offline, low-bandwidth |
| Coût : 100-300€/mois + hardware | Pricing accessible, hardware agnostique, croissance progressive |

**Avantage compétitif clé :** Restova ne vend pas un outil de paiement, il vend du **temps opérationnel récupéré et du revenu incrémental**.

---

## 2. Problem Statement

### 2.1 Contexte Marché

65% des restaurants indépendants utilisent encore un mélange de papier, WhatsApp, Excel et d'un POS basique non connecté. Le taux d'échec à 3 ans reste >60% en partie à cause d'une mauvaise gestion opérationnelle.

### 2.2 Problèmes Actuels Identifiés

#### P1: Commandes papier et perte d'information
Tickets illisibles, perdus, tachés. 1 commande sur 20 doit être re-clarifiée à table. Coût moyen estimé : 30-60 min perdues / service.

#### P2: Erreurs humaines à fort coût
Mauvaise saisie de plat, allergie manquée, quantité erronée. 5-8% des plats retournés en cuisine. Impact direct sur marge et satisfaction.

#### P3: Lenteur du service et friction salle/cuisine
Le serveur fait 80-120 allers-retours cuisine par service. Temps moyen prise de commande > 2 min 30s. Temps de transmission cuisine > 1 min.

#### P4: Mauvaise communication salle / cuisine
"Bouche à oreille", cris, tickets qui s'accumulent. Aucune visibilité sur : quelle table ? quelle priorité ? quel temps écoulé ? Pic de stress à 12h30 et 20h.

#### P5: Manque de données exploitables
Le propriétaire ne sait pas : quel plat est le plus rentable (pas juste le plus vendu) ? Quelle heure est creuse ? Quel serveur performe ? Sans données, pas d'optimisation.

#### P6: Gaspillage de stock et ruptures
Pas de lien entre ventes et stock. On découvre la rupture en plein rush. 8-12% de gaspillage alimentaire évitable. Inventaire fait à la main le dimanche.

#### P7: Difficulté à augmenter les ventes
Pas d'upsell systématique, pas de menu digital adaptable, pas de fidélité, pas de QR ordering pour réduire la pression serveur. Panier moyen stagnant.

### 2.3 Conséquences Business

- Perte de 10-15% de CA potentiel
- Turnover personnel élevé à cause du stress
- Expérience client dégradée → mauvais avis Google
- Décisions à l'instinct, pas à la donnée

### 2.4 Pourquoi Maintenant ?

- Pénétration smartphone + QR post-COVID normalisée
- Mobile Money dominant en Afrique (besoin non couvert par Toast, Lightspeed)
- Maturité des stacks temps réel (Socket.io, Next.js, React Native) à bas coût
- IA générative accessible pour transformer POS en co-pilote

---

## 3. Target Users — Personas

### 3.1 Persona 1: Restaurant Owner — "Aïssata, 38 ans"

**Profil :** Propriétaire de 2 restaurants afro-fusion à Abidjan et Dakar. Ex-consultante. Très axée chiffres, peu présente sur site. Gère via WhatsApp.

**Objectifs :**
- Augmenter les revenus de 20% sans ouvrir un 3e site
- Contrôler l'activité à distance et détecter les vols/fuites
- Standardiser les opérations pour scaler

**Frustrations :**
- "Je ne sais jamais combien on a vraiment fait hier"
- "Je dois appeler le gérant pour avoir un chiffre"
- Vols de caisse, remises non autorisées

**Besoins :**
- Dashboard temps réel CA / commandes / produits populaires
- Gestion employés, rôles, traçabilité actions
- Rapports journaliers / hebdo automatiques exportables
- Alertes (CA anormal, rupture stock, ticket longtemps ouvert)

**Quote :** *"Je veux piloter mes restos comme je pilotais mes projets : avec des dashboards, pas des coups de fil."*

### 3.2 Persona 2: Manager — "Marc, 29 ans"

**Profil :** Manager du site principal. Arrive à 9h, part à 23h. Gère 8 serveurs, 4 cuisiniers. Homme orchestre.

**Objectifs :**
- Que le service se passe sans friction
- Clôturer vite et sans erreur
- Garder l'équipe motivée

**Frustrations :**
- Passe 1h/jour à refaire le plan de tables et le stock dans Excel
- Conflits serveurs / cuisine qui explosent au rush
- Recruter et former vite de nouveaux serveurs

**Besoins :**
- Vue d'ensemble tables (libre, occupée, addition demandée, à nettoyer)
- Gestion commandes en cours, modifications, annulations tracées
- Gestion stock simple et alertes rupture
- Gestion personnel : présence, performance (nb commandes / serveur)

**Scenario clé :** Samedi 20h, 35 couverts simultanés. Marc doit en 10s savoir quelles tables sont en attente depuis >10 min et quelles commandes bloquent en cuisine.

### 3.3 Persona 3: Waiter — "Koffi, 22 ans"

**Profil :** Serveur depuis 1 an, très à l'aise avec le smartphone. Payé au fixe + pourboires. Cours toute la journée.

**Objectifs :**
- Servir rapidement pour avoir plus de pourboires
- Éviter les erreurs et les retours cuisine
- Faire moins d'allers-retours

**Frustrations :**
- Doit mémoriser 6 commandes
- Retour cuisine pour dire "sans oignon" oublié
- Client qui attend pour commander

**Besoins :**
- Sélection table ultra rapide (<3 taps)
- Création commande en <15s avec catégories / recherche
- Modification commande sans refaire tout
- Voir statut commande : envoyée, en préparation, prête
- Synchronisation cuisine instantanée
- Mode gaucher/droitier, gros boutons, offline temporaire

**Quote :** *"Si je peux prendre une commande sans retourner en cuisine, je sers 2 fois plus de clients."*

### 3.4 Persona 4: Chef — "Chef Raïssa, 41 ans"

**Profil :** Cheffe cuisinière, 15 ans d'expérience. Travaille sous pression extrême, chaleur, bruit. Déteste les tickets papier sales.

**Objectifs :**
- Préparer efficacement, sans erreur, dans l'ordre de priorité
- Savoir ce qui est urgent, allergies, modifications
- Garder le passe propre

**Frustrations :**
- Tickets mal écrits, 3 tickets pour même table
- Ne sait pas qui a commandé quoi en premier
- Serveur qui vient demander "c'est prêt ?" toutes les 2 min

**Besoins :**
- KDS : écran cuisine grand, lisible à 2m, mode sombre anti-fatigue
- Nouvelles commandes avec son + couleur
- Info : n° table, heure, temps écoulé (vert <5min, orange <10min, rouge >10min)
- Boutons : "Accepter", "En préparation", "Prête", "Problème"
- Regroupement par table et par plat (ex: 3x poulet braisé)
- Silence et concentration

### 3.5 Persona 5: Customer — "Julie, 27 ans"

**Profil :** Cliente urbaine, habituée Uber Eats, QR codes. Veut rapidité et contrôle. Allergique arachide.

**Objectifs :**
- Commander facilement sans attendre le serveur (surtout à midi)
- Voir photos, prix, allergènes, disponibilité
- Payer vite et partir

**Frustrations :**
- Menu papier sale, prix pas à jour, plat "pas disponible" après 10 min d'attente
- Attendre 15 min pour payer

**Besoins :**
- Menu digital via QR, toujours à jour, avec photos et filtres
- QR ordering (V1 = view only, V1.5 = commande assistée)
- Voir statut de sa commande
- Partage d'addition, paiement mobile

**Note MVP :** QR ordering en lecture seule pour MVP (commande vue par client, mais prise par serveur). QR commande active en P2 pour éviter complexité cuisine sur MVP.

### 3.6 Synthèse Besoins vs Personas

| Besoin | Owner | Manager | Waiter | Chef | Customer |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Dashboard temps réel | ✅ | ✅ | | | |
| Gestion tables | | ✅ | ✅ | | |
| Commande rapide | | | ✅ | | ✅ |
| KDS temps réel | | ✅ | | ✅ | |
| Paiement multi | ✅ | ✅ | ✅ | | ✅ |
| Stock basique | ✅ | ✅ | | ✅ | |
| Menu QR | | | | | ✅ |

---

## 4. MVP Scope

### 4.0 Principes MVP

**Objectif MVP :** Permettre à un restaurant indépendant de 10-40 tables d'opérer un service complet sans papier, de la prise de commande à la clôture, avec une équipe de 3-12 personnes.

**Critères de succès MVP :**
- Onboarding restaurant < 10 min
- Formation serveur < 15 min
- Commande créée en < 20 secondes
- Latence salle → cuisine < 1 seconde
- 0 perte de commande même en cas de coupure réseau courte

**Hors MVP assumé :** Réservation, livraison, fidélité, IA, multi-restaurant, app native client, comptabilité avancée.

---

### 4.1 Authentication & Tenancy

**Objectif :** Sécuriser l'accès, isoler les données par restaurant, gérer les rôles.

**Fonctionnalités :**

- **Création restaurant (Tenant onboarding)**
  - Formulaire : nom restaurant, slug unique, pays, devise (XOF, XAF, EUR, USD), fuseau horaire, téléphone, logo optionnel
  - Création automatique du owner comme premier utilisateur
  - Génération d'un `restaurantId` isolant toutes les données

- **Authentification utilisateurs**
  - Inscription : email + mot de passe (hash bcrypt) + nom + rôle
  - Connexion : JWT access token court (15min) + refresh token (7j) httpOnly
  - Mot de passe oublié V1 : reset par owner/manager (pas d'email auto MVP)
  - Déconnexion partout

- **Rôles & Permissions (RBAC)**
  - `OWNER` : tout faire, gestion abonnement, employés, suppression données
  - `MANAGER` : gérer tables, menu, commandes, stocks, voir rapports, pas de gestion owner
  - `WAITER` : créer/modifier ses commandes, voir tables de son restaurant, pas de suppression menu
  - `CHEF` : lecture commandes + changement statuts cuisine uniquement, vue KDS
  - Isolation stricte par `restaurantId` au niveau Prisma middleware / guard NestJS

**Acceptation :**
- [ ] Un utilisateur ne peut jamais voir les données d'un autre restaurant
- [ ] Un WAITER ne peut pas modifier les prix
- [ ] API renvoie 403 clair si permission manquante
- [ ] Logs d'audit basiques : qui a créé/modifié commande, qui a encaissé

**NFR :** Temps de login < 1s, tokens sécurisés, protection brute-force (rate limit).

---

### 4.2 Restaurant Management (Catalogue & Salle)

#### Tables

- CRUD tables : numéro, nom (Terrasse 1), capacité (2,4,6...), zone (Salle, Terrasse, Étage), statut actif/inactif
- Vue plan de salle : grille + statut live (libre, occupée, commande en cours, addition demandée, réservée V1 visuel seulement, à nettoyer)
- QR code par table généré auto (contient `restaurantSlug + tableId`) → pointe vers `/menu/[slug]?table=xxx`

#### Catégories

- CRUD catégories : nom, couleur, icône (emoji MVP), ordre d'affichage, active
- Ex: Entrées, Plats, Accompagnements, Boissons, Desserts

#### Produits / Menu Items

- CRUD produits : nom, description courte, prix, catégorie, photo optionnelle (URL ou upload S3 local), temps de préparation estimé (min), allergènes (tags texte MVP), disponible ON/OFF, TVA applicable
- Variations simples V1 : taille (Petit/Grand) = 2 prix différents via 2 produits liés (pas de modificateur complexe MVP)
- Recherche instantanée et filtre par catégorie pour prise de commande rapide
- Duplication produit

**Acceptation :**
- [ ] Créer un restaurant avec 15 produits en < 5 min
- [ ] Désactiver un produit → il disparaît de la prise de commande mais reste dans historique
- [ ] QR table scannable et imprimable A4

---

### 4.3 Order Management (Cœur du système)

**Cycle de vie commande (State Machine) :**

```
DRAFT -> SENT_TO_KITCHEN -> IN_PREPARATION -> READY -> SERVED -> PAID -> CLOSED
                       \-> CANCELLED
```

- **DRAFT** : serveur compose, pas encore envoyé
- **SENT_TO_KITCHEN** : envoyée cuisine via Socket.io, KDS sonne
- **IN_PREPARATION** : chef a accepté
- **READY** : chef marque prête, notif serveur
- **SERVED** : serveur confirme service table
- **PAID** : paiement enregistré
- **CLOSED** : clôturée (après paiement)

**Fonctionnalités :**

- Création commande : sélection table (obligatoire) + produits + quantités + notes (ex: "sans piment") par ligne
- Modification : ajout/suppression produits tant que DRAFT ou SENT_TO_KITCHEN (avec confirmation si déjà en préparation → notif cuisine "Modification !")
- Validation métier : table doit être libre ou occupée (pas fermée), produits disponibles, quantité >0
- Envoi cuisine : bouton "Envoyer en cuisine" → verrouille DRAFT, broadcast Socket.io `order:created`
- Suivi statut : timeline visuelle + temps écoulé par statut + badge couleur
- Annulation : raison obligatoire, traçée, si après SENT_TO_KITCHEN → demande confirmation manager si role waiter
- Addition intermédiaire : affichage total HT/TTC, possibilité de diviser (split V1 = affichage seulement, pas de paiements multiples)
- Assignation serveur : commande liée au waiter qui l'a créée

**Temps réel :**

- `order:created`, `order:updated`, `order:status_changed` via WebSocket rooms par `restaurantId`
- Retry automatique si offline : file d'attente locale (localStorage) + sync au retour

**Acceptation :**
- [ ] 2 serveurs créent des commandes simultanées → pas de conflit table
- [ ] Temps prise commande 1 plat : < 15s mesuré
- [ ] Commande envoyée → apparaît en cuisine < 1s
- [ ] Modification après IN_PREPARATION → alerte visuelle + sonore cuisine

---

### 4.4 Kitchen Display System (KDS)

**Objectif :** Remplacer les imprimantes et tickets papier.

**Fonctionnalités :**

- Vue colonnes Kanban : `Nouvelles | En préparation | Prêtes` (option liste chronologique)
- Carte commande : n° commande courte (#042), table, heure arrivée, temps écoulé avec code couleur, liste produits avec quantité + notes en GRAS ROUGE si allergie / modif, nom du serveur
- Actions : Accepter → En préparation, Marquer Prête, Signaler Problème (ex: rupture)
- Son nouveau : bip paramétrable + notification navigateur
- Regroupement intelligent : grouper même produit sur différents tickets si même temps (option ON/OFF)
- Filtre : voir seulement mes stations ? V1 = tout voit tout
- Mode plein écran, rafraîchissement auto, reconnexion Socket.io robuste
- Historique du jour : commandes terminées (rétractable)

**Performance :**
- Support 100 commandes / heure en pic
- Lisible à 2m (police 18px+, contraste élevé)
- Latence affichage < 800ms

**Acceptation :**
- [ ] Chef peut traiter 30 commandes sans recharger la page
- [ ] Si 2 chefs cliquent "Prête" en même temps → un seul gagne, l'autre voit message "Déjà traitée"
- [ ] Coupure réseau 30s → reconnexion auto et rattrapage des commandes manquées

---

### 4.5 Payment

**Objectif :** Encaisser vite, tous les moyens locaux.

**Moyens supportés MVP :**

- **Espèces** : saisie montant reçu → calcul monnaie rendue. Ouverture tiroir caisse (simulé MVP)
- **Mobile Money** : Orange Money, Wave, MTN, Moov - saisie référence transaction manuelle MVP (pas d'intégration API directe V1, mais champ `transactionId` + vérification manager)
- **Carte bancaire** : saisie manuelle "Carte - TPE Externe" (pas d'intégration terminal MVP)

**Flux :**

- Depuis commande SERVED → bouton "Payer"
- Choix méthode, si split : plusieurs lignes paiement (ex: 70% espèces, 30% Wave)
- Génération reçu simple (ticket texte imprimable PDF) avec : restaurant, table, items, total, méthode, merci
- Après PAID → table passe en "À nettoyer" puis "Libre" après confirmation serveur/manager

**Règles :**
- Seul OWNER/MANAGER/WAITER assigné peut encaisser (CHEF non)
- Pas d'encaissement partiel si reste dû != 0 (V1)
- Clôture de caisse fin de journée : résumé espèces attendues vs déclarées (écart)

**Acceptation :**
- [ ] Paiement espèces avec monnaie exacte calculée
- [ ] Reçu généré et imprimable en < 2s
- [ ] Une commande payée ne peut pas être re-modifiée sans annulation et rôle manager

---

### 4.6 Dashboard & Analytics V1

**Objectif :** Donner au owner/manager une vision claire sans être data analyst.

**Widgets MVP :**

- **Aujourd'hui** : CA du jour, vs hier (%), nombre commandes, ticket moyen, temps moyen préparation
- **Ventes par heure** : graphique barres (pour staff planning)
- **Produits populaires** : Top 5 en quantité + Top 5 en CA (7 derniers jours)
- **Statut live** : tables occupées / libres, commandes en cours par statut, alertes (commande >15min en préparation)
- **Performance serveurs** (basique) : nb commandes / serveur aujourd'hui
- **Période** : sélecteur jour / 7j / 30j
- **Export** : CSV ventes journalières

**NFR :** Dashboard se charge < 2s, données temps réel polling 30s ou socket.

**Acceptation :**
- [ ] Dashboard affiche 0 état vide propre pour nouveau restaurant
- [ ] Chiffres cohérents avec commandes payées uniquement (pas DRAFT)

---

### 4.7 Inventory Basic

**Objectif :** Éviter la rupture en plein service, pas faire un ERP.

**Fonctionnalités :**

- Toggle par produit : `Disponible` ON/OFF manuel (serveur voit indisponible grisé)
- Champ stock basique V1 : `stock_quantity` (nombre) optionnel, décrémenté à chaque vente si activé, sinon ignoré
- Seuil alerte : `low_stock_threshold` → si stock <= seuil → badge rouge + notif dashboard
- Vue Manager : liste produits avec stock faible, bouton "Marquer comme réapprovisionné"
- Historique mouvements stock V1 = log simple (qui, quand, combien)

**Limites MVP :** Pas de recettes (produit composé), pas de fournisseurs, pas de bon de commande.

**Acceptation :**
- [ ] Manager met poulet braisé à 0 → serveur ne peut plus l'ajouter (message "Rupture")
- [ ] Alerte stock faible apparaît dans dashboard

---

### 4.8 Non-Functional Requirements MVP

| Catégorie | Exigence |
| :--- | :--- |
| **Performance** | p95 API < 300ms, KDS update < 1s, support 50 req/sec / restaurant |
| **Disponibilité** | 99.5% visé, dégradation gracieuse si Redis down |
| **Sécurité** | RBAC, isolation tenant, bcrypt 12, JWT, rate-limit, validation Zod globale, pas de PII inutile loggé |
| **Scalabilité** | stateless backend, horizontal via Docker |
| **UX** | Touch-friendly 44px min, contrast WCAG AA, keyboard accessible, FR/EN i18n préparé |
| **Offline** | Waiter app file d'attente locale, indicateur "Hors ligne" |
| **Logs & Audit** | Qui a fait quoi, quand, pour commandes & paiements |

### 4.9 Out of Scope - Explicitement NON dans MVP

- Réservation de table
- Livraison & zones
- Programme fidélité / coupons complexes
- Prédiction IA / recommandations
- Multi-restaurant pour 1 owner (prévu roadmap)
- Intégration comptable (Quickbooks)
- App native client iOS/Android store
- Gestion code barre / inventaire avancé

---

## 5. Future Roadmap

Vision post-MVP en 3 horizons.

### Horizon 1: Scale & Efficiency (3-6 mois après MVP) — V1.1 - V1.5

**Objectif :** Rendre Restova 10x plus efficace pour restaurants existants.

- **QR Ordering Actif** : client commande réellement depuis son téléphone, serveur valide. Réduit pression midi.
- **Assistant IA Restaurant (Restova AI)** : Chatbot intégré dashboard : "Pourquoi mon CA a baissé mardi ?" → analyse auto. Suggestions : "Prévois 20% de poulet en plus samedi".
- **Inventaire Avancé + Recettes** : lien ingrédients ↔ produits, coût de revient, marge réelle, alerte gaspillage.
- **Gestion Personnel Avancée** : planning, pointage, calcul pourboires, performance détaillée.
- **Paiement Intégré** : vraie intégration Wave / Orange Money API + TPE SumUp/Yoco.
- **App Mobile Manager** : iOS/Android pour piloter à distance.

### Horizon 2: Revenue Expansion (6-12 mois) — V2.0

**Objectif :** Augmenter le CA du restaurant avec Restova, pas seulement gérer.

- **Prédiction des Ventes** : Forecasting par jour/heure basé sur historique, météo, événements locaux. Aide aux achats.
- **Recommandations Intelligentes** : Upsell automatique serveur ("Le client a pris attiéké, propose poisson") + QR suggestions.
- **Fidélité Client** : CRM léger, points, niveaux, anniversaires, envoi SMS/WhatsApp campagnes (opt-in).
- **Réservation de Tables** : Module réservation en ligne + QR salle d'attente + no-show tracking.
- **Livraison Native** : Intégration propre + gestion coursiers ou agrégateurs (Glovo, Yango).
- **Application Mobile Client** : PWA → App store blanche pour commande à emporter.
- **Multi-Restaurants** : Un owner gère N restaurants, consolidation CA, menu centralisé.

### Horizon 3: Platform & Intelligence (12-24 mois) — V3.0

**Objectif :** Devenir la plateforme de référence.

- **Analyse Comportement Client** : RFM, panier moyen par segment, churn, LTV.
- **Marketplace d'Intégrations** : Compta, fournisseurs (stock auto-commande), RH paie, marketing.
- **IA Générative Opérationnelle** : Génération menu, photos plats via IA, description SEO, optimisation prix dynamique (heure creuse).
- **Voix & KDS Voice** : Commande vocale cuisine, assistant vocal serveur.
- **Hardware Restova** : Tablette durcie + imprimante cuisine certifiée + tiroir caisse kit.
- **Benchmark Anonymisé** : "Votre ticket moyen est 12% sous la moyenne des restaurants similaires à Abidjan"

**Roadmap visuelle :**

```
MVP (Maintenant) -> V1.2 QR Actif + Paiement API -> V1.8 Inventory + Staff
-> V2.0 Loyalty + Booking + Delivery -> V3.0 AI Platform + Multi-site
```

Chaque phase inclut migration données sans downtime et feature-flag.

---

## 6. User Stories

Format standard : `En tant que [persona], je veux [action] afin de [bénéfice mesurable].`

### 6.1 Authentication & Onboarding

- En tant que propriétaire, je veux créer mon restaurant en 5 étapes afin de commencer à vendre aujourd'hui.
- En tant que propriétaire, je veux inviter mon équipe avec un rôle afin qu'ils n'aient que les accès nécessaires.
- En tant que manager, je veux me connecter avec email/mot de passe en <2s afin de démarrer le service sans attendre.
- En tant que propriétaire, je veux déconnecter un employé qui a quitté l'équipe afin de sécuriser mon système.

### 6.2 Restaurant Management

- En tant que manager, je veux créer 20 tables avec zones afin de visualiser mon plan de salle.
- En tant que manager, je veux créer des catégories avec couleurs afin que le serveur trouve un plat en 2s.
- En tant que manager, je veux ajouter un produit avec photo et prix afin qu'il soit vendable immédiatement.
- En tant que manager, je veux désactiver un produit en 1 clic afin de signaler une rupture instantanément à toute l'équipe.
- En tant que propriétaire, je veux générer les QR codes de toutes mes tables en PDF afin de les imprimer et coller.

### 6.3 Order Management - Serveur

- En tant que serveur, je veux sélectionner une table et créer une commande rapidement afin de réduire le temps d'attente client à <30s.
- En tant que serveur, je veux rechercher "poulet" et voir les résultats instantanés afin de ne pas scroller 100 produits.
- En tant que serveur, je veux ajouter une note "sans oignon, allergie arachide" à un plat afin que la cuisine ne fasse pas d'erreur.
- En tant que serveur, je veux modifier une commande DRAFT sans annuler afin de corriger une erreur client.
- En tant que serveur, je veux envoyer en cuisine en 1 tap et voir confirmation "Envoyée à 12:03" afin d'être sûr.
- En tant que serveur, je veux voir le statut live de mes commandes (2 en préparation, 1 prête) afin de ne pas harceler la cuisine.
- En tant que serveur, je veux être notifié quand une commande est prête afin de servir chaud et vite.
- En tant que serveur, je veux voir qu'une table est "Addition demandée" afin de ne pas l'oublier.

### 6.4 Kitchen Display System - Chef

- En tant que chef, je veux recevoir automatiquement les commandes avec alerte sonore afin d'éviter les erreurs de transmission.
- En tant que chef, je veux voir le temps écoulé depuis l'envoi (vert/orange/rouge) afin de prioriser les plus anciennes.
- En tant que chef, je veux accepter puis marquer une commande prête en 2 clics afin de prévenir la salle instantanément.
- En tant que chef, je veux voir regroupées les mêmes occurences (ex: 4x Riz gras) sur 5 commandes afin de batcher la préparation.
- En tant que chef, je veux signaler "Rupture poulet" depuis le KDS afin que la salle arrête de le vendre.

### 6.5 Payment

- En tant que serveur, je veux encaisser en espèces avec calcul de monnaie afin de ne pas faire d'erreur de caisse.
- En tant que serveur, je veux encaisser en Wave en saisissant la référence afin de tracer les paiements mobiles.
- En tant que manager, je veux voir la clôture de caisse espèces attendues vs réelles afin de détecter les écarts.
- En tant que serveur, je veux générer un reçu clair pour le client afin qu'il parte avec une preuve.

### 6.6 Dashboard

- En tant que propriétaire, je veux voir le CA du jour vs hier en ouvrant l'app afin de savoir si la journée est bonne en 3s.
- En tant que manager, je veux voir les produits les plus vendus sur 7 jours afin d'ajuster mes achats.
- En tant que propriétaire, je veux exporter les ventes du mois en CSV afin de le donner à mon comptable.
- En tant que manager, je veux voir les commandes bloquées >15 min afin d'intervenir avant que le client s'énerve.

### 6.7 Inventory

- En tant que manager, je veux mettre un stock à 5 et seuil alerte à 2 afin d'être averti avant la rupture.
- En tant que serveur, je veux voir un produit grisé "Rupture" afin de ne pas le promettre au client.
- En tant que manager, je veux voir la liste des produits en alerte stock faible au démarrage afin de lancer les achats du matin.

### 6.8 Customer - QR Menu

- En tant que client, je veux scanner le QR de ma table et voir le menu à jour avec photos afin de choisir sans attendre.
- En tant que client, je veux voir "Disponible / Indisponible" en temps réel afin de ne pas être déçu.

---

## 7. Success Metrics

### 7.1 North Star Metric

**Nombre de commandes payées par restaurant par jour (Orders Paid / Day / Restaurant)**
Si ce chiffre augmente, c'est que Restova apporte réellement de la valeur opérationnelle.

### 7.2 KPIs Produit MVP (à mesurer dès semaine 1)

| KPI | Définition | Objectif MVP (30j) | Méthode mesure |
| :--- | :--- | :--- | :--- |
| **Temps moyen prise commande** | DRAFT → SENT_TO_KITCHEN | < 25s pour 1-3 items | event timestamp front |
| **Latence salle → cuisine** | SENT_TO_KITCHEN → KDS affiché | p95 < 1s | backend + socket metrics |
| **Nombre commandes / jour / resto** | COUNT paid per day | > 40 (resto 20 tables) | DB query |
| **Taux d'erreur commande** | Commande annulée après IN_PREPARATION / total | < 3% | status logs |
| **Temps moyen préparation** | IN_PREPARATION → READY | < 12 min | KDS timestamps |
| **Temps READY → SERVED** | Temps passe avant service | < 3 min | order logs |
| **Taux adoption équipe** | % commandes via Restova vs papier (déclaratif) | > 90% après 7j | survey manager |
| **Uptime KDS** | % temps KDS connecté pendant service | > 99% | socket health |
| **CSAT Restaurant** | NPS simple | > 45 | survey in-app |
| **Taux utilisation** | Jours actifs / jours ouverts | > 85% | login events |
| **Onboarding time** | Création resto → 1ère commande payée | < 15 min | analytics funnel |

### 7.3 Metrics Business (post-MVP)

- MRR, Churn, ARPU par taille resto
- CAC, LTV, Payback
- Activation : % restos ayant fait >10 commandes dans 7j après signup
- Expansion : % restos passant de 1 à 2+ employés actifs

### 7.4 Instrumentation MVP Minimal

- Events : `restaurant_created`, `user_login`, `table_created`, `product_created`, `order_created`, `order_status_changed`, `payment_completed`, `product_out_of_stock`
- Dashboard interne (ou PostHog/Mixpanel) pour funnel

---

## 8. Product Principles

Ces principes sont non-négociables et guident chaque décision design & tech.

### 1. Simple comme Apple

- 1 action principale par écran. Pas de modales imbriquées.
- Onboarding sans manuel. Un serveur doit réussir sa 1ère commande sans formation.
- Vocabulaire métier restaurant, pas jargon tech. "Envoyer en cuisine" pas "Submit order payload".

### 2. Fiable comme un Système Bancaire

- Pas de commande perdue. Jamais. Transaction ACID pour toute vente.
- Isolation tenant stricte auditée. Un bug ne doit jamais mélanger 2 restos.
- Traçabilité totale : qui, quoi, quand. Logs immuables pour paiements.
- Principe : "Si caisse pas carrée, c'est un bug P0".

### 3. Rapide comme une Application Moderne

- Interaction < 100ms ressentie. Optimistic UI.
- Temps réel vrai, pas de refresh. Socket.io comme colonne vertébrale.
- Touch first, 44px minimum, compatible mains mouillées / gants fins cuisine.
- Fonctionne sur Android 8 à 50$ et iPhone 12.

### 4. Intelligent grâce à l'IA (progressif)

- MVP = collecte data propre. V2 = intelligence qui agit.
- L'IA ne remplace pas l'humain, elle supprime les tâches idiotes.
- Chaque feature IA doit expliquer sa recommandation ("Parce que samedi dernier...").
- Pas de boîte noire sur les prix ou stocks.

### 5. Accessible aux Petits et Grands Restaurants

- Pricing qui commence bas, qui scale avec valeur (pas avec nombre de clics).
- Fonctionne avec ou sans internet haut débit. Mode dégradé offline.
- Supporte XOF, XAF, EUR, USD, Mobile Money natif.
- Design inclusif : FR/EN dès V1, contraste cuisine sombre, lisible en plein soleil terrasse.

### 6. Bonus - Principe Équipe Human + AI

- Toute feature doit avoir : PRD clair (ce doc), types partagés, tests, docs.
- Préférer l'explicite à l'implicite : une story = un critère d'acceptation testable.
- Les agents IA codent, l'humain valide l'expérience terrain. On build pour un vrai service vendredi soir, pas pour une démo.

---

## 9. MVP Development Priority

Priorisation MoSCoW adaptée en P0/P1/P2 pour focus engineering.

| Priorité | Fonctionnalité | Importance | Justification | Dépendances |
| :--- | :--- | :--- | :--- | :--- |
| **P0 - Critique** | **Authentication & RBAC + Tenancy** | Bloquant | Sans ça rien n'est sécurisé / isolé | DB schema |
| **P0** | **Restaurant Management - Tables CRUD** | Bloquant | Pas de commande sans table | Auth |
| **P0** | **Restaurant Management - Catégories & Produits CRUD** | Bloquant | Pas de menu = pas de vente | Auth |
| **P0** | **Order Management - Création DRAFT + Envoi cuisine** | Bloquant | Cœur du produit | Tables, Produits, Socket |
| **P0** | **Order Management - State Machine + Suivi statut** | Bloquant | Promesse temps réel | Socket, DB |
| **P0** | **KDS - Affichage temps réel + Actions Prête** | Bloquant | Ferme la boucle salle-cuisine | Orders, Socket |
| **P0** | **Payment - Espèces + reçu** | Bloquant | Sans paiement, pas de clôture | Orders |
| **P1 - Important** | **Dashboard V1 - CA jour + Commandes** | Haute | Valeur owner immédiate | Orders, Payments |
| **P1** | **Inventory Basic - ON/OFF + Stock qté + Alerte** | Haute | Évite ruptures visibles | Produits |
| **P1** | **QR Code génération par table + Menu digital lecture seule** | Haute | Différenciation + expérience client | Tables, Produits |
| **P1** | **Clôture de caisse + Rapports CSV** | Haute | Besoin manager quotidien | Payments |
| **P1** | **Offline queue + Reconnexion Socket robuste** | Haute | Terrain = coupures internet | Orders, KDS |
| **P1** | **Payment - Mobile Money + Carte (manuel)** | Moy-Haute | Localisation Afrique indispensable | Payments P0 |
| **P2 - Nice to have MVP** | **Split addition affichage** | Moyenne | Utile mais pas bloquant | Orders |
| **P2** | **Recherche / Filtre produits optimisée (<50ms)** | Moyenne | Conf VIP UX | Produits |
| **P2** | **Notifications READY -> Serveur (son + push)** | Moyenne | Améliore temps de service | KDS |
| **P2** | **Photos produits upload + Optimisation** | Basse-Moy | Valeur perçue client | Produits |
| **P2** | **Performance serveur ranking simple** | Basse | Utile owner mais pas jour 1 | Orders |
| **P3 - Explicitement Post-MVP** | QR Ordering actif, Fidélité, Réservation, Livraison, Multi-resto, IA, App client | - | Roadmap | - |

### Ordre de Développement Recommandé (6 semaines simulées)

**Sprint 0 (Semaine 0) : Fondations**
- Repo, types partagés, Prisma schema (Restaurant, User, Table, Category, Product, Order, OrderItem, Payment, InventoryLog), auth guards, Socket.io rooms

**Sprint 1 (P0) : Catalogue & Tables**
- Auth + Tables + Catégories + Produits API + UI Dashboard

**Sprint 2 (P0) : Orders Cœur**
- Order CRUD + State Machine + Socket events + Waiter App UI prise commande

**Sprint 3 (P0) : KDS + Paiement Espèces**
- KDS UI + Actions + Paiement espèces + Reçu

**Sprint 4 (P1) : Finitions MVP**
- Inventory basic + QR Menu lecture seule + Mobile Money/Card manuel + Clôture caisse

**Sprint 5 (P1) : Dashboard + Hardening**
- Dashboard V1 + Offline queue + tests E2E service complet (1 resto = 1 service vendredi = 50 commandes)

**Critère de sortie MVP :** 1 restaurant pilote réel peut faire un service complet sans papier avec 2 serveurs, 1 cuisine, 1 manager.

---

## 10. Annexes

### 10.1 Modèle de Données MVP (résumé conceptuel)

```
Restaurant (id, name, slug, country, currency, timezone)
  └─ User (id, restaurantId, email, role, name)
  └─ Table (id, restaurantId, number, zone, capacity, qrToken)
  └─ Category (id, restaurantId, name, color, order)
  └─ Product (id, restaurantId, categoryId, name, price, available, stockQty, lowThreshold, photoUrl, allergens)
  └─ Order (id, restaurantId, tableId, waiterId, status, total, createdAt)
      └─ OrderItem (id, orderId, productId, qty, unitPrice, note)
      └─ Payment (id, orderId, method[CASH,MOBILE_MONEY,CARD], amount, transactionRef)
      └─ StatusLog (id, orderId, from, to, byUserId, at)
```

### 10.2 Risques & Mitigations

| Risque | Impact | Mitigation MVP |
| :--- | :--- | :--- |
| Coupure internet en service | Perte commandes, chaos | Offline queue + indicateur + reconnexion auto + mode SMS fallback doc |
| KDS tablette qui chauffe / se coupe | Cuisine aveugle | KDS web léger, auto-reconnect, historique re-fetch, 2nd écran recommandé |
| Serveur supprime mauvaise commande | Perte CA | Soft delete + confirmation manager si > SENT + audit log |
| Produit supprimé alors qu'utilisé | Historique cassé | Jamais de hard delete, archiver, garder snapshot prix |
| Mobile Money faux reçu | Fraude | Champ ref obligatoire + validation manager + log |

### 10.3 Questions Ouvertes (à trancher avant dev)

- [ ] Paiement Mobile Money : intégration API Wave/Orange dès MVP ou manuel seulement ? → Décision : manuel traces pour MVP, API en V1.2 (paper).
- [ ] Devises : support XOF/XAF même table ou 1 devise par restaurant ? → Décision : 1 devise par restaurant MVP.
- [ ] Photos upload : S3 local (MinIO) ou URL externe V1 ? → Décision : URL + upload local simple backend /uploads (pas S3 MVP).
- [ ] Langues : FR par défaut + EN préparé i18n ? → Décision : FR UI MVP, clés i18n dès début.
- [ ] Nombre max tables/produits MVP ? → Limite soft 100 tables, 500 produits pour perf.

### 10.4 Glossaire

- **rOS** : Restaurant Operating System
- **KDS** : Kitchen Display System (écran cuisine)
- **P0/P1/P2** : Priorité développement
- **RBAC** : Role-Based Access Control
- **Tenant** : Restaurant = isolation données
- **QR Ordering** : Client scanne QR → voit menu → commande (lecture MVP, actif V1.2)
- **Clôture** : Fermeture de caisse journalière
- **Passe** : Zone cuisine où plats prêts attendent serveurs

### 10.5 Collaboration Human + AI Agents

Ce PRD est conçu pour être exploitable par une équipe hybride.

- **Source de vérité** : ce PRD + `docs/architecture.md` + `packages/types`
- **Workflow** : Issue GitHub -> Branch -> Types first -> API + Tests -> UI -> E2E -> Review humaine
- **Règles agents** : Toujours créer les types partagés d'abord, jamais de données cross-tenant, tout statut centralisé en state machine, Socket.io pour tout ce qui est temps réel, logs audit obligatoires pour argent.
- **Definition of Done** : feature listée P0 avec critères d'acceptation cochés + test E2E + doc API + capture écran.

---

## Changelog PRD

- **v1.0 - 2026-08-09** : Création initiale MVP scope complet, personas, roadmap, metrics, principles, priorisation. Prêt pour kickoff engineering.

---

> **Restova** — *Simple comme Apple, Fiable comme une banque, Rapide comme une app moderne, Intelligent grâce à l'IA.*

> Prochaine étape : Validation PO + découpage en Issues GitHub -> Sprint 0 Fondations.

