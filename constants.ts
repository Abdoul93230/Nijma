import { Bus, Clock, MapPin, Package, Shield, Star, Users, Map } from 'lucide-react';
import { RouteInfo, Service, FleetType, StatItem, RegionData, FaqItem } from './types';

export const COMPANY_NAME = "Nijma Transport";
export const COMPANY_FULL = "L'Étoile du Transport au Niger";
export const TAGLINE = "Explorez le Niger en toute quiétude";

export const NAV_ITEMS = [
  { label: "Accueil", path: "/" },
  { label: "À Propos", path: "/about" },
  { label: "Nos Services", path: "/services" },
  { label: "Réseau & Tarifs", path: "/network" },
  { label: "Flotte & Sécurité", path: "/fleet" },
  { label: "Contact", path: "/contact" },
];

export const SERVICES: Service[] = [
  {
    title: "Transport Voyageurs",
    description: "Des liaisons quotidiennes reliant les grandes villes du Niger et les pays de la sous-région (Togo, Bénin, Burkina Faso) avec confort et sécurité.",
    icon: Bus
  },
  {
    title: "Envoi de Colis",
    description: "Un service de messagerie rapide et sécurisé pour vos envois nationaux et sous-régionaux. Suivi par téléphone disponible.",
    icon: Package
  },
  {
    title: "Service VIP",
    description: "Voyagez avec un confort supérieur : climatisation, sièges larges, service disponible 7j/7 et 24h/24.",
    icon: Star
  },
  {
    title: "Transport Sous-Régional",
    description: "Dessertes internationales vers le Togo, le Bénin et le Burkina Faso avec des bus modernes et climatisés.",
    icon: Users
  }
];

