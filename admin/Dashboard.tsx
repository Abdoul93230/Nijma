import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Ticket, 
  Package, 
  Bus, 
  DollarSign,
  Users,
  AlertTriangle,
  Calendar,
  Clock
} from 'lucide-react';

const Dashboard: React.FC = () => {
  // Données simulées - à remplacer par des vraies données d'API
  const stats = [
    {
      title: 'Réservations Aujourd\'hui',
      value: '127',
      change: '+12%',
      trend: 'up',
      icon: Ticket,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Revenus du Jour',
      value: '2.450.000 F',
      change: '+8%',
      trend: 'up',
      icon: DollarSign,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      title: 'Colis en Transit',
      value: '43',
      change: '-3%',
      trend: 'down',
      icon: Package,
      color: 'orange',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      title: 'Bus Actifs',
      value: '38/50',
      change: '76%',
      trend: 'neutral',
      icon: Bus,
      color: 'purple',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    }
  ];

  const recentReservations = [
    { id: 'TK-2024-0127', passenger: 'Amadou Ibrahim', route: 'Niamey → Maradi', time: '08:00', status: 'confirmed', amount: '11.000 F' },
    { id: 'TK-2024-0126', passenger: 'Fatima Hassan', route: 'Zinder → Niamey', time: '14:00', status: 'pending', amount: '14.000 F' },
    { id: 'TK-2024-0125', passenger: 'Moussa Ali', route: 'Niamey → Agadez', time: '04:00', status: 'confirmed', amount: '18.000 F' },
    { id: 'TK-2024-0124', passenger: 'Aisha Maman', route: 'Dosso → Niamey', time: '10:00', status: 'confirmed', amount: '4.000 F' },
    { id: 'TK-2024-0123', passenger: 'Ibrahim Sani', route: 'Tahoua → Niamey', time: '13:00', status: 'cancelled', amount: '10.000 F' }
  ];

  const activeBuses = [
    { id: 'NIA-001-AA', route: 'Niamey → Maradi', driver: 'Hamidou Sani', status: 'en_route', eta: '3h 20min', passengers: '42/48' },
    { id: 'NIA-015-BC', route: 'Zinder → Niamey', driver: 'Issoufou Maman', status: 'en_route', eta: '5h 45min', passengers: '38/48' },
    { id: 'NIA-023-CD', route: 'Niamey → Dosso', driver: 'Ali Boubacar', status: 'departed', eta: '1h 10min', passengers: '28/48' },
    { id: 'NIA-007-VIP', route: 'Niamey → Agadez', driver: 'Moussa Abdou', status: 'loading', eta: 'En attente', passengers: '18/32' }
  ];

  const alerts = [
    { type: 'warning', message: 'Bus NIA-032 nécessite une maintenance dans 500km', time: 'Il y a 2h' },
    { type: 'info', message: '5 colis en attente de retrait à la gare de Maradi', time: 'Il y a 4h' },
    { type: 'warning', message: 'Faible niveau de carburant signalé - Bus NIA-018', time: 'Il y a 6h' }
  ];

  const monthlyRevenue = [
    { day: 'Lun', amount: 1800000 },
    { day: 'Mar', amount: 2100000 },
    { day: 'Mer', amount: 2400000 },
    { day: 'Jeu', amount: 2200000 },
    { day: 'Ven', amount: 3100000 },
    { day: 'Sam', amount: 2900000 },
    { day: 'Dim', amount: 2600000 }
  ];

  const maxRevenue = Math.max(...monthlyRevenue.map(d => d.amount));

  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-display font-black text-gray-900">Tableau de Bord</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble des opérations NIJMA</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon size={24} className={stat.iconColor} />
              </div>
              {stat.trend !== 'neutral' && (
                <div className={`flex items-center gap-1 text-sm font-bold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {stat.change}
                </div>
              )}
            </div>
            <div className="text-3xl font-black text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500 font-medium">{stat.title}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Revenus de la Semaine</h2>
              <p className="text-sm text-gray-500 mt-1">Performance journalière</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-gray-900">16.1M F</div>
              <div className="text-sm text-green-600 font-bold flex items-center justify-end gap-1">
                <TrendingUp size={14} /> +15.2%
              </div>
            </div>
          </div>
          
          {/* Simple Bar Chart */}
          <div className="flex items-end justify-between gap-4 h-64 mt-8">
            {monthlyRevenue.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-3">
                <div className="w-full bg-gray-100 rounded-t-lg relative group cursor-pointer hover:bg-gray-200 transition-colors" 
                     style={{ height: `${(day.amount / maxRevenue) * 100}%`, minHeight: '20px' }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-nijma-dark to-nijma-orange rounded-t-lg"></div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {(day.amount / 1000000).toFixed(1)}M F
                  </div>
                </div>
                <div className="text-xs font-bold text-gray-500">{day.day}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <AlertTriangle size={20} className="text-orange-500" />
            Alertes
          </h2>
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div key={index} className={`p-4 rounded-xl border ${alert.type === 'warning' ? 'bg-orange-50 border-orange-200' : 'bg-blue-50 border-blue-200'}`}>
                <p className="text-sm font-medium text-gray-800 mb-1">{alert.message}</p>
                <p className="text-xs text-gray-500">{alert.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Reservations */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Réservations Récentes</h2>
            <a href="/admin/reservations" className="text-sm font-bold text-nijma-dark hover:text-nijma-orange">
              Voir tout →
            </a>
          </div>
          <div className="space-y-3">
            {recentReservations.map((reservation, index) => (
              <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
                <div className="flex-1">
                  <div className="font-bold text-sm text-gray-900">{reservation.passenger}</div>
                  <div className="text-xs text-gray-500 mt-1">{reservation.id} • {reservation.route}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-gray-900">{reservation.amount}</div>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold mt-1 ${
                    reservation.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                    reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {reservation.status === 'confirmed' ? 'Confirmé' :
                     reservation.status === 'pending' ? 'En attente' : 'Annulé'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Buses */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Bus en Circulation</h2>
            <a href="/admin/fleet" className="text-sm font-bold text-nijma-dark hover:text-nijma-orange">
              Voir tout →
            </a>
          </div>
          <div className="space-y-3">
            {activeBuses.map((bus, index) => (
              <div key={index} className="p-4 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-sm text-gray-900">{bus.id}</div>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${
                    bus.status === 'en_route' ? 'bg-blue-100 text-blue-700' :
                    bus.status === 'loading' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {bus.status === 'en_route' ? 'En route' :
                     bus.status === 'loading' ? 'Embarquement' : 'Parti'}
                  </span>
                </div>
                <div className="text-xs text-gray-600 mb-1">{bus.route}</div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users size={12} /> {bus.passengers}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {bus.eta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
