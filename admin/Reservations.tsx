import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Calendar,
  MapPin,
  User,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard
} from 'lucide-react';
import { Reservation } from './types';

const Reservations: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  // Données de démonstration
  const reservations: Reservation[] = [
    {
      id: 'RES-2024-001',
      passagerNom: 'Amadou',
      passagerPrenom: 'Ibrahim',
      passagerTel: '+227 90 12 34 56',
      passagerEmail: 'amadou.ibrahim@email.ne',
      depart: 'Niamey',
      destination: 'Maradi',
      dateVoyage: '2024-02-25',
      heureDepart: '08:00',
      typeBillet: 'VIP',
      prix: 15000,
      siegeNumero: 'A12',
      statut: 'Confirmé',
      dateReservation: '2024-02-20',
      modePaiement: 'Orange Money',
      paiementStatut: 'Payé'
    },
    {
      id: 'RES-2024-002',
      passagerNom: 'Fatima',
      passagerPrenom: 'Hassan',
      passagerTel: '+227 91 23 45 67',
      depart: 'Zinder',
      destination: 'Niamey',
      dateVoyage: '2024-02-25',
      heureDepart: '14:00',
      typeBillet: 'Standard',
      prix: 14000,
      siegeNumero: 'B08',
      statut: 'En attente',
      dateReservation: '2024-02-22',
      modePaiement: 'Espèces',
      paiementStatut: 'En attente'
    },
    {
      id: 'RES-2024-003',
      passagerNom: 'Moussa',
      passagerPrenom: 'Ali',
      passagerTel: '+227 92 34 56 78',
      passagerEmail: 'moussa.ali@email.ne',
      depart: 'Niamey',
      destination: 'Agadez',
      dateVoyage: '2024-02-26',
      heureDepart: '04:00',
      typeBillet: 'VIP',
      prix: 25000,
      siegeNumero: 'VIP-05',
      statut: 'Confirmé',
      dateReservation: '2024-02-18',
      modePaiement: 'Moov Money',
      paiementStatut: 'Payé'
    },
    {
      id: 'RES-2024-004',
      passagerNom: 'Aisha',
      passagerPrenom: 'Maman',
      passagerTel: '+227 93 45 67 89',
      depart: 'Dosso',
      destination: 'Niamey',
      dateVoyage: '2024-02-24',
      heureDepart: '10:00',
      typeBillet: 'Standard',
      prix: 4000,
      siegeNumero: 'C15',
      statut: 'Terminé',
      dateReservation: '2024-02-23',
      modePaiement: 'Espèces',
      paiementStatut: 'Payé'
    },
    {
      id: 'RES-2024-005',
      passagerNom: 'Ibrahim',
      passagerPrenom: 'Sani',
      passagerTel: '+227 94 56 78 90',
      depart: 'Tahoua',
      destination: 'Niamey',
      dateVoyage: '2024-02-25',
      heureDepart: '13:00',
      typeBillet: 'Standard',
      prix: 10000,
      statut: 'Annulé',
      dateReservation: '2024-02-21',
      modePaiement: 'Orange Money',
      paiementStatut: 'Remboursé'
    }
  ];

  const filteredReservations = reservations.filter(res => {
    const matchesSearch = 
      res.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${res.passagerNom} ${res.passagerPrenom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.passagerTel.includes(searchTerm);
    
    const matchesFilter = filterStatus === 'all' || res.statut === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: reservations.length,
    confirmees: reservations.filter(r => r.statut === 'Confirmé').length,
    enAttente: reservations.filter(r => r.statut === 'En attente').length,
    annulees: reservations.filter(r => r.statut === 'Annulé').length
  };

  const getStatusBadge = (statut: string) => {
    const styles = {
      'Confirmé': 'bg-green-100 text-green-700',
      'En attente': 'bg-yellow-100 text-yellow-700',
      'Annulé': 'bg-red-100 text-red-700',
      'Terminé': 'bg-gray-100 text-gray-700'
    };
    return styles[statut as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  const getPaymentBadge = (statut: string) => {
    const styles = {
      'Payé': 'bg-green-100 text-green-700',
      'En attente': 'bg-yellow-100 text-yellow-700',
      'Remboursé': 'bg-blue-100 text-blue-700'
    };
    return styles[statut as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900">Réservations</h1>
          <p className="text-gray-500 mt-1">Gestion des réservations de billets</p>
        </div>
        <button className="bg-nijma-dark text-white px-6 py-3 rounded-xl font-bold hover:bg-nijma-orange transition-colors flex items-center gap-2 shadow-lg">
          <Plus size={20} />
          Nouvelle Réservation
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Calendar className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-500 font-medium">Total</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-xl">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.confirmees}</div>
              <div className="text-sm text-gray-500 font-medium">Confirmées</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-50 rounded-xl">
              <Clock className="text-yellow-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.enAttente}</div>
              <div className="text-sm text-gray-500 font-medium">En Attente</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 rounded-xl">
              <XCircle className="text-red-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.annulees}</div>
              <div className="text-sm text-gray-500 font-medium">Annulées</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par ID, nom, téléphone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 font-medium"
            >
              <option value="all">Tous les statuts</option>
              <option value="Confirmé">Confirmé</option>
              <option value="En attente">En attente</option>
              <option value="Annulé">Annulé</option>
              <option value="Terminé">Terminé</option>
            </select>
            <button className="px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2 font-bold text-gray-700">
              <Filter size={20} />
              Filtres
            </button>
            <button className="px-6 py-3 bg-nijma-orange text-nijma-dark rounded-xl hover:bg-yellow-300 transition-colors flex items-center gap-2 font-bold">
              <Download size={20} />
              Exporter
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Passager</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Trajet</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Date/Heure</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Prix</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Paiement</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredReservations.map((reservation) => (
                <tr key={reservation.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-bold text-gray-900">{reservation.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-bold text-sm text-gray-900">
                        {reservation.passagerPrenom} {reservation.passagerNom}
                      </div>
                      <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <Phone size={12} />
                        {reservation.passagerTel}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-bold text-gray-900">{reservation.depart}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-bold text-gray-900">{reservation.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-bold text-gray-900">{new Date(reservation.dateVoyage).toLocaleDateString('fr-FR')}</div>
                      <div className="text-xs text-gray-500">{reservation.heureDepart}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      reservation.typeBillet === 'VIP' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {reservation.typeBillet}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-900">{reservation.prix.toLocaleString()} F</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(reservation.statut)}`}>
                      {reservation.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPaymentBadge(reservation.paiementStatut)}`}>
                      {reservation.paiementStatut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600"
                        title="Voir détails"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        className="p-2 hover:bg-yellow-50 rounded-lg transition-colors text-yellow-600"
                        title="Modifier"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                        title="Supprimer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Reservations;
