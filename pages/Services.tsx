import React from 'react';
import { SERVICES } from '../constants';
import { Check, ArrowRight, Package } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="pt-20 pb-32 bg-white">
       <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-24 animate-fade-in-up">
             <span className="text-nijma-orange font-bold uppercase tracking-widest text-xs mb-4 block">Notre Offre</span>
             <h1 className="font-display font-black text-5xl md:text-6xl text-nijma-dark mb-6">Nos Services</h1>
             <p className="text-gray-500 text-xl font-light">
                Plus qu'un simple transport — Nijma Transport vous offre une solution complète pour voyager partout au Niger et dans la sous-région.
             </p>
          </div>

          <div className="space-y-32">
             {SERVICES.map((service, idx) => {
                const serviceImages = [
                  '/Assets/480140945_1273248814467879_2773723450093889024_n.jpg',
                  '/Assets/472191224_1240133391112755_6105734263172344695_n.jpg',
                  '/Assets/497916886_1356810746111685_7981348733722533819_n.jpg',
                  '/Assets/475840956_1261537175639043_4425301769995908629_n.jpg'
                ];
                return (
                <div key={idx} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                   <div className="w-full lg:w-1/2 relative group">
                      <div className={`absolute inset-0 bg-nijma-orange rounded-[3rem] transform ${idx % 2 === 0 ? 'rotate-3 translate-x-4 translate-y-4' : '-rotate-3 -translate-x-4 translate-y-4'} group-hover:rotate-0 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500`}></div>
                      <img src={serviceImages[idx] || serviceImages[0]} alt={service.title} className="rounded-[3rem] shadow-xl w-full h-[400px] object-cover relative z-10 grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
                   </div>
                   <div className="w-full lg:w-1/2 space-y-8">
                      <div className="w-16 h-16 bg-orange-50 text-nijma-orange rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/10">
                         <service.icon size={32} />
                      </div>
                      <h2 className="font-display font-black text-4xl text-gray-900">{service.title}</h2>
                      <p className="text-gray-600 text-lg leading-relaxed">
                         {service.description} Nous mettons un point d'honneur à offrir une qualité de service irréprochable, avec une attention particulière aux détails qui font la différence.
                      </p>
                      <ul className="space-y-3">
                         {['Service disponible 7j/7 et 24h/24', 'Tarifs compétitifs', 'Support client dédié'].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                               <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-nijma-orange"><Check size={12} /></div>
                               {item}
                            </li>
                         ))}
                      </ul>
                   </div>
                </div>
             )})}
          </div>
       </div>

       {/* Express Colis Detail */}
       <div className="container mx-auto px-4 mt-32">
          <div className="bg-nijma-dark rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="w-full md:w-1/2 relative z-10">
                 <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
                    <Package size={14} className="text-nijma-orange" />
                    <span className="text-xs font-bold uppercase tracking-widest">Messagerie Express</span>
                 </div>
                 <h2 className="font-display font-black text-4xl mb-6">Envoyez vos colis en toute sécurité</h2>
                 <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                    De la simple enveloppe au colis volumineux, Nijma Transport assure l'acheminement de vos biens vers toutes nos dessertes au Niger et dans la sous-région.
                 </p>
                 <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                    <h3 className="font-bold text-xl mb-3 text-nijma-orange">Service Messagerie</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                       Contactez notre service messagerie au <strong className="text-white">+227 76 96 66 52</strong> pour les tarifs et conditions.
                       Un suivi par téléphone est disponible pour tous vos envois.
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/10">
                       <p className="text-sm text-gray-400">
                          <strong className="text-white">Types acceptés :</strong> Enveloppes, Petits colis (-5kg),
                          Colis moyens (-20kg), Grands colis (sur devis)
                       </p>
                    </div>
                 </div>
              </div>
              <div className="w-full md:w-1/2 relative z-10">
                  <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
                     <h3 className="font-bold text-xl mb-4 flex items-center gap-2"><Check className="text-nijma-orange" /> Garanties Nijma Transport</h3>
                     <ul className="space-y-3 text-sm text-gray-300">
                        <li>• Suivi du colis par téléphone</li>
                        <li>• Stockage sécurisé en agence</li>
                        <li>• Assurance perte incluse (valeur déclarée)</li>
                        <li>• Dessertes Niger, Togo, Bénin, Burkina Faso</li>
                     </ul>
                     <div className="mt-8">
                        <NavLink to="/contact" className="w-full block text-center bg-nijma-orange text-white font-bold py-3 rounded-xl hover:bg-white hover:text-nijma-dark transition-colors">
                           Contacter le service Messagerie
                        </NavLink>
                     </div>
                  </div>
              </div>
          </div>
       </div>

       {/* Baggage Info */}
       <div className="mt-32 border-t border-gray-100 bg-gray-50/50 py-20">
          <div className="container mx-auto px-4">
             <div className="bg-white rounded-[3rem] p-12 shadow-xl border border-gray-100 max-w-5xl mx-auto">
                <div className="text-center mb-12">
                   <h2 className="font-display font-bold text-3xl text-nijma-dark">Politique Bagages</h2>
                   <p className="text-gray-500 mt-2">Voyagez l'esprit léger</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                   <div className="text-center px-4 pt-4 md:pt-0">
                      <span className="text-4xl font-black text-nijma-orange block mb-2">5kg</span>
                      <h3 className="font-bold text-gray-900 mb-1">Bagage Cabine</h3>
                      <p className="text-gray-400 text-sm">Gratuit. Sac à main ou sac à dos.</p>
                   </div>
                   <div className="text-center px-4 pt-4 md:pt-0">
                      <span className="text-4xl font-black text-nijma-orange block mb-2">20kg</span>
                      <h3 className="font-bold text-gray-900 mb-1">En Soute</h3>
                      <p className="text-gray-400 text-sm">Gratuit. Valise standard.</p>
                   </div>
                   <div className="text-center px-4 pt-4 md:pt-0">
                      <span className="text-4xl font-black text-gray-300 block mb-2">+</span>
                      <h3 className="font-bold text-gray-900 mb-1">Excédent</h3>
                      <p className="text-gray-400 text-sm">Tarif au kg selon la destination.</p>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Services;
