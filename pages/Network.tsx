import React, { useState } from 'react';
import { MapPin, Clock, Calendar, ChevronRight, Phone, Navigation, Info, ArrowUpRight, Coins, Ticket, Star } from 'lucide-react';
import { REGIONS_DATA } from '../constants';

const Network: React.FC = () => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('niamey');

  const selectedRegion = REGIONS_DATA.find(r => r.id === selectedRegionId) || REGIONS_DATA[0];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-nijma-dark py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-nijma-orange/20 to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-nijma-orange text-xs font-bold uppercase tracking-widest mb-4">Tarifs & Horaires</span>
          <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-6">Réseau National & Sous-Régional</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base md:text-lg font-light">
             Sélectionnez votre ville de départ pour voir les <span className="font-bold text-nijma-orange">destinations</span> et les <span className="font-bold text-nijma-orange">tarifs</span>.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-16 lg:-mt-10 relative z-20">

        {/* Mobile Selector */}
        <div className="lg:hidden mb-8 bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
           <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ville de départ</label>
           <div className="relative">
             <select
               value={selectedRegionId}
               onChange={(e) => setSelectedRegionId(e.target.value)}
               className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-800 font-bold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
             >
               {REGIONS_DATA.map((region) => (
                 <option key={region.id} value={region.id}>{region.name}</option>
               ))}
             </select>
             <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-nijma-dark">
               <ChevronRight className="rotate-90" size={20} />
             </div>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Map Column */}
          <div className="hidden lg:block w-full lg:w-7/12">
             <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-orange-900/5 border border-white sticky top-28 overflow-hidden relative min-h-[600px] animate-fade-in-up">
                 <div className="absolute top-8 left-8 z-10">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 rounded-full bg-nijma-orange animate-pulse"></div>
                        <h2 className="font-bold text-sm text-gray-800 uppercase tracking-widest">Carte Interactive</h2>
                    </div>
                    <p className="text-xs text-gray-400">Cliquez sur une ville</p>
                 </div>

                 <div className="relative w-full h-full min-h-[550px] bg-slate-50 rounded-[2rem] border-2 border-dashed border-gray-200 overflow-hidden group">
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#1A1A1A 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>

                    {/* Connections */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40">
                        <defs>
                            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{stopColor:"#E8710A", stopOpacity:0.3}} />
                            <stop offset="100%" style={{stopColor:"#E8710A", stopOpacity:0.3}} />
                            </linearGradient>
                        </defs>
                        <line x1="15%" y1="75%" x2="28%" y2="90%" stroke="url(#grad1)" strokeWidth="3" strokeDasharray="8,8" />
                        <line x1="15%" y1="75%" x2="50%" y2="78%" stroke="url(#grad1)" strokeWidth="3" />
                        <line x1="50%" y1="78%" x2="65%" y2="75%" stroke="url(#grad1)" strokeWidth="3" />
                        <line x1="65%" y1="75%" x2="88%" y2="70%" stroke="url(#grad1)" strokeWidth="3" />
                        <line x1="15%" y1="75%" x2="35%" y2="55%" stroke="url(#grad1)" strokeWidth="3" />
                        <line x1="35%" y1="55%" x2="45%" y2="35%" stroke="url(#grad1)" strokeWidth="3" />
                        <line x1="28%" y1="90%" x2="20%" y2="95%" stroke="url(#grad1)" strokeWidth="3" strokeDasharray="8,8" />
                    </svg>

                    {/* Nodes */}
                    {REGIONS_DATA.map((region) => (
                        <button
                            key={region.id}
                            onClick={() => setSelectedRegionId(region.id)}
                            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 z-10 flex flex-col items-center outline-none focus:outline-none
                                ${selectedRegionId === region.id ? 'scale-125 z-30' : 'hover:scale-110 opacity-70 hover:opacity-100'}
                            `}
                            style={{ left: `${region.coords.x}%`, top: `${region.coords.y}%` }}
                        >
                            {selectedRegionId === region.id && (
                                <div className="absolute w-full h-full rounded-full bg-nijma-orange/30 animate-ping"></div>
                            )}

                            <div className={`
                                w-5 h-5 rounded-full border-[3px] shadow-lg transition-colors duration-300 relative z-10
                                ${selectedRegionId === region.id
                                    ? 'bg-nijma-orange border-nijma-dark'
                                    : 'bg-white border-gray-300'}
                            `}></div>

                            <span className={`
                                mt-3 text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap transition-all duration-300 border
                                ${selectedRegionId === region.id
                                    ? 'bg-nijma-dark text-white border-nijma-dark translate-y-1'
                                    : 'bg-white text-gray-500 border-gray-100'}
                            `}>
                                {region.name}
                            </span>
                        </button>
                    ))}
                 </div>
             </div>
          </div>

          {/* Details Column */}
          <div className="w-full lg:w-5/12">
             <div className="bg-white rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl shadow-orange-900/5 border border-white h-full flex flex-col overflow-hidden animate-fade-in-up lg:delay-100">
                 <div className="bg-gradient-to-br from-nijma-dark to-nijma-deep text-white p-8 lg:p-10 relative overflow-hidden shrink-0">
                     <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                     <div className="relative z-10">
                        <span className="text-nijma-orange font-bold text-xs uppercase tracking-widest mb-2 block">Détails Départ</span>
                        <h2 className="font-display font-black text-3xl lg:text-4xl mb-2">{selectedRegion.name}</h2>
                        <div className="h-1 w-20 bg-nijma-orange rounded-full"></div>
                     </div>
                 </div>

                 <div className="flex-grow overflow-y-auto max-h-[none] lg:max-h-[600px] custom-scrollbar scroll-smooth">

                     {/* Departures */}
                     <div className="p-6 lg:p-8 bg-gray-50/50 flex-grow min-h-[300px]">
                         <h3 className="flex items-center gap-3 font-bold text-gray-800 text-lg mb-6">
                             <div className="p-2 bg-orange-50 text-nijma-orange rounded-lg"><Navigation size={18} /></div>
                             Destinations & Tarifs
                         </h3>
                         {selectedRegion.departures.length > 0 ? (
                             <div className="space-y-4">
                                 {selectedRegion.departures.map((dep, idx) => (
                                     <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-nijma-orange/50 hover:shadow-md transition-all duration-300 group flex flex-col gap-4">

                                         <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-gray-50 pb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-nijma-orange group-hover:text-white transition-colors shrink-0">
                                                    <ChevronRight size={16} />
                                                </div>
                                                <span className="font-black text-xl text-gray-800">{dep.dest}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-500 pl-11 sm:pl-0">
                                                <div className="flex items-center gap-1.5 bg-orange-50 px-2 py-1 rounded text-nijma-orange font-bold">
                                                    <Clock size={12} /> {dep.time.split(',')[0]}
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Calendar size={12} /> {dep.freq}
                                                </div>
                                            </div>
                                         </div>

                                         <div className="grid grid-cols-2 gap-3 pl-0 sm:pl-11">
                                             <div className="bg-gray-50 rounded-xl p-3 flex flex-col justify-center border border-gray-100">
                                                 <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Standard</span>
                                                 <div className="flex items-center gap-1 text-nijma-dark font-black text-lg">
                                                    {dep.priceStd.toLocaleString()} <span className="text-[10px] font-normal text-gray-500">FCFA</span>
                                                 </div>
                                             </div>
                                             <div className="bg-nijma-dark rounded-xl p-3 flex flex-col justify-center border border-nijma-deep relative overflow-hidden">
                                                 <div className="absolute right-0 top-0 p-1">
                                                     <Star size={10} className="text-nijma-orange fill-nijma-orange" />
                                                 </div>
                                                 <span className="text-[10px] uppercase font-bold text-nijma-orange mb-1">VIP Class</span>
                                                 <div className="flex items-center gap-1 text-white font-black text-lg">
                                                    {dep.priceVip.toLocaleString()} <span className="text-[10px] font-normal text-white/50">FCFA</span>
                                                 </div>
                                             </div>
                                         </div>
                                     </div>
                                 ))}
                             </div>
                         ) : (
                             <div className="flex flex-col items-center justify-center py-12 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl">
                                 <Info className="mb-3 opacity-50" size={32} />
                                 <p className="text-sm font-medium">Aucun départ affiché pour le moment.</p>
                             </div>
                         )}
                     </div>

                     {/* Gares */}
                     <div className="p-6 lg:p-8 border-t border-gray-100">
                         <h3 className="flex items-center gap-3 font-bold text-gray-800 text-lg mb-6">
                             <div className="p-2 bg-orange-50 text-nijma-orange rounded-lg"><MapPin size={18} /></div>
                             Nos Agences à {selectedRegion.name}
                         </h3>
                         <div className="space-y-4">
                             {selectedRegion.gares.map((gare, idx) => (
                                 <div key={idx} className={`p-4 rounded-xl border transition-all duration-300 ${gare.isMain ? 'bg-orange-50/30 border-orange-100' : 'bg-white border-gray-100'}`}>
                                     <div className="flex justify-between items-start">
                                         <div>
                                             <h4 className="font-bold text-gray-800 text-sm">{gare.name}</h4>
                                             <p className="text-xs text-gray-500 mt-0.5">{gare.quartier}</p>
                                         </div>
                                         {gare.isMain && <span className="bg-nijma-dark text-white text-[10px] font-bold px-2 py-0.5 rounded-md">Principal</span>}
                                     </div>
                                     <div className="mt-2 flex items-center gap-2 text-xs font-bold text-nijma-orange">
                                         <Phone size={12} />
                                         {gare.contact}
                                     </div>
                                 </div>
                             ))}
                         </div>
                     </div>
                 </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Network;
