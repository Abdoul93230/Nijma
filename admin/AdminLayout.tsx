import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Ticket, 
  Package, 
  Bus, 
  Users, 
  DollarSign, 
  Settings, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  ChevronDown,
  Search,
  User
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const adminModules = [
    {
      id: 'dashboard',
      name: 'Tableau de Bord',
      icon: LayoutDashboard,
      path: '/admin',
      color: 'blue',
      description: 'Vue d\'ensemble'
    },
    {
      id: 'reservations',
      name: 'Réservations',
      icon: Ticket,
      path: '/admin/reservations',
      color: 'purple',
      description: 'Gestion des billets',
      badge: 12
    },
    {
      id: 'colis',
      name: 'Colis',
      icon: Package,
      path: '/admin/colis',
      color: 'orange',
      description: 'Gestion des colis',
      badge: 5
    },
    {
      id: 'fleet',
      name: 'Flotte',
      icon: Bus,
      path: '/admin/flotte',
      color: 'green',
      description: 'Gestion des bus'
    },
    {
      id: 'staff',
      name: 'Personnel',
      icon: Users,
      path: '/admin/chauffeurs',
      color: 'indigo',
      description: 'Gestion du personnel'
    },
    {
      id: 'finance',
      name: 'Finances',
      icon: DollarSign,
      path: '/admin/finance',
      color: 'emerald',
      description: 'Rapports financiers'
    },
    {
      id: 'settings',
      name: 'Paramètres',
      icon: Settings,
      path: '/admin/settings',
      color: 'gray',
      description: 'Configuration'
    }
  ];

  const handleLogout = () => {
    // Logique de déconnexion
    navigate('/admin/login');
  };

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      
      {/* Sidebar */}
      <aside className={`bg-nijma-dark text-white transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-72' : 'w-20'} relative z-30`}>
        
        {/* Header Sidebar */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-nijma-orange rounded-lg flex items-center justify-center text-nijma-dark font-bold text-xl shadow-lg">
                S
              </div>
              <div>
                <h2 className="font-display font-bold text-lg">NIJMA</h2>
                <p className="text-xs text-blue-200">Admin Panel</p>
              </div>
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {adminModules.map((module) => (
            <NavLink
              key={module.id}
              to={module.path}
              end={module.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-nijma-orange text-nijma-dark shadow-lg'
                    : 'text-blue-100 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <module.icon size={22} className={isActive ? '' : 'group-hover:scale-110 transition-transform'} />
                  {sidebarOpen && (
                    <>
                      <div className="flex-1">
                        <div className="font-bold text-sm">{module.name}</div>
                        {!isActive && <div className="text-xs opacity-60">{module.description}</div>}
                      </div>
                      {module.badge && (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${isActive ? 'bg-nijma-dark text-white' : 'bg-red-500 text-white'}`}>
                          {module.badge}
                        </span>
                      )}
                    </>
                  )}
                  {!sidebarOpen && module.badge && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">
                      {module.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-white/10">
          {sidebarOpen ? (
            <div className="bg-white/5 rounded-xl p-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-nijma-orange flex items-center justify-center text-nijma-dark font-bold">
                  AM
                </div>
                <div className="flex-1">
                  <div className="font-bold text-sm">Admin Master</div>
                  <div className="text-xs text-blue-200">Super Admin</div>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-red-500/20 text-red-200 hover:bg-red-500 hover:text-white py-2 rounded-lg transition-colors text-sm font-bold"
              >
                <LogOut size={16} />
                Déconnexion
              </button>
            </div>
          ) : (
            <button 
              onClick={handleLogout}
              className="w-full p-3 hover:bg-red-500/20 rounded-lg transition-colors flex items-center justify-center"
            >
              <LogOut size={20} />
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher (billet, colis, bus, personnel...)"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 focus:border-nijma-orange"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-3 hover:bg-gray-100 rounded-xl transition-colors">
              <Bell size={22} className="text-gray-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-nijma-dark flex items-center justify-center text-white font-bold">
                  AM
                </div>
                <div className="text-left hidden md:block">
                  <div className="font-bold text-sm text-gray-800">Admin Master</div>
                  <div className="text-xs text-gray-500">admin@nijma.ne</div>
                </div>
                <ChevronDown size={16} className="text-gray-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                  <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                    <User size={18} className="text-gray-600" />
                    <span className="text-sm font-medium">Mon Profil</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                    <Settings size={18} className="text-gray-600" />
                    <span className="text-sm font-medium">Paramètres</span>
                  </a>
                  <div className="border-t border-gray-100 my-2"></div>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-600 transition-colors"
                  >
                    <LogOut size={18} />
                    <span className="text-sm font-medium">Déconnexion</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
