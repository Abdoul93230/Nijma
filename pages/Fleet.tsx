import React from 'react';
import { CheckCircle, Shield, PenTool as Tool, Award, Wifi, Zap, Coffee } from 'lucide-react';
import { FLEET_TYPES } from '../constants';

const Fleet: React.FC = () => {
  return (
    <div className="pt-8 pb-0 bg-white">
       {/* Hero for Fleet */}
       <div className="container mx-auto px-4 mb-24 pt-12">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
             <span className="text-nijma-orange font-bold uppercase tracking-widest text-xs mb-4 block">Notre Matériel</span>
             <h1 className="font-display font-black text-4xl md:text-6xl text-nijma-dark mb-8">
                La Flotte <br/>Nijma Transport
             </h1>
             <p className="text-gray-500 text-lg leading-relaxed">
                Voyagez à bord des bus modernes de Nijma Transport — reconnaissables à leurs couleurs orange et blanc —
                pour un confort et une sécurité optimaux sur toutes nos lignes.
             </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
             {FLEET_TYPES.map((bus, idx) => (
                <div key={idx} className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 overflow-hidden group border border-gray-100 hover:border-nijma-orange/30 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up" style={{animationDelay: `${idx * 200}ms`}}>
                   <div className="h-80 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                      <img src={bus.image} alt={bus.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 relative z-10" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-20 opacity-80"></div>
                      <div className="absolute bottom-8 left-8 z-30">
                         <div className="bg-nijma-orange text-white font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3 inline-block">Premium Class</div>
                         <h3 className="text-white font-display font-bold text-3xl">{bus.name}</h3>
                      </div>
                   </div>
                   <div className="p-10">
                      <p className="text-gray-600 mb-8 text-lg font-light leading-relaxed border-b border-gray-100 pb-8">"{bus.description}"</p>

                      <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                         {bus.features.map((feature, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                               <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center text-nijma-orange shrink-0">
                                 <CheckCircle size={14} />
                               </div>
                               {feature}
                            </div>
                         ))}
                      </div>

                      <div className="flex gap-4 mt-8 pt-6 border-t border-gray-100 justify-end opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                          <Wifi size={20} className="text-gray-400" />
                          <Zap size={20} className="text-gray-400" />
                          <Coffee size={20} className="text-gray-400" />
                      </div>
                   </div>
                </div>
             ))}
          </div>
       </div>

       {/* Safety Section */}
       <div className="bg-nijma-dark text-white py-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-nijma-deep opacity-50 skew-x-12 transform translate-x-20"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-nijma-orange/10 rounded-full blur-3xl"></div>

          <div className="container mx-auto px-4 relative z-10">
             <div className="flex flex-col md:flex-row gap-20 items-center">
                <div className="w-full md:w-1/2">
                   <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1 mb-6">
                      <Shield size={14} className="text-nijma-orange" />
                      <span className="text-xs font-bold uppercase tracking-widest">Engagement Qualité</span>
                   </div>
                   <h3 className="font-display font-black text-5xl mb-8 leading-tight">
                     Votre sécurité,<br/> notre <span className="text-nijma-orange">priorité absolue</span>
                   </h3>
                   <div className="space-y-10">
                      <div className="flex gap-6 group">
                         <div className="bg-white/5 p-4 rounded-2xl h-fit border border-white/10 group-hover:bg-nijma-orange group-hover:text-white transition-colors duration-300">
                            <Tool size={24} />
                         </div>
                         <div>
                            <h4 className="font-bold text-xl mb-2">Entretien Rigoureux</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                               Nos bus sont contrôlés avant chaque départ. Freinage, pneumatiques, éclairage : la sécurité de nos passagers n'est jamais négociable.
                            </p>
                         </div>
                      </div>
                      <div className="flex gap-6 group">
                         <div className="bg-white/5 p-4 rounded-2xl h-fit border border-white/10 group-hover:bg-nijma-orange group-hover:text-white transition-colors duration-300">
                            <Award size={24} />
                         </div>
                         <div>
                            <h4 className="font-bold text-xl mb-2">Chauffeurs Expérimentés</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                               Nos chauffeurs connaissent les routes du Niger et de la sous-région sur le bout des doigts. Leur priorité : vous amener à destination sain et sauf.
                            </p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="w-full md:w-1/2 relative">
                   <div className="relative rounded-[3rem] overflow-hidden border-8 border-white/5 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                      <img src="/Assets/480140945_1273248814467879_2773723450093889024_n.jpg" alt="Bus Nijma Transport" className="w-full h-full object-cover scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-nijma-dark/80 to-transparent"></div>
                      <div className="absolute bottom-10 left-10 right-10">
                         <div className="text-4xl font-black text-white mb-2">0%</div>
                         <div className="text-sm uppercase tracking-widest text-orange-200">De compromis sur la sécurité</div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Fleet;
