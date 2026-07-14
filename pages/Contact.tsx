import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants';

const Contact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-20 pb-20 bg-slate-50 min-h-screen">
       <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
             <h1 className="font-display font-black text-5xl text-nijma-dark mb-4">Contactez-nous</h1>
             <p className="text-gray-500 text-lg">Nijma Transport est à votre écoute 7j/7 et 24h/24 pour faciliter votre voyage.</p>
          </div>

          {/* FAQ Section */}
          <div className="max-w-4xl mx-auto mb-20 animate-fade-in-up delay-100">
             <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-10 h-10 rounded-full bg-orange-100 text-nijma-orange flex items-center justify-center">
                      <HelpCircle size={20} />
                   </div>
                   <h2 className="font-display font-bold text-2xl text-gray-900">Questions Fréquentes</h2>
                </div>

                <div className="space-y-4">
                   {FAQS.map((faq, index) => (
                      <div key={index} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                         <button
                            className="w-full flex justify-between items-center text-left py-2 focus:outline-none group"
                            onClick={() => toggleFaq(index)}
                         >
                            <span className={`font-bold text-lg transition-colors ${openFaq === index ? 'text-nijma-dark' : 'text-gray-700 group-hover:text-nijma-dark'}`}>
                               {faq.question}
                            </span>
                            {openFaq === index ? <ChevronUp size={20} className="text-nijma-orange" /> : <ChevronDown size={20} className="text-gray-400" />}
                         </button>
                         <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                            <p className="text-gray-500 leading-relaxed text-sm pr-8">
                               {faq.answer}
                            </p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
             {/* Contact Info Card */}
             <div className="w-full lg:w-1/3 space-y-6 animate-fade-in-up delay-200">
                <div className="bg-nijma-dark text-white p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                   <h3 className="font-display font-bold text-2xl mb-8">Nos Coordonnées</h3>
                   <div className="space-y-8">
                      <div className="flex items-start gap-4">
                         <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                            <MapPin className="text-nijma-orange" size={20} />
                         </div>
                         <div>
                            <span className="block font-bold text-white/90 text-sm uppercase tracking-wider mb-1">Direction Générale</span>
                            <span className="text-gray-400 text-sm font-light">Carrefour Mali Bero, Niamey, Niger</span>
                         </div>
                      </div>
                      <div className="flex items-start gap-4">
                         <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                            <Phone className="text-nijma-orange" size={20} />
                         </div>
                         <div>
                            <span className="block font-bold text-white/90 text-sm uppercase tracking-wider mb-1">Renseignement</span>
                            <span className="text-gray-400 text-sm font-light">+227 76 96 66 36</span>
                         </div>
                      </div>
                      <div className="flex items-start gap-4">
                         <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                            <Phone className="text-nijma-orange" size={20} />
                         </div>
                         <div>
                            <span className="block font-bold text-white/90 text-sm uppercase tracking-wider mb-1">Réservation</span>
                            <span className="text-gray-400 text-sm font-light">+227 76 96 66 51</span>
                         </div>
                      </div>
                      <div className="flex items-start gap-4">
                         <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                            <Mail className="text-nijma-orange" size={20} />
                         </div>
                         <div>
                            <span className="block font-bold text-white/90 text-sm uppercase tracking-wider mb-1">Messagerie / Colis</span>
                            <span className="text-gray-400 text-sm font-light">+227 76 96 66 52</span>
                         </div>
                      </div>
                      <div className="flex items-start gap-4">
                         <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                            <Clock className="text-nijma-orange" size={20} />
                         </div>
                         <div>
                            <span className="block font-bold text-white/90 text-sm uppercase tracking-wider mb-1">Horaires</span>
                            <span className="text-gray-400 text-sm font-light">Service disponible 7j/7</span>
                            <span className="text-gray-400 text-sm font-light block mt-1">24h/24 — Pas de jour férié</span>
                         </div>
                      </div>
                   </div>

                   <div className="mt-12 pt-8 border-t border-white/10">
                        <p className="text-sm text-gray-400 mb-2">Agences à Niamey</p>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• Lazaret : +227 98 24 23 00</li>
                          <li>• Zabarkan (Nouveau Marché) : +227 96 70 92 29</li>
                          <li>• Dan Gao</li>
                        </ul>
                   </div>
                   <div className="mt-6 pt-6 border-t border-white/10">
                        <p className="text-sm text-gray-400 mb-2">Agence Lomé (Togo)</p>
                        <p className="text-sm text-gray-300">Rue Sylvanus Olympio, Atikpodji</p>
                        <p className="text-sm text-gray-300">+228 90 24 39 36</p>
                   </div>
                </div>
             </div>

             {/* Form */}
             <div className="w-full lg:w-2/3 bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 animate-fade-in-up delay-300">
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-8">Envoyez-nous un message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nom complet</label>
                         <input type="text" className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-nijma-orange/50 outline-none transition-all placeholder-gray-300 font-semibold" placeholder="Votre nom" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Téléphone</label>
                         <input type="tel" className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-nijma-orange/50 outline-none transition-all placeholder-gray-300 font-semibold" placeholder="+227 ..." />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Sujet</label>
                      <div className="relative">
                          <select className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-nijma-orange/50 outline-none transition-all font-semibold appearance-none text-gray-700 cursor-pointer">
                             <option>Renseignement général</option>
                             <option>Réservation de billet</option>
                             <option>Envoi de colis</option>
                             <option>Réclamation</option>
                             <option>Partenariat</option>
                          </select>
                          <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
                      <textarea rows={5} className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-nijma-orange/50 outline-none transition-all placeholder-gray-300 font-semibold resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                   </div>
                   <button type="submit" className="bg-nijma-orange text-white font-bold px-10 py-4 rounded-xl hover:bg-nijma-dark hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full md:w-auto flex items-center justify-center gap-3 group">
                      Envoyer le message
                      <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                </form>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Contact;
