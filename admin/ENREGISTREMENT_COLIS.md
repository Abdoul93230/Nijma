# 📦 Système d'Enregistrement de Colis SONITRAV

## 🎯 Fonctionnalité

Le système d'enregistrement de colis permet de créer des bordereaux d'expédition professionnels avec :
- ✅ Formulaire complet d'enregistrement
- ✅ Génération automatique de numéro de suivi unique (format: SNTV-YYMM-XXXX)
- ✅ QR Code pour traçabilité
- ✅ Coupon PDF imprimable en 2 exemplaires
- ✅ Calcul automatique des tarifs
- ✅ Informations détaillées expéditeur/destinataire

---

## 📋 Processus d'Enregistrement

### Étape 1 : Remplissage du Formulaire

Le formulaire collecte les informations suivantes :

#### **Informations Expéditeur**
- Nom complet (requis)
- Numéro de téléphone (requis)

#### **Informations Destinataire**
- Nom complet (requis)
- Numéro de téléphone (requis)

#### **Trajet**
- Ville de départ (sélection parmi les 8 villes)
- Ville de destination (sélection parmi les 8 villes)

#### **Détails du Colis**
- **Type de colisage** (requis):
  - Enveloppe (1 000 F)
  - Petit colis -5kg (2 000 F)
  - Moyen colis -20kg (5 000 F)  
  - Grand colis +20kg (calculé selon poids)
- **Poids en kg** (requis) - calcul automatique du tarif
- **Valeur déclarée** (optionnel) - pour assurance
- **Description du contenu** (requis)
- **Remarques spéciales** (optionnel) - Ex: "Fragile"

---

## 💰 Grille Tarifaire Automatique

Le système calcule automatiquement le tarif selon :

```javascript
- Enveloppe : 1 000 F CFA (tarif fixe)
- Poids ≤ 5kg : 2 000 F CFA
- Poids ≤ 20kg : 5 000 F CFA
- Poids > 20kg : 2 500 F CFA par tranche de 5kg
```

Le tarif s'affiche en temps réel lors de la saisie du poids.

---

## 🎫 Coupon d'Expédition

### Étape 2 : Aperçu et Génération

Après validation du formulaire, un aperçu du coupon s'affiche avec :

**Informations affichées sur le coupon :**

#### **En-tête**
- Logo SONITRAV
- Coordonnées société (+227 20 00 00 00)
- QR Code de traçabilité
- Indication "Exemplaire COLIS" ou "Exemplaire CLIENT"

#### **Numéros de référence**
- **Numéro de suivi** : Format SNTV-YYMM-XXXX (en grand, police monospace)
- **Numéro de colis** : Format COL-YYYY-XXXX

#### **Tarif**
- Prix total en gros caractères
- Valeur déclarée (si renseignée)

#### **Expéditeur** (cadre bleu)
- Nom complet
- Téléphone
- Ville de départ

#### **Destinataire** (cadre vert)
- Nom complet
- Téléphone
- Ville de destination

#### **Détails du Colis**
- Type de colisage
- Poids exact
- Date d'envoi
- Description du contenu
- Remarques spéciales (si présentes)

#### **Pied de page**
- Emplacement signature expéditeur
- Emplacement cachet SONITRAV
- Lien de traçage : `sonitrav.ne/track/[NUMERO_SUIVI]`

---

## 🖨️ Impression

### Fonctionnalités d'impression

Le système génère **2 exemplaires identiques** :

1. **Exemplaire COLIS** : À apposer sur le colis
2. **Exemplaire CLIENT** : Reçu remis à l'expéditeur

**Actions disponibles :**

- 📄 **Modifier** : Retour au formulaire pour correction
- 🖨️ **Imprimer** : Lance l'impression directe (navigateur)
- ✅ **Enregistrer** : Sauvegarde le colis dans la base de données

**Optimisations d'impression :**
- Format A4 optimisé
- Saut de page automatique entre les 2 exemplaires
- Masquage des boutons lors de l'impression
- Bordures et mise en page professionnelle

---

## 🔍 QR Code de Traçabilité

### Génération automatique

Chaque colis reçoit un QR Code unique qui encode :
```
https://sonitrav.ne/track/[NUMERO_SUIVI]
```

**Service utilisé** : API QRServer.com
```javascript
https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=[URL]
```

**Avantages :**
- ✅ Pas de dépendance externe à installer
- ✅ QR Code généré instantanément
- ✅ Scannable avec n'importe quel smartphone
- ✅ Lien direct vers page de traçage

---

## 📊 Intégration dans le Système

### Accès

**URL** : `/admin/colis`

**Bouton** : "Nouveau Colis" (en haut à droite)

### Flux de données

```
1. Clic "Nouveau Colis"
   ↓
2. Formulaire d'enregistrement
   ↓
3. Validation et calcul automatique
   ↓
4. Génération du coupon (2 exemplaires)
   ↓
5. Aperçu avec QR Code
   ↓
6. Options: Modifier / Imprimer / Enregistrer
   ↓
7. Sauvegarde dans la liste des colis
   ↓
8. Notification de succès
```

