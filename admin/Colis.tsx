import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Package,
  MapPin,
  User,
  Phone,
  Weight,
  TrendingUp,
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle
} from 'lucide-react';
import { Colis } from './types';
import EnregistrementColis from './EnregistrementColis';

const ColisModule: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showEnregistrement, setShowEnregistrement] = useState(false);

  // Données de démonstration - initialisées dans l'état
  const [listeColis, setListeColis] = useState<Colis[]>([
    {
      id: 'COL-2024-001',
      expediteurNom: 'Amadou Ibrahim',
      expediteurTel: '+227 90 12 34 56',
      destinataireNom: 'Fatima Hassan',
      destinataireTel: '+227 91 23 45 67',
      villeDepart: 'Niamey',
      villeDestination: 'Maradi',
      poids: 15.5,
      description: 'Documents administratifs + livres',
      valeurDeclaree: 50000,
      typeColisage: 'Moyen colis',
      tarif: 5000,
      dateEnvoi: '2024-02-24',
      numeroSuivi: 'SNTV24001',
      statut: 'En transit',
      busId: 'NIA-001-AA'
    },
    {
      id: 'COL-2024-002',
      expediteurNom: 'Moussa Ali',
      expediteurTel: '+227 92 34 56 78',
      destinataireNom: 'Aisha Maman',
      destinataireTel: '+227 93 45 67 89',
      villeDepart: 'Zinder',
      villeDestination: 'Niamey',
      poids: 3.2,
      description: 'Vêtements',
      typeColisage: 'Petit colis',
      tarif: 2000,
      dateEnvoi: '2024-02-23',
      numeroSuivi: 'SNTV24002',
      statut: 'Arrivé',
      dateReception: '2024-02-24'
    },
    {
      id: 'COL-2024-003',
      expediteurNom: 'Ibrahim Sani',
      expediteurTel: '+227 94 56 78 90',
      destinataireNom: 'Halima Boubacar',
      destinataireTel: '+227 95 67 89 01',
      villeDepart: 'Niamey',
      villeDestination: 'Agadez',
      poids: 8.0,
      description: 'Pièces détachées auto',
      valeurDeclaree: 150000,
      typeColisage: 'Moyen colis',
      tarif: 6000,
      dateEnvoi: '2024-02-20',
      numeroSuivi: 'SNTV24003',
      statut: 'Livré',
      dateReception: '2024-02-22'
    },
    {
      id: 'COL-2024-004',
      expediteurNom: 'Rabiou Amadou',
      expediteurTel: '+227 96 78 90 12',
      destinataireNom: 'Mariama Issoufou',
      destinataireTel: '+227 97 89 01 23',
      villeDepart: 'Dosso',
      villeDestination: 'Niamey',
      poids: 0.5,
      description: 'Courrier confidentiel',
      typeColisage: 'Enveloppe',
      tarif: 1000,
      dateEnvoi: '2024-02-24',
      numeroSuivi: 'SNTV24004',
      statut: 'En attente'
    },
    {
      id: 'COL-2024-005',
      expediteurNom: 'Zeinabou Hassan',
      expediteurTel: '+227 98 90 12 34',
      destinataireNom: 'Abdou Maman',
      destinataireTel: '+227 99 01 23 45',
      villeDepart: 'Tahoua',
      villeDestination: 'Niamey',
      poids: 18.0,
      description: 'Produits artisanaux',
      valeurDeclaree: 80000,
      typeColisage: 'Grand colis',
      tarif: 7500,
      dateEnvoi: '2024-02-23',
      numeroSuivi: 'SNTV24005',
      statut: 'En transit',
      busId: 'NIA-015-BC',
      remarques: 'Fragile - Manipuler avec précaution'
    }
  ]);

  // Fonction pour sauvegarder un nouveau colis
  const handleSaveColis = (nouveauColis: Colis) => {
    setListeColis(prev => [nouveauColis, ...prev]);
    setShowEnregistrement(false);
  };

  const filteredColis = listeColis.filter(c => {
    const matchesSearch = 
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.numeroSuivi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.expediteurNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.destinataireNom.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || c.statut === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: listeColis.length,
    enAttente: listeColis.filter(c => c.statut === 'En attente').length,
    enTransit: listeColis.filter(c => c.statut === 'En transit').length,
    arrives: listeColis.filter(c => c.statut === 'Arrivé').length,
    livres: listeColis.filter(c => c.statut === 'Livré').length,
    problemes: listeColis.filter(c => c.statut === 'Problème').length
  };

  const getStatusBadge = (statut: string) => {
    const styles = {
      'En attente': 'bg-yellow-100 text-yellow-700',
      'En transit': 'bg-blue-100 text-blue-700',
      'Arrivé': 'bg-purple-100 text-purple-700',
      'Livré': 'bg-green-100 text-green-700',
      'Problème': 'bg-red-100 text-red-700'
    };
    return styles[statut as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case 'En transit':
        return <Truck size={16} />;
      case 'Arrivé':
        return <MapPin size={16} />;
      case 'Livré':
        return <CheckCircle2 size={16} />;
      case 'Problème':
        return <AlertCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900">Gestion des Colis</h1>
          <p className="text-gray-500 mt-1">Suivi et gestion des expéditions</p>
        </div>
        <button 
          onClick={() => navigate('/admin/nouveau-colis')}
          className="bg-nijma-dark text-white px-6 py-3 rounded-xl font-bold hover:bg-nijma-orange transition-colors flex items-center gap-2 shadow-lg"
        >
          <Plus size={20} />
          Nouveau Colis
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-50 rounded-xl">
              <Package className="text-gray-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-500 font-medium">Total</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-yellow-200 bg-yellow-50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-xl">
              <Clock className="text-yellow-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-yellow-700">{stats.enAttente}</div>
              <div className="text-sm text-yellow-600 font-bold">En attente</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-blue-200 bg-blue-50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Truck className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-blue-700">{stats.enTransit}</div>
              <div className="text-sm text-blue-600 font-bold">En transit</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-200 bg-purple-50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-xl">
              <MapPin className="text-purple-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-purple-700">{stats.arrives}</div>
              <div className="text-sm text-purple-600 font-bold">Arrives</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-xl">
              <CheckCircle2 className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.livres}</div>
              <div className="text-sm text-gray-500 font-medium">Livres</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 rounded-xl">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.problemes}</div>
              <div className="text-sm text-gray-500 font-medium">Problemes</div>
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
              placeholder="Rechercher par ID, numéro de suivi, expéditeur, destinataire..."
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
              <option value="En attente">En attente</option>
              <option value="En transit">En transit</option>
              <option value="Arrivé">Arrivé</option>
              <option value="Livré">Livré</option>
              <option value="Problème">Problème</option>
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
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">ID / Suivi</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Expéditeur</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Destinataire</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Trajet</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Détails</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Tarif</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredColis.map((coli) => (
                <tr key={coli.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-mono text-sm font-bold text-gray-900">{coli.id}</div>
                      <div className="text-xs text-gray-500 font-mono mt-1">{coli.numeroSuivi}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-bold text-sm text-gray-900">{coli.expediteurNom}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <Phone size={12} />
                        {coli.expediteurTel}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-bold text-sm text-gray-900">{coli.destinataireNom}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <Phone size={12} />
                        {coli.destinataireTel}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-bold text-gray-900">{coli.villeDepart}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-bold text-gray-900">{coli.villeDestination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="flex items-center gap-1 text-gray-700">
                        <Weight size={14} />
                        <span className="font-bold">{coli.poids} kg</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{coli.typeColisage}</div>
                      <div className="text-xs text-gray-400 mt-1 line-clamp-1">{coli.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-900">{coli.tarif.toLocaleString()} F</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit ${getStatusBadge(coli.statut)}`}>
                      {getStatusIcon(coli.statut)}
                      {coli.statut}
                    </span>
                    {coli.busId && (
                      <div className="text-xs text-gray-500 mt-1">Bus: {coli.busId}</div>
                    )}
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

      {/* Modal d'enregistrement */}
      {showEnregistrement && (
        <EnregistrementColis
          onClose={() => setShowEnregistrement(false)}
          onSave={handleSaveColis}
        />
      )}

    </div>
  );
};

export default ColisModule;
