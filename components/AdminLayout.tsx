import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Calendar, 
  Bus, 
  Users, 
  MapPin, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  DollarSign,
  FileText,
  AlertCircle,
  Bell
} from 'lucide-react';
import { COMPANY_NAME } from '../constants';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Réservations", path: "/admin/reservations", icon: Calendar },
  { label: "Colis & Messagerie", path: "/admin/colis", icon: Package },
  { label: "Gestion Flotte", path: "/admin/flotte", icon: Bus },
  { label: "Chauffeurs", path: "/admin/chauffeurs", icon: Users },
  { label: "Trajets & Horaires", path: "/admin/trajets", icon: MapPin },
  { label: "Tarifs", path: "/admin/tarifs", icon: DollarSign },
  { label: "Statistiques", path: "/admin/statistiques", icon: TrendingUp },
  { label: "Rapports", path: "/admin/rapports", icon: FileText },
  { label: "Paramètres", path: "/admin/parametres", icon: Settings },
];

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: Implement real logout logic
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Desktop */}
      <aside className={`hidden lg:flex flex-col bg-nijma-dark text-white transition-all duration-300 ${isSidebarOpen ? 'w-72' : 'w-20'} fixed h-screen z-50`}>
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          {isSidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-nijma-orange rounded-lg flex items-center justify-center">
                <span className="text-nijma-dark font-bold text-xl">S</span>
              </div>
              <div>
                <h2 className="font-display font-bold text-lg">{COMPANY_NAME}</h2>
                <span className="text-xs text-blue-300">Admin Panel</span>
              </div>
            </div>
          ) : (
            <div className="h-10 w-10 bg-nijma-orange rounded-lg flex items-center justify-center mx-auto">
              <span className="text-nijma-dark font-bold text-xl">S</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-grow overflow-y-auto py-6 px-3">
          <div className="space-y-1">
            {ADMIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-nijma-orange text-nijma-dark font-bold'
                      : 'text-blue-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={20} className={isActive ? 'text-nijma-dark' : 'text-blue-300 group-hover:text-white'} />
                    {isSidebarOpen && <span className="text-sm">{item.label}</span>}
                    {!isSidebarOpen && (
                      <div className="absolute left-full ml-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity">
                        {item.label}
                      </div>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 hover:text-red-400 transition-all w-full"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm font-medium">Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileSidebarOpen(false)} />
      )}

      {/* Mobile Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen w-72 bg-nijma-dark text-white z-50 transform transition-transform duration-300 lg:hidden ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-nijma-orange rounded-lg flex items-center justify-center">
              <span className="text-nijma-dark font-bold text-xl">S</span>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg">{COMPANY_NAME}</h2>
              <span className="text-xs text-blue-300">Admin Panel</span>
            </div>
          </div>
          <button onClick={() => setIsMobileSidebarOpen(false)} className="text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="overflow-y-auto py-6 px-3 h-[calc(100vh-160px)]">
          <div className="space-y-1">
            {ADMIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                onClick={() => setIsMobileSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-nijma-orange text-nijma-dark font-bold'
                      : 'text-blue-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="text-sm">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 hover:text-red-400 transition-all w-full"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-grow transition-all duration-300 ${isSidebarOpen ? 'lg:ml-72' : 'lg:ml-20'}`}>
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-4 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileSidebarOpen(true)}
                className="lg:hidden text-gray-600 hover:text-gray-900"
              >
                <Menu size={24} />
              </button>
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="hidden lg:block text-gray-600 hover:text-gray-900"
              >
                <Menu size={24} />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Administration NIJMA</h1>
                <p className="text-sm text-gray-500">Gestion centralisée des opérations</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Alerts */}
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <AlertCircle size={20} />
              </button>

              {/* User Profile */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-gray-900">Admin Principal</p>
                  <p className="text-xs text-gray-500">administrateur@nijma.ne</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-nijma-dark to-nijma-orange flex items-center justify-center text-white font-bold">
                  A
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
