import { LucideIcon } from 'lucide-react';

// Types pour le système d'administration

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'agent_gare' | 'chauffeur' | 'comptable';
  gare?: string;
  avatar?: string;
  lastLogin?: Date;
}

export interface Reservation {
  id: string;
  ticketNumber: string;
  passengerName: string;
  passengerPhone: string;
  passengerCNI?: string;
  origin: string;
  destination: string;
  departureDate: string;
  departureTime: string;
  seatNumber: string;
  busType: 'standard' | 'vip';
  price: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  paymentStatus: 'paid' | 'unpaid' | 'refunded';
  paymentMethod?: 'cash' | 'mobile_money' | 'card';
  createdBy: string;
  createdAt: Date;
  notes?: string;
}

export interface Colis {
  id: string;
  trackingNumber: string;
  senderName: string;
  senderPhone: string;
  recipientName: string;
  recipientPhone: string;
  origin: string;
  destination: string;
  weight: number; // en kg
  description: string;
  declaredValue?: number;
  price: number;
  status: 'registered' | 'in_transit' | 'arrived' | 'delivered' | 'returned';
  departureDate?: string;
  arrivalDate?: string;
  currentLocation: string;
  paymentStatus: 'paid' | 'unpaid';
  createdBy: string;
  createdAt: Date;
  notes?: string;
}

export interface Bus {
  id: string;
  plateNumber: string;
  model: string;
  brand: string;
  year: number;
  type: 'standard' | 'vip';
  capacity: number;
  status: 'active' | 'maintenance' | 'retired';
  currentLocation?: string;
  assignedRoute?: string;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  mileage: number;
  fuelLevel?: number;
  assignedDriver?: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  notes?: string;
}

export interface MaintenanceRecord {
  id: string;
  busId: string;
  date: Date;
  type: 'preventive' | 'corrective' | 'inspection';
  description: string;
  cost: number;
  technician: string;
  nextMaintenanceKm?: number;
  partsReplaced?: string[];
}

export interface Staff {
  id: string;
  matricule: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  role: 'chauffeur' | 'agent_gare' | 'mecanicien' | 'controleur' | 'comptable' | 'manager';
  hireDate: Date;
  status: 'active' | 'inactive' | 'suspended';
  assignedGare?: string;
  assignedBus?: string;
  salary?: number;
  documents?: {
    permis?: string;
    cni?: string;
    contrat?: string;
  };
  performance?: number; // 0-100
  notes?: string;
}

export interface Trip {
  id: string;
  route: string;
  busId: string;
  driverId: string;
  departureDate: string;
  departureTime: string;
  arrivalTime?: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  seatsBooked: number;
  seatsAvailable: number;
  revenue: number;
  fuelCost?: number;
  notes?: string;
}

export interface DashboardStats {
  todayReservations: number;
  todayRevenue: number;
  activeBuses: number;
  pendingColis: number;
  totalStaff: number;
  monthRevenue: number;
  reservationsTrend: number; // pourcentage
  revenueTrend: number;
}

export interface RevenueData {
  date: string;
  reservations: number;
  colis: number;
  total: number;
}

export interface AdminModule {
  id: string;
  name: string;
  icon: LucideIcon;
  path: string;
  color: string;
  description: string;
  badge?: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface FinancialReport {
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate: Date;
  totalRevenue: number;
  reservationRevenue: number;
  colisRevenue: number;
  expenses: number;
  profit: number;
  transactionCount: number;
}
