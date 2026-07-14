# 🚌 SONITRAV - Système d'Administration

## 📁 Structure du Système Admin

Le système d'administration SONITRAV est un **tableau de bord complet** pour gérer toutes les opérations de la société de transport. Il est accessible via l'URL `/admin`.

### **Fichiers créés**

```
admin/
├── types.ts              # Types TypeScript pour toutes les entités
├── AdminLayout.tsx       # Layout principal avec sidebar et header
├── Dashboard.tsx         # Tableau de bord avec statistiques
├── Reservations.tsx      # Gestion des réservations de billets
├── Colis.tsx            # Gestion des colis et messagerie
├── Flotte.tsx           # Gestion du parc automobile
└── Chauffeurs.tsx       # Gestion du personnel de conduite
```

---

## 🎯 **Modules Disponibles**

### 1. **Dashboard** (`/admin`)
**Vue d'ensemble des opérations quotidiennes**

**Fonctionnalités** :
- ✅ Statistiques en temps réel (réservations, revenus, colis, bus actifs)
- ✅ Graphique des revenus de la semaine
- ✅ Alertes et notifications importantes
- ✅ Liste des réservations récentes
- ✅ Suivi des bus en circulation

**KPI affichés** :
- Nombre de réservations du jour
- Revenus journaliers
- Colis en transit
- Taux d'occupation de la flotte

---

### 2. **Réservations** (`/admin/reservations`)
**Gestion complète des billets de voyage**

**Fonctionnalités** :
- ✅ Liste de toutes les réservations avec filtres
- ✅ Recherche par ID, nom, téléphone
- ✅ Statuts : Confirmé, En attente, Annulé, Terminé
- ✅ Informations détaillées : passager, trajet, date, siège
- ✅ Gestion des paiements (Espèces, Orange Money, Moov Money, Carte)
- ✅ Export des données
- ✅ Actions : Voir, Modifier, Supprimer

**Données suivies** :
- Informations passager (nom, prénom, contact, email)
- Détails voyage (départ, destination, date, heure)
- Type de billet (Standard / VIP)
- Prix et mode de paiement
- Statut de paiement

---

### 3. **Colis** (`/admin/colis`)
**Suivi et gestion de la messagerie**

**Fonctionnalités** :
- ✅ Gestion des envois de colis
- ✅ Numéro de suivi unique (SNTV24XXX)
- ✅ Statuts : En attente, En transit, Arrivé, Livré, Problème
- ✅ Informations expéditeur et destinataire
- ✅ Détails du colis (poids, type, valeur déclarée)
- ✅ Affectation aux bus
- ✅ Grille tarifaire

**Types de colis** :
- Enveloppe / Courrier
- Petit colis (-5kg)
- Moyen colis (-20kg)
- Grand colis (+20kg)

**Tracking** :
- Assignation automatique au bus
- Mise à jour du statut en temps réel
- Remarques et notes spéciales

---

### 4. **Flotte** (`/admin/flotte`)
**Gestion du parc automobile**

**Fonctionnalités** :
- ✅ Inventaire complet des véhicules
- ✅ Informations techniques (marque, modèle, année, immatriculation)
- ✅ Suivi du kilométrage
- ✅ Planning de maintenance
- ✅ Alertes de révision
- ✅ Gestion des documents (assurance, visite technique)
- ✅ Affectation des routes
- ✅ Statuts : Actif, En maintenance, Hors service

**Données véhicule** :
- Type : SONITRAV Confort (48 places) ou Prestige VIP (32 places)
- Kilométrage actuel
- Dernière révision / Prochaine révision
- Date d'achat
- Expiration assurance et visite technique
- Chauffeur attribué
- Route habituelle

**Alertes maintenance** :
- Calcul automatique des jours restants avant révision
- Notifications pour documents expirés
- Suivi historique des interventions

---

### 5. **Chauffeurs** (`/admin/chauffeurs`)
**Gestion du personnel de conduite**

**Fonctionnalités** :
- ✅ Base de données des chauffeurs
- ✅ Profils détaillés
- ✅ Permis de conduire et validité
- ✅ Évaluation et notation (sur 5 étoiles)
- ✅ Historique des voyages
- ✅ Affectation véhicule et route
- ✅ Statuts : Actif, En congé, Inactif

**Informations chauffeur** :
- Identité complète (nom, prénom, date naissance)
- Coordonnées (téléphone, email, adresse)
- Permis de conduire (numéro, type, validité)
- Date d'embauche
- Véhicule attribué
- Route habituelle
- Nombre total de voyages
- Évaluation globale

