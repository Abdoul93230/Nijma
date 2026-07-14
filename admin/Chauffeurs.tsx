import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Users,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Star,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  IdCard,
  Bus
} from 'lucide-react';
import { Chauffeur } from './types';

const Chauffeurs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Données de démonstration
  const chauffeurs: Chauffeur[] = [
    {
      id: 'CHAUF-001',
      nom: 'Amadou',
      prenom: 'Ibrahim',
      telephone: '+227 90 12 34 56',
      dateNaissance: '1985-03-15',
      numeroPermis: 'NE-2015-012345',
      typePermis: 'Permis D',
      dateEmbauchage: '2018-06-01',
      statut: 'Actif',
      vehiculeAttribue: 'NIA-001-AA',
      routeHabituelle: 'Niamey - Maradi',
      adresse: 'Quartier Harobanda, Niamey',
      emailContact: 'amadou.ibrahim@nijma.ne',
      nombreVoyages: 487,
      evaluation: 4.8
    },
    {
      id: 'CHAUF-002',
      nom: 'Hassan',
      prenom: 'Moussa',
      telephone: '+227 91 23 45 67',
      dateNaissance: '1982-08-22',
      numeroPermis: 'NE-2014-023456',
      typePermis: 'Permis D',
      dateEmbauchage: '2015-03-15',
      statut: 'Actif',
      vehiculeAttribue: 'NIA-007-VIP',
      routeHabituelle: 'Niamey - Agadez',
      adresse: 'Quartier Yantala, Niamey',
      emailContact: 'hassan.moussa@nijma.ne',
      nombreVoyages: 623,
      evaluation: 4.9
    },
    {
      id: 'CHAUF-003',
      nom: 'Ali',
      prenom: 'Boubacar',
      telephone: '+227 92 34 56 78',
      dateNaissance: '1990-11-05',
      numeroPermis: 'NE-2017-034567',
      typePermis: 'Permis D',
      dateEmbauchage: '2019-09-10',
      statut: 'Actif',
      vehiculeAttribue: 'NIA-015-BC',
      routeHabituelle: 'Zinder - Niamey',
      adresse: 'Quartier Plateau, Niamey',
      emailContact: 'ali.boubacar@nijma.ne',
      nombreVoyages: 312,
      evaluation: 4.6
    },
    {
      id: 'CHAUF-004',
      nom: 'Issoufou',
      prenom: 'Mamane',
      telephone: '+227 93 45 67 89',
      dateNaissance: '1988-01-30',
      numeroPermis: 'NE-2016-045678',
      typePermis: 'Permis D',
      dateEmbauchage: '2017-11-20',
      statut: 'En congé',
      vehiculeAttribue: null,
      routeHabituelle: 'Niamey - Dosso',
      adresse: 'Quartier Talladjé, Niamey',
      nombreVoyages: 445,
      evaluation: 4.7
    },
    {
      id: 'CHAUF-005',
      nom: 'Sani',
      prenom: 'Abdou',
      telephone: '+227 94 56 78 90',
      dateNaissance: '1983-07-12',
      numeroPermis: 'NE-2013-056789',
      typePermis: 'Permis D',
      dateEmbauchage: '2014-05-05',
      statut: 'Actif',
      vehiculeAttribue: 'NIA-023-CD',
      routeHabituelle: 'Niamey - Tahoua',
      adresse: 'Quartier Lazaret, Niamey',
      emailContact: 'sani.abdou@nijma.ne',
      nombreVoyages: 578,
      evaluation: 4.9
    },
    {
      id: 'CHAUF-006',
      nom: 'Maman',
      prenom: 'Rabiou',
      telephone: '+227 95 67 89 01',
      dateNaissance: '1995-04-18',
      numeroPermis: 'NE-2020-067890',
      typePermis: 'Permis D',
      dateEmbauchage: '2021-02-15',
      statut: 'Inactif',
      vehiculeAttribue: null,
      routeHabituelle: null,
      adresse: 'Quartier Dar Es Salam, Niamey',
      nombreVoyages: 89,
      evaluation: 4.2
    }
  ];

  const filteredChauffeurs = chauffeurs.filter(c => {
    const matchesSearch = 
      `${c.prenom} ${c.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.telephone.includes(searchTerm) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || c.statut === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: chauffeurs.length,
    actifs: chauffeurs.filter(c => c.statut === 'Actif').length,
    enConge: chauffeurs.filter(c => c.statut === 'En congé').length,
    inactifs: chauffeurs.filter(c => c.statut === 'Inactif').length
  };

  const getStatusBadge = (statut: string) => {
    const styles = {
      'Actif': 'bg-green-100 text-green-700',
      'En congé': 'bg-yellow-100 text-yellow-700',
      'Inactif': 'bg-red-100 text-red-700'
    };
    return styles[statut as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  const getEvaluationStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
        <span className="text-xs font-bold text-gray-600 ml-1">({rating.toFixed(1)})</span>
      </div>
    );
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const calculateExperience = (hireDate: string) => {
    const today = new Date();
    const hire = new Date(hireDate);
    const years = today.getFullYear() - hire.getFullYear();
    return years;
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900">Gestion des Chauffeurs</h1>
          <p className="text-gray-500 mt-1">Personnel de conduite et évaluation</p>
        </div>
        <button className="bg-nijma-dark text-white px-6 py-3 rounded-xl font-bold hover:bg-nijma-orange transition-colors flex items-center gap-2 shadow-lg">
          <Plus size={20} />
          Recruter un Chauffeur
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl">
              <Users className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-500 font-medium">Total Chauffeurs</div>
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
              <Calendar className="text-yellow-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.enConge}</div>
              <div className="text-sm text-gray-500 font-medium">En Congé</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 rounded-xl">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-black text-gray-900">{stats.inactifs}</div>
              <div className="text-sm text-gray-500 font-medium">Inactifs</div>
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
              placeholder="Rechercher par nom, ID, téléphone..."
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
              <option value="En congé">En congé</option>
              <option value="Inactif">Inactif</option>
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

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredChauffeurs.map((chauffeur) => (
          <div key={chauffeur.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-nijma-dark to-nijma-orange rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {chauffeur.prenom[0]}{chauffeur.nom[0]}
                </div>
                <div>
                  <h3 className="font-black text-lg text-gray-900">{chauffeur.prenom} {chauffeur.nom}</h3>
                  <p className="text-sm text-gray-500 font-mono">{chauffeur.id}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(chauffeur.statut)}`}>
                {chauffeur.statut}
              </span>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 gap-2 mb-4 p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone size={14} className="text-gray-400" />
                <span className="font-medium">{chauffeur.telephone}</span>
              </div>
              {chauffeur.emailContact && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={14} className="text-gray-400" />
                  <span className="font-medium">{chauffeur.emailContact}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={14} className="text-gray-400" />
                <span className="font-medium">{chauffeur.adresse}</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-3 bg-blue-50 rounded-xl">
                <div className="text-sm font-bold text-gray-900">{calculateAge(chauffeur.dateNaissance)} ans</div>
                <div className="text-xs text-gray-500 mt-1">Âge</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-xl">
                <div className="text-sm font-bold text-gray-900">{calculateExperience(chauffeur.dateEmbauchage)} ans</div>
                <div className="text-xs text-gray-500 mt-1">Expérience</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-xl">
                <div className="text-sm font-bold text-gray-900">{chauffeur.nombreVoyages}</div>
                <div className="text-xs text-gray-500 mt-1">Voyages</div>
              </div>
            </div>

            {/* License Info */}
            <div className="mb-4 p-3 bg-yellow-50 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                <IdCard size={14} />
                Permis de conduire
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-900">{chauffeur.numeroPermis}</span>
                <span className="text-xs font-bold text-yellow-700 bg-yellow-200 px-2 py-1 rounded">{chauffeur.typePermis}</span>
              </div>
            </div>

            {/* Assignment */}
            {chauffeur.vehiculeAttribue && (
              <div className="mb-4 p-3 bg-nijma-dark/5 rounded-xl border border-nijma-dark/10">
                <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                  <Bus size={14} className="text-nijma-dark" />
                  Véhicule attribué
                </div>
                <div className="font-bold text-sm text-nijma-dark">{chauffeur.vehiculeAttribue}</div>
                {chauffeur.routeHabituelle && (
                  <div className="text-xs text-gray-500 mt-1">{chauffeur.routeHabituelle}</div>
                )}
              </div>
            )}

            {/* Rating */}
            <div className="mb-4 flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
              <span className="text-sm font-bold text-gray-700">Évaluation globale</span>
              {getEvaluationStars(chauffeur.evaluation)}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <button className="flex-1 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-bold text-gray-700">
                <Eye size={16} />
                Profil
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
        ))}
      </div>

    </div>
  );
};

export default Chauffeurs;
