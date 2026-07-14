import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Package,
  Calendar,
  Bus,
  Users,
  MapPin,
  TrendingUp,
  DollarSign,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Vue d'ensemble</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat Card 1 - Réservations */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Calendar className="text-nijma-dark" size={24} />
              </div>
              <span className="flex items-center text-green-600 text-sm font-bold">
                <ArrowUpRight size={16} />
                12%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Réservations Aujourd'hui</h3>
            <p className="text-3xl font-bold text-gray-900">247</p>
            <p className="text-xs text-gray-400 mt-2">+28 vs hier</p>
          </div>

          {/* Stat Card 2 - Colis */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-yellow-50 rounded-xl">
                <Package className="text-nijma-orange" size={24} />
              </div>
              <span className="flex items-center text-green-600 text-sm font-bold">
                <ArrowUpRight size={16} />
                8%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Colis en Transit</h3>
            <p className="text-3xl font-bold text-gray-900">523</p>
            <p className="text-xs text-gray-400 mt-2">89 à livrer aujourd'hui</p>
          </div>

          {/* Stat Card 3 - Flotte Active */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-green-50 rounded-xl">
                <Bus className="text-green-600" size={24} />
              </div>
              <span className="flex items-center text-gray-500 text-sm font-bold">
                98%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Bus en Service</h3>
            <p className="text-3xl font-bold text-gray-900">48/49</p>
            <p className="text-xs text-gray-400 mt-2">1 en maintenance</p>
          </div>

          {/* Stat Card 4 - Revenus */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-purple-50 rounded-xl">
                <DollarSign className="text-purple-600" size={24} />
              </div>
              <span className="flex items-center text-green-600 text-sm font-bold">
                <ArrowUpRight size={16} />
                15%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Revenus du Jour</h3>
            <p className="text-3xl font-bold text-gray-900">8.2M</p>
            <p className="text-xs text-gray-400 mt-2">FCFA</p>
          </div>
        </div>
      </div>

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions - 2/3 width */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Modules de Gestion</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Module Card - Réservations */}
            <NavLink
              to="/admin/reservations"
              className="group p-6 border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-nijma-dark group-hover:scale-110 transition-all duration-300">
                  <Calendar className="text-nijma-dark group-hover:text-white" size={28} />
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-nijma-orange transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Réservations</h4>
              <p className="text-sm text-gray-500 mb-3">Gérer les réservations en temps réel, confirmations et annulations</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-blue-600 font-bold">
                  <CheckCircle size={14} />
                  189 confirmées
                </span>
                <span className="flex items-center gap-1 text-yellow-600 font-bold">
                  <Clock size={14} />
                  58 en attente
                </span>
              </div>
            </NavLink>

            {/* Module Card - Colis */}
            <NavLink
              to="/admin/colis"
              className="group p-6 border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-yellow-50 rounded-xl group-hover:bg-nijma-orange group-hover:scale-110 transition-all duration-300">
                  <Package className="text-nijma-orange group-hover:text-nijma-dark" size={28} />
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-nijma-orange transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Colis & Messagerie</h4>
              <p className="text-sm text-gray-500 mb-3">Suivi des expéditions, réceptions et livraisons de colis</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600 font-bold">
                  <CheckCircle size={14} />
                  312 livrés
                </span>
                <span className="flex items-center gap-1 text-orange-600 font-bold">
                  <Clock size={14} />
                  523 en cours
                </span>
              </div>
            </NavLink>

            {/* Module Card - Flotte */}
            <NavLink
              to="/admin/flotte"
              className="group p-6 border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-50 rounded-xl group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                  <Bus className="text-green-600 group-hover:text-white" size={28} />
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-nijma-orange transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Gestion Flotte</h4>
              <p className="text-sm text-gray-500 mb-3">Véhicules, maintenance, kilométrage et assignations</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600 font-bold">
                  <CheckCircle size={14} />
                  48 actifs
                </span>
                <span className="flex items-center gap-1 text-red-600 font-bold">
                  <AlertTriangle size={14} />
                  1 maintenance
                </span>
              </div>
            </NavLink>

            {/* Module Card - Chauffeurs */}
            <NavLink
              to="/admin/chauffeurs"
              className="group p-6 border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-50 rounded-xl group-hover:bg-purple-600 group-hover:scale-110 transition-all duration-300">
                  <Users className="text-purple-600 group-hover:text-white" size={28} />
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-nijma-orange transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Chauffeurs</h4>
              <p className="text-sm text-gray-500 mb-3">Personnel, planning, formations et performances</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600 font-bold">
                  <CheckCircle size={14} />
                  52 actifs
                </span>
                <span className="flex items-center gap-1 text-gray-600 font-bold">
                  <Users size={14} />
                  7 repos
                </span>
              </div>
            </NavLink>

            {/* Module Card - Trajets */}
            <NavLink
              to="/admin/trajets"
              className="group p-6 border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-50 rounded-xl group-hover:bg-red-600 group-hover:scale-110 transition-all duration-300">
                  <MapPin className="text-red-600 group-hover:text-white" size={28} />
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-nijma-orange transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Trajets & Horaires</h4>
              <p className="text-sm text-gray-500 mb-3">Planning des départs, itinéraires et optimisation</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600 font-bold">
                  <CheckCircle size={14} />
                  34 départs
                </span>
                <span className="flex items-center gap-1 text-blue-600 font-bold">
                  <Clock size={14} />
                  98% ponctuel
                </span>
              </div>
            </NavLink>

            {/* Module Card - Statistiques */}
            <NavLink
              to="/admin/statistiques"
              className="group p-6 border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-indigo-50 rounded-xl group-hover:bg-indigo-600 group-hover:scale-110 transition-all duration-300">
                  <TrendingUp className="text-indigo-600 group-hover:text-white" size={28} />
                </div>
                <ArrowUpRight className="text-gray-400 group-hover:text-nijma-orange transition-colors" size={20} />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Statistiques</h4>
              <p className="text-sm text-gray-500 mb-3">Analytics, KPIs et tableaux de bord dynamiques</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600 font-bold">
                  <ArrowUpRight size={14} />
                  +15% revenus
                </span>
                <span className="flex items-center gap-1 text-green-600 font-bold">
                  <ArrowUpRight size={14} />
                  +12% clients
                </span>
              </div>
            </NavLink>
          </div>
        </div>

        {/* Recent Alerts - 1/3 width */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Alertes & Notifications</h3>
          <div className="space-y-4">
            {/* Alert Item */}
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-100 rounded-lg shrink-0">
                  <AlertTriangle className="text-red-600" size={16} />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-sm text-gray-900">Bus BUS-042 en panne</h4>
                  <p className="text-xs text-gray-600 mt-1">Problème mécanique détecté à Maradi</p>
                  <span className="text-xs text-gray-400 mt-2 block">Il y a 15 min</span>
                </div>
              </div>
            </div>

            {/* Alert Item */}
            <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg shrink-0">
                  <Clock className="text-yellow-600" size={16} />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-sm text-gray-900">Retard trajet NIA-ZIN-06h</h4>
                  <p className="text-xs text-gray-600 mt-1">30 minutes de retard prévu</p>
                  <span className="text-xs text-gray-400 mt-2 block">Il y a 1h</span>
                </div>
              </div>
            </div>

            {/* Alert Item */}
            <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg shrink-0">
                  <CheckCircle className="text-green-600" size={16} />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-sm text-gray-900">Maintenance BUS-015 terminée</h4>
                  <p className="text-xs text-gray-600 mt-1">Véhicule prêt pour service</p>
                  <span className="text-xs text-gray-400 mt-2 block">Il y a 2h</span>
                </div>
              </div>
            </div>

            {/* Alert Item */}
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg shrink-0">
                  <Package className="text-blue-600" size={16} />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-sm text-gray-900">89 colis à livrer</h4>
                  <p className="text-xs text-gray-600 mt-1">Batche de livraison Niamey</p>
                  <span className="text-xs text-gray-400 mt-2 block">Il y a 3h</span>
                </div>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 py-2 text-sm font-bold text-nijma-dark hover:text-nijma-orange transition-colors">
            Voir toutes les alertes →
          </button>
        </div>
      </div>

      {/* Additional Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <NavLink
          to="/admin/tarifs"
          className="p-4 bg-white border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-md transition-all flex items-center gap-3 group"
        >
          <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-nijma-orange transition-colors">
            <DollarSign className="text-gray-600 group-hover:text-nijma-dark" size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900">Gestion Tarifs</h4>
            <p className="text-xs text-gray-500">Prix et promotions</p>
          </div>
        </NavLink>

        <NavLink
          to="/admin/rapports"
          className="p-4 bg-white border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-md transition-all flex items-center gap-3 group"
        >
          <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-nijma-orange transition-colors">
            <FileText className="text-gray-600 group-hover:text-nijma-dark" size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900">Rapports</h4>
            <p className="text-xs text-gray-500">Exports et analyses</p>
          </div>
        </NavLink>

        <NavLink
          to="/admin/parametres"
          className="p-4 bg-white border border-gray-200 rounded-xl hover:border-nijma-orange hover:shadow-md transition-all flex items-center gap-3 group"
        >
          <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-nijma-orange transition-colors">
            <MapPin className="text-gray-600 group-hover:text-nijma-dark" size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900">Gares & Agences</h4>
            <p className="text-xs text-gray-500">Points de service</p>
          </div>
        </NavLink>

        <a
          href="/"
          target="_blank"
          className="p-4 bg-nijma-dark border border-nijma-dark rounded-xl hover:shadow-md transition-all flex items-center gap-3 group"
        >
          <div className="p-2 bg-white/10 rounded-lg group-hover:bg-nijma-orange transition-colors">
            <ArrowUpRight className="text-white group-hover:text-nijma-dark" size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">Site Public</h4>
            <p className="text-xs text-blue-200">Voir le site client</p>
          </div>
        </a>
      </div>
    </div>
  );
};

export default AdminDashboard;