export const REGIONS_DATA: RegionData[] = [
  {
    id: 'niamey',
    name: 'Niamey',
    coords: { x: 15, y: 75 },
    gares: [
      { name: "Agence Lazaret", quartier: "Lazaret", contact: "+227 98 24 23 00", isMain: true },
      { name: "Agence Zabarkan", quartier: "Nouveau Marché", contact: "+227 96 70 92 29" },
      { name: "Gare Dan Gao", quartier: "Dan Gao", contact: "+227 76 96 66 36" }
    ],
    departures: [
      { dest: "Zinder", time: "03h00", freq: "Quotidien", priceStd: 14000, priceVip: 18500 },
      { dest: "Maradi", time: "03h00", freq: "Quotidien", priceStd: 11000, priceVip: 15000 },
      { dest: "Tahoua", time: "03h00", freq: "Quotidien", priceStd: 10000, priceVip: 14000 },
      { dest: "Diffa", time: "03h00", freq: "Quotidien", priceStd: 22000, priceVip: 30000 },
      { dest: "Agadez", time: "03h00", freq: "Quotidien", priceStd: 18000, priceVip: 25000 },
      { dest: "Gaya", time: "08h00", freq: "Quotidien", priceStd: 6000, priceVip: 8000 },
      { dest: "Sanam", time: "08h00", freq: "Quotidien", priceStd: 5000, priceVip: 7000 },
      { dest: "Abala", time: "08h00", freq: "Quotidien", priceStd: 5000, priceVip: 7000 },
      { dest: "Filingué", time: "08h00", freq: "Quotidien", priceStd: 4000, priceVip: 6000 }
    ]
  },
  {
    id: 'zinder',
    name: 'Zinder',
    coords: { x: 65, y: 75 },
    gares: [
      { name: "Gare Nijma Zinder", quartier: "Centre", contact: "+227 76 96 66 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "03h00", freq: "Quotidien", priceStd: 14000, priceVip: 18500 },
      { dest: "Maradi", time: "Passage régulier", freq: "Quotidien", priceStd: 4000, priceVip: 6000 },
      { dest: "Diffa", time: "07h00", freq: "Quotidien", priceStd: 8000, priceVip: 11000 }
    ]
  },
  {
    id: 'maradi',
    name: 'Maradi',
    coords: { x: 50, y: 78 },
    gares: [
      { name: "Gare Nijma Maradi", quartier: "Centre Ville", contact: "+227 76 96 66 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "03h00", freq: "Quotidien", priceStd: 11000, priceVip: 15000 },
      { dest: "Zinder", time: "Passage régulier", freq: "Quotidien", priceStd: 4000, priceVip: 6000 }
    ]
  },
  {
    id: 'tahoua',
    name: 'Tahoua',
    coords: { x: 35, y: 55 },
    gares: [
      { name: "Gare Nijma Tahoua", quartier: "Route de Niamey", contact: "+227 76 96 66 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "03h00", freq: "Quotidien", priceStd: 10000, priceVip: 14000 },
      { dest: "Agadez", time: "08h00", freq: "Quotidien", priceStd: 8000, priceVip: 11000 }
    ]
  },
  {
    id: 'agadez',
    name: 'Agadez',
    coords: { x: 45, y: 35 },
    gares: [
      { name: "Gare Nijma Agadez", quartier: "Route Tahoua", contact: "+227 76 96 66 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "03h00", freq: "Quotidien", priceStd: 18000, priceVip: 25000 },
      { dest: "Tahoua", time: "Passage régulier", freq: "Quotidien", priceStd: 8000, priceVip: 11000 }
    ]
  },
  {
    id: 'diffa',
    name: 'Diffa',
    coords: { x: 88, y: 70 },
    gares: [
      { name: "Gare Nijma Diffa", quartier: "Centre", contact: "+227 76 96 66 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "03h00", freq: "Quotidien", priceStd: 22000, priceVip: 30000 },
      { dest: "Zinder", time: "06h00", freq: "Quotidien", priceStd: 8000, priceVip: 11000 }
    ]
  },
  {
    id: 'gaya',
    name: 'Gaya',
    coords: { x: 28, y: 90 },
    gares: [
      { name: "Gare Nijma Gaya", quartier: "Centre", contact: "+227 76 96 66 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "08h00", freq: "Quotidien", priceStd: 6000, priceVip: 8000 }
    ]
  },
  {
    id: 'lome',
    name: 'Lomé (Togo)',
    coords: { x: 20, y: 95 },
    gares: [
      { name: "Agence Nijma Lomé", quartier: "Rue Sylvanus Olympio, Atikpodji", contact: "+228 90 24 39 36", isMain: true }
    ],
    departures: [
      { dest: "Niamey", time: "Sur réservation", freq: "Régulier", priceStd: 25000, priceVip: 35000 }
    ]
  }
];

export const FLEET_TYPES: FleetType[] = [
  {
    name: "Nijma Confort",
    description: "Le standard de fiabilité pour vos trajets à travers le Niger et la sous-région.",
    features: ["Climatisation", "Sièges inclinables", "Soutes spacieuses", "Système audio"],
    image: "/Assets/468044127_1208360920956669_3729031673268569336_n.jpg"
  },
  {
    name: "Nijma VIP",
    description: "Une expérience de voyage premium pour les longs trajets internationaux.",
    features: ["Sièges extra-larges", "Climatisation renforcée", "Soutes sécurisées", "Service 24h/24"],
    image: "/Assets/497916886_1356810746111685_7981348733722533819_n.jpg"
  }
];

export const STATS: StatItem[] = [
  { value: "20+", label: "Bus Modernes" },
  { value: "4", label: "Pays Desservis" },
  { value: "7j/7", label: "Service Continu" },
  { value: "24h/24", label: "Disponibilité" },
];

export const FAQS: FaqItem[] = [
  {
    question: "Comment réserver mon billet ?",
    answer: "Vous pouvez réserver votre billet en vous rendant dans l'une de nos agences (Lazaret, Zabarkan, Dan Gao à Niamey) ou par téléphone au +227 76 96 66 51. Il est recommandé de réserver à l'avance, surtout en période de fêtes."
  },
  {
    question: "Quels sont les horaires de départ ?",
    answer: "La plupart de nos départs longue distance (Zinder, Maradi, Tahoua, Diffa, Agadez) se font à 03h00 du matin. Les destinations plus proches (Gaya, Sanam, Abala, Filingué) partent à 08h00."
  },
  {
    question: "Quelle est la franchise bagage ?",
    answer: "Vous avez droit à 20kg en soute et 5kg en cabine gratuitement. Tout excédent sera facturé selon le barème en vigueur."
  },
  {
    question: "Quelles destinations internationales desservez-vous ?",
    answer: "Nijma Transport dessert le Togo (Lomé), le Bénin et le Burkina Faso avec des départs réguliers depuis Niamey."
  },
  {
    question: "Comment envoyer un colis ?",
    answer: "Rendez-vous dans l'une de nos agences avec votre colis. Appelez le +227 76 96 66 52 (service messagerie) pour les tarifs et conditions. Un suivi par téléphone est disponible."
  }
];
