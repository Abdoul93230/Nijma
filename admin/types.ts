import { LucideIcon } from 'lucide-react';

// Types pour les réservations
export interface Reservation {
  id: string;
  passagerNom: string;
  passagerPrenom: string;
  passagerTel: string;
  passagerEmail?: string;
  depart: string;
  destination: string;
  dateVoyage: string;
  heureDepart: string;
  typeBillet: 'Standard' | 'VIP';
  prix: number;
  siegeNumero?: string;
  statut: 'En attente' | 'Confirmé' | 'Annulé' | 'Terminé';
  dateReservation: string;
  modePaiement: 'Espèces' | 'Orange Money' | 'Moov Money' | 'Carte bancaire';
  paiementStatut: 'En attente' | 'Payé' | 'Remboursé';
}

// Types pour les colis
export interface Colis {
  id: string;
  expediteurNom: string;
  expediteurPrenom?: string;
  expediteurTel: string;
  expediteurEmail?: string;
  expediteurAdresse?: string;
  destinataireNom: string;
  destinatairePrenom?: string;
  destinataireTel: string;
  destinataireEmail?: string;
  destinataireAdresse?: string;
  villeDepart: string;
  villeDestination: string;
  poids: number;
  description: string;
  valeurDeclaree?: number;
  typeColisage: 'Enveloppe' | 'Petit colis' | 'Moyen colis' | 'Grand colis';
  tarif: number;
  dateEnvoi: string;
  dateReception?: string;
  statut: 'En attente' | 'En transit' | 'Arrivé' | 'Livré' | 'Problème';
  numeroSuivi: string;
  busId?: string;
  remarques?: string;
  fragile?: boolean;
  assurance?: boolean;
}

// Types pour la flotte
export interface Vehicule {
  id: string;
  immatriculation: string;
  marque: string;
  modele: string;
  annee: number;
  typeVehicule: 'NIJMA Confort' | 'NIJMA Prestige (VIP)';
  nombrePlaces: number;
  kilometrage: number;
  derniereRevision: string;
  prochaineRevision: string;
  statut: 'Actif' | 'En maintenance' | 'Hors service';
  affectationRoute?: string;
  chauffeurId?: string;
  dateAchat: string;
  assuranceExpiration: string;
  visiteExpiration: string;
}

// Types pour les chauffeurs
export interface Chauffeur {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  dateNaissance: string;
  numeroPermis: string;
  typePermis: string;
  dateEmbauchage: string;
  statut: 'Actif' | 'En congé' | 'Inactif';
  vehiculeAttribue?: string;
  routeHabituelle?: string;
  adresse: string;
  emailContact?: string;
  nombreVoyages: number;
  evaluation: number; // Sur 5
}

// Types pour les statistiques
export interface StatistiquesDashboard {
  reservationsAujourdhui: number;
  colisEnTransit: number;
  flotteActive: number;
  revenuJournalier: number;
  reservationsSemaine: number;
  colisSemaine: number;
  occupationMoyenne: number;
  clientsSatisfaits: number;
}

// Types pour les modules de navigation admin
export interface AdminModule {
  id: string;
  nom: string;
  description: string;
  icon: LucideIcon;
  path: string;
  color: string;
  badge?: number;
}

// Types pour les utilisateurs admin
export interface AdminUser {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'Super Admin' | 'Gestionnaire' | 'Agent' | 'Comptable';
  avatar?: string;
  telephone: string;
  dernierAcces: string;
  actif: boolean;
}

// Types pour les routes/trajets
export interface TrajetProgramme {
  id: string;
  routeNom: string;
  villeDepart: string;
  villeArrivee: string;
  heureDepart: string;
  heureArrivee: string;
  joursSemaine: string[];
  vehiculeId: string;
  chauffeurId: string;
  tarifStandard: number;
  tarifVIP: number;
  statut: 'Actif' | 'Suspendu' | 'Annulé';
}

// Types pour les notifications
export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  titre: string;
  message: string;
  dateCreation: string;
  lu: boolean;
  lien?: string;
}