### Sauvegarde

Le colis enregistré est ajouté en tête de liste avec :
- ID unique généré
- Numéro de suivi unique
- Statut initial : "En attente"
- Date d'envoi : Date du jour
- Toutes les informations saisies

---

## 🎨 Design et UX

### Codes couleur

- **Expéditeur** : Bordure bleue (Blue 50/200)
- **Destinataire** : Bordure verte (Green 50/200)
- **Trajet** : Bordure violette (Purple 50/200)
- **Tarif** : Fond jaune SONITRAV (Yellow/20)
- **Détails** : Fond gris (Gray 50)

### Validation

- Champs obligatoires marqués par `*`
- Validation HTML5 native
- Messages d'erreur clairs
- Calcul tarif en temps réel

---

## 🚀 Fonctionnalités Futures

### À développer

- [ ] **Scan du QR Code** pour mise à jour du statut
- [ ] **Page de traçage publique** (`/track/[numero]`)
- [ ] **Envoi SMS** du numéro de suivi à l'expéditeur
- [ ] **Historique des modifications** de statut
- [ ] **Export Excel** de tous les colis
- [ ] **Signature électronique** de l'expéditeur
- [ ] **Photo du colis** avant expédition
- [ ] **Assignation automatique** au prochain bus
- [ ] **Notification SMS** à l'arrivée pour le destinataire
- [ ] **Impression code-barres** en plus du QR code
- [ ] **Étiquettes thermiques** (format 10x15cm)
- [ ] **API REST** pour intégration app mobile

---

## 📱 Compatibilité

### Navigateurs supportés

- ✅ Chrome/Edge (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

### Impression

- Format A4 (21 x 29.7 cm)
- Marges : Auto
- Orientation : Portrait
- Compatible imprimantes laser et jet d'encre

---

## 🔐 Sécurité

### Numéro de suivi

Format : `SNTV-YY-MM-XXXX`
- `SNTV` : Préfixe SONITRAV
- `YY` : Année (2 chiffres)
- `MM` : Mois (2 chiffres)
- `XXXX` : Nombre aléatoire unique (4 chiffres)

Exemple : `SNTV-24-02-3847`

### Données sensibles

- Pas de stockage de données bancaires
- Numéros de téléphone masquables (à implémenter)
- Accès restreint à l'admin

---

## 📄 Exemple de Coupon Généré

```
┌─────────────────────────────────────────────────────┐
│  [S]  SONITRAV                    [QR CODE]        │
│       Transport & Messagerie       ████████        │
│       Tél: +227 20 00 00 00        ████████        │
│                                    EXEMPLAIRE       │
│                                      COLIS          │
├═════════════════════════════════════════════════════┤
│                                                     │
│  N° SUIVI: SNTV-24-02-3847    N° COLIS: COL-2024-  │
│            (gros caractères)           0156         │
│                                                     │
│  TARIF: 5 000 F CFA     Valeur: 50 000 F          │
│  (en évidence)                                      │
│                                                     │
│  ┌──────── EXPÉDITEUR ────────┐ ┌─ DESTINATAIRE ─┐│
│  │ Amadou Ibrahim             │ │ Fatima Hassan  ││
│  │ 📞 +227 90 12 34 56        │ │ 📞 +227 91 23  ││
│  │ 📍 Niamey                  │ │ 📍 Maradi      ││
│  └────────────────────────────┘ └────────────────┘│
│                                                     │
│  DÉTAILS DU COLIS:                                 │
│  Type: Moyen colis  Poids: 15.5 kg  Date: 24/02/24│
│  Description: Documents administratifs + livres    │
│  ⚠️ Remarques: Fragile - Manipuler avec précaution│
│                                                     │
├─────────────────────────────────────────────────────┤
│  Signature:____________  Cachet SONITRAV: [    ]  │
│                                                     │
│  Traçage: sonitrav.ne/track/SNTV-24-02-3847       │
└─────────────────────────────────────────────────────┘
```

---

## 💡 Conseils d'Utilisation

### Pour les agents de gare

1. **Vérifier** toutes les informations avec le client
2. **Peser** le colis devant le client
3. **Confirmer** le tarif calculé
4. **Imprimer** les 2 exemplaires
5. **Apposer** l'exemplaire COLIS sur le paquet
6. **Remettre** l'exemplaire CLIENT à l'expéditeur
7. **Apposer** le cachet SONITRAV sur les 2 exemplaires
8. **Faire signer** l'expéditeur sur les 2 exemplaires

### Pour le suivi

- Le numéro de suivi est **unique et permanent**
- Il permet de retrouver le colis dans la base de données
- Le QR Code peut être scanné à chaque étape du parcours
- Le client peut suivre son colis en ligne via le numéro

---

**Développé pour SONITRAV** 🚌📦  
*La route en toute confiance*
