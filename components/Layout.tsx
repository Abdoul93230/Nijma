import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Mail, Facebook, Instagram } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS, COMPANY_NAME, COMPANY_FULL } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-white">
      {/* Top Bar */}
      <div className="bg-nijma-dark text-white/80 py-2.5 text-xs font-medium tracking-wide hidden lg:block z-50 relative border-b border-white/5">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex space-x-8">
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><Phone size={14} className="text-nijma-orange" /> +227 76 96 66 36</span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><Mail size={14} className="text-nijma-orange" /> +227 76 96 66 51 (Réservation)</span>
          </div>
          <div className="flex space-x-6">
            <span className="uppercase tracking-widest text-[10px] text-nijma-orange font-bold">Service 7j/7 — 24h/24</span>
          </div>
          <div className="flex space-x-5">
            <a href="https://web.facebook.com/profile.php?id=100053483172926" target="_blank" className="hover:text-nijma-orange hover:scale-110 transition-all"><Facebook size={16} /></a>
            <a href="#" className="hover:text-nijma-orange hover:scale-110 transition-all"><Instagram size={16} /></a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 border-b ${
          isScrolled ? 'glass-nav shadow-lg py-2 border-gray-100/50' : 'bg-white py-5 border-transparent'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 group">
             <div className="relative transform group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/Assets/logo.png"
                  alt="Nijma Transport Logo"
                  className="h-12 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden h-12 w-12 bg-gradient-to-br from-nijma-orange to-nijma-gold rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-display font-black text-lg">N</span>
                </div>
             </div>
             <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tighter text-nijma-dark leading-none group-hover:text-nijma-orange transition-colors">
                    {COMPANY_NAME}
                </span>
                <span className="text-[10px] font-bold tracking-[0.15em] text-gray-400 uppercase mt-0.5">L'étoile du transport</span>
             </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-gray-50/50 px-2 py-1.5 rounded-full border border-gray-100">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative px-5 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-300 rounded-full z-10 overflow-hidden group ${
                    isActive
                      ? 'text-white shadow-md'
                      : 'text-gray-500 hover:text-nijma-dark'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <span className="absolute inset-0 bg-nijma-dark rounded-full -z-0 animate-fade-in"></span>
                    )}
                    {!isActive && (
                       <span className="absolute inset-0 bg-gray-200/50 rounded-full -z-0 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <NavLink to="/contact" className="hidden md:flex items-center gap-2 bg-nijma-orange text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-nijma-dark hover:shadow-lg hover:shadow-orange-900/20 transition-all duration-300 transform hover:-translate-y-0.5">
              <span>Réserver</span>
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            </NavLink>

            <button
              className="lg:hidden text-nijma-dark p-2 hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-2xl transition-all duration-300 origin-top overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block text-lg font-bold py-3 px-4 rounded-xl transition-colors ${
                    isActive ? 'bg-nijma-dark text-white' : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
             <NavLink to="/contact" className="block text-center bg-nijma-orange text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-orange-500/20">
              Nous Contacter
            </NavLink>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-nijma-dark text-white pt-20 pb-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-nijma-orange via-nijma-gold to-nijma-orange"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-nijma-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 mb-16">

            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <img src="/Assets/logo.png" alt="Nijma Transport Logo" className="h-10 w-auto object-contain" onError={(e) => { e.currentTarget.style.display='none'; }} />
                 <div>
                   <span className="font-display font-bold text-xl tracking-tight block">{COMPANY_NAME}</span>
                   <span className="text-orange-300/70 text-[10px] tracking-widest uppercase">{COMPANY_FULL}</span>
                 </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Votre partenaire de confiance pour voyager partout au Niger et dans la sous-région. Transport de personnes et de biens dans le confort et la sécurité.
              </p>
              <div className="flex gap-4 pt-2">
                 <a href="https://web.facebook.com/profile.php?id=100053483172926" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-nijma-orange hover:text-white transition-all duration-300 hover:-translate-y-1">
                   <Facebook size={18} />
                 </a>
                 <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-nijma-orange hover:text-white transition-all duration-300 hover:-translate-y-1">
                   <Instagram size={18} />
                 </a>
              </div>
            </div>

            {/* Links Column */}
            <div>
              <h3 className="font-display font-bold text-lg mb-8 text-white">Exploration</h3>
              <ul className="space-y-4 text-gray-400 text-sm font-medium">
                {['Notre Histoire', 'Nos Destinations', 'Flotte Nijma', 'Expédier un Colis'].map((item, i) => (
                  <li key={i}><a href="#" className="hover:text-nijma-orange hover:translate-x-1 inline-block transition-all duration-300 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-nijma-orange/50 rounded-full"></span> {item}</a></li>
                ))}
              </ul>
            </div>

            {/* Destinations Column */}
            <div>
               <h3 className="font-display font-bold text-lg mb-8 text-white">Destinations</h3>
               <ul className="space-y-4 text-gray-400 text-sm font-medium">
                 {['Niamey — Zinder', 'Niamey — Maradi', 'Niamey — Agadez', 'Niamey — Lomé (Togo)'].map((item, i) => (
                  <li key={i}><a href="#" className="hover:text-nijma-orange hover:translate-x-1 inline-block transition-all duration-300">{item}</a></li>
                 ))}
               </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="font-display font-bold text-lg mb-8 text-white">Contact Direct</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-nijma-orange group-hover:bg-nijma-orange group-hover:text-white transition-colors shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-white font-bold text-sm mb-1">Direction Générale</span>
                    <span className="text-gray-400 text-sm">Carrefour Mali Bero, Niamey, Niger</span>
                  </div>
                </li>
                <li className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-nijma-orange group-hover:bg-nijma-orange group-hover:text-white transition-colors shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-white font-bold text-sm mb-1">Renseignement & Réservation</span>
                    <span className="text-gray-400 text-sm">+227 76 96 66 36 / +227 76 96 66 51</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} {COMPANY_NAME} — {COMPANY_FULL}. Tous droits réservés.</p>
            <p className="font-medium tracking-wide text-nijma-orange">L'ÉTOILE DU TRANSPORT AU NIGER</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