**Calculs automatiques** :
- Âge du chauffeur
- Années d'expérience
- Statistiques de performance

---

## 🎨 **Design System**

### **Couleurs utilisées**
- **Bleu SONITRAV** : `#1E2F8A` (ultra-dark: `#101D5E`)
- **Jaune SONITRAV** : `#F2C200`
- **Statuts** :
  - ✅ Vert (Confirmé, Actif, Livré)
  - ⏳ Jaune (En attente, En maintenance)
  - ❌ Rouge (Annulé, Hors service, Problème)
  - 🔵 Bleu (En transit)

### **Composants UI**
- Cards arrondies (border-radius: 1.5rem à 2rem)
- Tableaux responsives avec hover effects
- Badges de statut colorés
- Boutons d'action avec icônes
- Formulaires de recherche et filtres
- Statistiques avec icônes

---

## 🔐 **Accès et Navigation**

### **URL d'accès**
```
http://localhost:3000/#/admin
```

### **Navigation**
- **Sidebar gauche** : Menu principal avec icônes
- **Header supérieur** : Recherche globale, notifications, profil utilisateur
- **Responsive** : Sidebar rétractable, menu mobile

### **Menu principal**
1. 📊 Tableau de Bord
2. 🎫 Réservations
3. 📦 Colis
4. 🚌 Flotte
5. 👥 Chauffeurs
6. 💰 Finances (à développer)
7. ⚙️ Paramètres (à développer)

---

## 🚀 **Fonctionnalités Futures à Développer**

### **Module Finances**
- Rapports comptables
- Suivi des revenus par ligne
- Gestion des dépenses
- Bilans mensuels/annuels

### **Module Paramètres**
- Gestion des utilisateurs admin
- Configuration des tarifs
- Gestion des routes et horaires
- Configuration système

### **Améliorations**
- [ ] Système d'authentification complet
- [ ] Permissions par rôle (Super Admin, Gestionnaire, Agent, Comptable)
- [ ] Impression des billets et bordereaux
- [ ] Notifications push en temps réel
- [ ] Intégration paiement mobile (Orange Money, Moov Money)
- [ ] API REST pour mobile app
- [ ] Export Excel/PDF des rapports
- [ ] Historique et logs d'actions
- [ ] Système de messaging interne

---

## 📊 **Données de Démonstration**

Tous les modules contiennent des **données de test réalistes** pour permettre une démonstration immédiate :

- **5 réservations** avec différents statuts
- **5 colis** avec suivi complet
- **5 véhicules** avec état de maintenance
- **6 chauffeurs** avec évaluations

---

## 🛠️ **Technologies Utilisées**

- **React 19** avec TypeScript
- **React Router DOM 7** pour le routing
- **Lucide React** pour les icônes
- **Tailwind CSS** pour le styling
- **Types TypeScript** stricts pour la sécurité

---

## 📝 **Types Principaux**

```typescript
// Réservation
interface Reservation {
  id, passager (nom, prénom, tel, email),
  depart, destination, dateVoyage, heureDepart,
  typeBillet, prix, siegeNumero, statut,
  modePaiement, paiementStatut
}

// Colis
interface Colis {
  id, expéditeur, destinataire,
  villeDepart, villeDestination,
  poids, description, valeurDeclaree,
  typeColisage, tarif, statut, numeroSuivi
}

// Véhicule
interface Vehicule {
  id, immatriculation, marque, modele, annee,
  typeVehicule, nombrePlaces, kilometrage,
  derniereRevision, prochaineRevision, statut,
  affectationRoute, chauffeurId
}

// Chauffeur
interface Chauffeur {
  id, nom, prenom, telephone, dateNaissance,
  numeroPermis, typePermis, dateEmbauchage,
  statut, vehiculeAttribue, routeHabituelle,
  nombreVoyages, evaluation
}
```

---

## 🎯 **Point de Départ pour le Développement**

Ce système admin constitue une **base solide** pour la digitalisation complète de SONITRAV. 

**Prochaines étapes recommandées** :
1. ✅ Connecter à une vraie base de données (MongoDB, PostgreSQL)
2. ✅ Créer une API backend (Node.js/Express ou Python/FastAPI)
3. ✅ Implémenter l'authentification JWT
4. ✅ Ajouter la gestion des droits (RBAC)
5. ✅ Intégrer les paiements mobiles
6. ✅ Développer une app mobile pour les agents de gare
7. ✅ Mettre en place un système de reporting avancé

---

**Développé pour SONITRAV** 🚌  
*La route en toute confiance*
