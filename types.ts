import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Station {
  name: string;
  quartier: string;
  contact: string;
  isMain?: boolean;
}

export interface RegionData {
  id: string;
  name: string;
  coords: { x: number; y: number }; // Percentage on map
  gares: Station[];
  departures: { 
    dest: string; 
    time: string; 
    freq: string;
    priceStd: number; // Prix Standard
    priceVip: number; // Prix VIP
  }[];
}

export interface RouteInfo {
  origin: string;
  destination: string;
  distance: string;
  duration: string;
  frequency: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FleetType {
  name: string;
  description: string;
  features: string[];
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

// ============================================
// ADMIN PANEL TYPES
// ============================================

export interface Reservation {
  id: string;
  reservationNumber: string;
  passengerName: string;
  passengerPhone: string;
  origin: string;
  destination: string;
  departureDate: string;
  departureTime: string;
  seatNumber: string;
  ticketType: 'standard' | 'vip';
  price: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  createdAt: string;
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
  weight: number;
  description: string;
  price: number;
  status: 'registered' | 'in-transit' | 'arrived' | 'delivered' | 'returned';
  currentLocation?: string;
  departureDate: string;
  estimatedArrival: string;
  actualDelivery?: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  registrationNumber: string;
  type: 'standard' | 'vip';
  brand: string;
  model: string;
  year: number;
  capacity: number;
  status: 'active' | 'maintenance' | 'retired';
  currentLocation?: string;
  mileage: number;
  lastMaintenance: string;
  nextMaintenance: string;
  assignedDriver?: string;
  notes?: string;
}

export interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  licenseNumber: string;
  licenseExpiry: string;
  status: 'active' | 'on-leave' | 'suspended' | 'retired';
  experience: number; // years
  rating: number;
  assignedVehicle?: string;
  currentRoute?: string;
  hireDate: string;
}

export interface Trip {
  id: string;
  tripNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  vehicleId: string;
  driverId: string;
  availableSeats: number;
  totalSeats: number;
  priceStandard: number;
  priceVip: number;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'delayed';
  actualDepartureTime?: string;
  actualArrivalTime?: string;
  date: string;
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  type: 'routine' | 'repair' | 'inspection';
  description: string;
  cost: number;
  performedBy: string;
  startDate: string;
  endDate?: string;
  status: 'scheduled' | 'in-progress' | 'completed';
  nextMaintenanceKm?: number;
}

export interface AdminStats {
  totalReservationsToday: number;
  totalColisInTransit: number;
  activeVehicles: number;
  totalVehicles: number;
  revenueToday: number;
  activatedDrivers: number;
}