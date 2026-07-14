import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Bus,
  Gauge,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Wrench,
  Shield,
  FileText
} from 'lucide-react';
import { Vehicule } from './types';

const Flotte: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Données de démonstration
  const vehicules: Vehicule[] = [
    {
      id: 'VEH-001',
      immatriculation: 'NIA-001-AA',
      marque: 'Mercedes-Benz',
      modele: 'Sprinter 519 CDI',
      annee: 2023,
      typeVehicule: 'NIJMA Confort',
      nombrePlaces: 48,
      kilometrage: 45200,
      derniereRevision: '2024-02-15',
      prochaineRevision: '2024-05-15',
      statut: 'Actif',
      affectationRoute: 'Niamey - Maradi',
      chauffeurId: 'CHAUF-001',
      dateAchat: '2023-03-15',
      assuranceExpiration: '2024-12-31',
      visiteExpiration: '2024-06-30'
    },
    {
      id: 'VEH-002',
      immatriculation: 'NIA-007-VIP',
      marque: 'Volvo',
      modele: '9700 DD',
      annee: 2022,
      typeVehicule: 'NIJMA Prestige (VIP)',
      nombrePlaces: 32,
      kilometrage: 78500,
      derniereRevision: '2024-02-10',
      prochaineRevision: '2024-05-10',
      statut: 'Actif',
      affectationRoute: 'Niamey - Agadez',
      chauffeurId: 'CHAUF-007',
      dateAchat: '2022-08-20',
      assuranceExpiration: '2024-08-20',
      visiteExpiration: '2024-04-20'
    },
    {
      id: 'VEH-003',
      immatriculation: 'NIA-015-BC',
      marque: 'Mercedes-Benz',
      modele: 'Sprinter 519 CDI',
      annee: 2021,
      typeVehicule: 'NIJMA Confort',
      nombrePlaces: 48,
      kilometrage: 125400,
      derniereRevision: '2024-01-20',
      prochaineRevision: '2024-04-20',
      statut: 'En maintenance',
      affectationRoute: 'Zinder - Niamey',
      chauffeurId: 'CHAUF-015',
      dateAchat: '2021-05-10',
      assuranceExpiration: '2024-05-10',
      visiteExpiration: '2024-03-10'
    },
    {
      id: 'VEH-004',
      immatriculation: 'NIA-023-CD',
      marque: 'Iveco',
      modele: 'Daily Minibus',
      annee: 2023,
      typeVehicule: 'NIJMA Confort',
      nombrePlaces: 28,
      kilometrage: 32100,
      derniereRevision: '2024-02-01',
      prochaineRevision: '2024-05-01',
      statut: 'Actif',
      affectationRoute: 'Niamey - Dosso',
      chauffeurId: 'CHAUF-023',
      dateAchat: '2023-07-15',
      assuranceExpiration: '2025-07-15',
      visiteExpiration: '2024-09-15'
    },
    {
      id: 'VEH-005',
      immatriculation: 'NIA-032-EF',
      marque: 'Mercedes-Benz',
      modele: 'Sprinter 519 CDI',
      annee: 2020,
      typeVehicule: 'NIJMA Confort',
      nombrePlaces: 48,
      kilometrage: 198700,
      derniereRevision: '2024-01-10',
      prochaineRevision: '2024-04-10',
      statut: 'Hors service',
      affectationRoute: null,
      chauffeurId: null,
      dateAchat: '2020-02-20',
      assuranceExpiration: '2024-02-20',
      visiteExpiration: '2024-02-20'
    }
  ];

  const filteredVehicules = vehicules.filter(v => {
    const matchesSearch = 
      v.immatriculation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.marque.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.modele.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || v.statut === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: vehicules.length,
    actifs: vehicules.filter(v => v.statut === 'Actif').length,
    maintenance: vehicules.filter(v => v.statut === 'En maintenance').length,
    horsService: vehicules.filter(v => v.statut === 'Hors service').length
  };

  const getStatusBadge = (statut: string) => {
    const styles = {
      'Actif': 'bg-green-100 text-green-700',
      'En maintenance': 'bg-yellow-100 text-yellow-700',
      'Hors service': 'bg-red-100 text-red-700'
    };
    return styles[statut as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  const getMaintenanceStatus = (prochaineRevision: string) => {
    const today = new Date();
    const revisionDate = new Date(prochaineRevision);
    const daysUntilRevision = Math.ceil((revisionDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (daysUntilRevision < 0) return { label: 'En retard', style: 'text-red-600' };
    if (daysUntilRevision < 30) return { label: `${daysUntilRevision}j restants`, style: 'text-orange-600' };
    return { label: `${daysUntilRevision}j restants`, style: 'text-green-600' };
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900">Gestion de la Flotte</h1>
          <p className="text-gray-500 mt-1">Parc automobile et maintenance</p>
        </div>
        <button className="bg-nijma-dark text-white px-6 py-3 rounded-xl font-bold hover:bg-nijma-orange transition-colors flex items-center gap-2 shadow-lg">
          <Plus size={20} />
          Ajouter un Véhicule
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Bus className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-500 font-medium">Total Véhicules</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-xl">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.actifs}</div>
              <div className="text-sm text-gray-500 font-medium">En Service</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-50 rounded-xl">
              <Wrench className="text-yellow-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.maintenance}</div>
              <div className="text-sm text-gray-500 font-medium">En Maintenance</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 rounded-xl">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.horsService}</div>
              <div className="text-sm text-gray-500 font-medium">Hors Service</div>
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
              placeholder="Rechercher par immatriculation, marque, modèle..."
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
              <option value="Actif">En service</option>
              <option value="En maintenance">En maintenance</option>
              <option value="Hors service">Hors service</option>
            </select>
            <button className="px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2 font-bold text-gray-700">
              <Filter size={20} />
              Filtres
            </button>
            <button className="px-6 py-3 bg-nijma-orange text-nijma-dark rounded-xl hover:bg-yellow-300 transition-colors flex items-center gap-2 font-bold">
              <Download size={20} />
              Rapport
            </button>
          </div>
        </div>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredVehicules.map((vehicule) => {
          const maintenanceStatus = getMaintenanceStatus(vehicule.prochaineRevision);
          
          return (
            <div key={vehicule.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <Bus size={32} className="text-nijma-dark" />
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-gray-900">{vehicule.immatriculation}</h3>
                    <p className="text-sm text-gray-500">{vehicule.marque} {vehicule.modele}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(vehicule.statut)}`}>
                  {vehicule.statut}
                </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Type</div>
                  <div className="text-sm font-bold text-gray-900">{vehicule.typeVehicule}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Capacité</div>
                  <div className="text-sm font-bold text-gray-900">{vehicule.nombrePlaces} places</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Année</div>
                  <div className="text-sm font-bold text-gray-900">{vehicule.annee}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                    <Gauge size={12} />
                    Kilométrage
                  </div>
                  <div className="text-sm font-bold text-gray-900">{vehicule.kilometrage.toLocaleString()} km</div>
                </div>
              </div>

              {/* Route Assignment */}
              {vehicule.affectationRoute && (
                <div className="mb-4 p-3 bg-blue-50 rounded-xl">
                  <div className="text-xs text-gray-600 mb-1">Affectation</div>
                  <div className="text-sm font-bold text-nijma-dark">{vehicule.affectationRoute}</div>
                </div>
              )}

              {/* Maintenance Info */}
              <div className="mb-4 p-3 bg-yellow-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Wrench size={14} />
                    Prochaine révision
                  </div>
                  <span className={`text-xs font-bold ${maintenanceStatus.style}`}>
                    {maintenanceStatus.label}
                  </span>
                </div>
                <div className="text-sm font-bold text-gray-900">
                  {new Date(vehicule.prochaineRevision).toLocaleDateString('fr-FR')}
                </div>
              </div>

              {/* Documents Status */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    <Shield size={12} />
                    Assurance
                  </div>
                  <div className="text-xs font-bold text-gray-900">
                    {new Date(vehicule.assuranceExpiration).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}
                  </div>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    <FileText size={12} />
                    Visite Technique
                  </div>
                  <div className="text-xs font-bold text-gray-900">
                    {new Date(vehicule.visiteExpiration).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                <button className="flex-1 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-bold text-gray-700">
                  <Eye size={16} />
                  Détails
                </button>
                <button className="flex-1 px-4 py-2 bg-nijma-orange hover:bg-yellow-300 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-bold text-nijma-dark">
                  <Edit size={16} />
                  Modifier
                </button>
                <button className="px-4 py-2 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Flotte;
