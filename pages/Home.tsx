import React from 'react';
import { ArrowRight, Shield, Clock, Star, PlayCircle, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { TAGLINE, COMPANY_FULL, SERVICES, STATS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/Assets/468044127_1208360920956669_3729031673268569336_n.jpg"
            alt="Nijma Transport - L'Étoile du Transport"
            className="w-full h-full object-cover object-center scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nijma-dark via-nijma-dark/80 to-transparent mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-nijma-dark via-transparent to-transparent opacity-90"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
              <span className="w-2 h-2 bg-nijma-orange rounded-full animate-pulse"></span>
              <span className="text-white text-xs font-bold uppercase tracking-widest">Niger • Togo • Bénin • Burkina Faso — 7j/7, 24h/24</span>
            </div>

            <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] mb-8 animate-fade-in-up delay-100 drop-shadow-2xl">
              Explorez <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-nijma-orange to-nijma-gold">le Niger en toute quiétude</span>
            </h1>

            <p className="text-xl md:text-2xl text-orange-100/90 mb-4 max-w-2xl font-light leading-relaxed animate-fade-in-up delay-200">
              {COMPANY_FULL}
            </p>
            <p className="text-base text-gray-300/70 mb-12 max-w-2xl font-light animate-fade-in-up delay-200">
              Transport de personnes et de biens dans le confort et la sécurité, partout au Niger et dans la sous-région.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up delay-300">
              <NavLink to="/network" className="bg-nijma-orange text-white font-bold text-lg px-10 py-5 rounded-full hover:bg-white hover:text-nijma-dark hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-orange-500/30 group">
                Voir les destinations
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </NavLink>
              <NavLink to="/services" className="bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold text-lg px-10 py-5 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3 group">
                <PlayCircle size={22} className="text-nijma-orange" />
                Nos Services
              </NavLink>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce text-white/50">
          <span className="text-[10px] uppercase tracking-widest">Découvrir</span>
          <div className="w-px h-12 bg-gradient-to-b from-nijma-orange to-transparent"></div>
        </div>
      </section>

      {/* Floating Stats */}
      <section className="relative z-20 -mt-20 mb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-2xl shadow-orange-900/10 border-b-4 border-nijma-orange transform hover:-translate-y-2 transition-transform duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-display font-black text-4xl lg:text-5xl text-nijma-dark group-hover:text-nijma-orange transition-colors duration-300">{stat.value}</span>
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-nijma-orange group-hover:text-white transition-colors duration-300">
                    <Star size={18} className="text-nijma-orange group-hover:text-white" />
                  </div>
                </div>
                <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
               <h2 className="text-nijma-orange font-bold uppercase tracking-widest text-sm mb-4">Pourquoi nous choisir ?</h2>
               <h3 className="font-display font-black text-4xl md:text-5xl text-nijma-dark leading-tight">
                 L'Étoile du Transport<br/>au Niger
               </h3>
            </div>
            <p className="text-gray-500 max-w-md leading-relaxed text-sm md:text-base">
               Nous ne faisons pas que vous transporter — nous prenons soin de chaque instant de votre trajet, du Niger à la sous-région.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-[2.5rem] p-10 hover:bg-nijma-dark hover:text-white transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-nijma-orange to-transparent opacity-0 group-hover:opacity-20 rounded-full transform translate-x-10 -translate-y-10 transition-opacity duration-500"></div>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Shield size={36} className="text-nijma-dark" />
              </div>
              <h4 className="font-display font-bold text-2xl mb-4">Sécurité Maximale</h4>
              <p className="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">
                Flotte moderne entretenue régulièrement, chauffeurs expérimentés. Votre sécurité est notre priorité absolue.
              </p>
            </div>

            <div className="bg-gray-50 rounded-[2.5rem] p-10 hover:bg-nijma-dark hover:text-white transition-all duration-500 group relative overflow-hidden mt-0 md:-mt-8 border-t-4 border-nijma-orange shadow-xl">
               <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-nijma-orange to-transparent opacity-0 group-hover:opacity-20 rounded-full transform translate-x-10 -translate-y-10 transition-opacity duration-500"></div>
              <div className="w-20 h-20 bg-nijma-dark rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-900/20 group-hover:bg-white group-hover:scale-110 transition-all duration-500">
                <Clock size={36} className="text-white group-hover:text-nijma-dark" />
              </div>
              <h4 className="font-display font-bold text-2xl mb-4">Départs Quotidiens</h4>
              <p className="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">
                Des départs tous les jours vers toutes les grandes villes du Niger. Service disponible 24h/24, 7j/7.
              </p>
            </div>

            <div className="bg-gray-50 rounded-[2.5rem] p-10 hover:bg-nijma-dark hover:text-white transition-all duration-500 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-nijma-orange to-transparent opacity-0 group-hover:opacity-20 rounded-full transform translate-x-10 -translate-y-10 transition-opacity duration-500"></div>
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <Star size={36} className="text-nijma-dark" />
              </div>
              <h4 className="font-display font-bold text-2xl mb-4">Confort Garanti</h4>
              <p className="text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">
                Bus climatisés, sièges confortables, soutes spacieuses. Voyagez dans les meilleures conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-24 bg-nijma-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-20">
             <span className="text-nijma-orange font-bold tracking-widest uppercase text-xs">Nos Solutions</span>
             <h2 className="text-4xl md:text-5xl font-display font-black text-white mt-4">Tout pour votre mobilité</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {SERVICES.map((service, idx) => {
                const serviceImages = [
                  '/Assets/480140945_1273248814467879_2773723450093889024_n.jpg',
                  '/Assets/472191224_1240133391112755_6105734263172344695_n.jpg',
                  '/Assets/497916886_1356810746111685_7981348733722533819_n.jpg',
                  '/Assets/475840956_1261537175639043_4425301769995908629_n.jpg'
                ];
                return (
                <div key={idx} className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer shadow-2xl">
                   <div className="absolute inset-0 bg-gray-900">
                      <img src={serviceImages[idx] || serviceImages[0]} alt={service.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700" />
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                   <div className="absolute bottom-0 left-0 p-8 w-full">
                      <div className="w-12 h-12 bg-nijma-orange rounded-xl flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                         <service.icon size={24} className="text-white" />
                      </div>
                      <h4 className="text-white font-bold text-2xl mb-2 group-hover:-translate-y-2 transition-transform duration-500">{service.title}</h4>
                      <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                         {service.description}
                      </p>
                      <div className="h-1 w-0 bg-nijma-orange mt-4 group-hover:w-full transition-all duration-700"></div>
                   </div>
                </div>
             )})}
          </div>

          <div className="text-center mt-16">
             <NavLink to="/services" className="inline-flex items-center gap-3 text-white font-bold hover:text-nijma-orange transition-colors text-lg group">
                Voir tous les détails <ArrowRight className="group-hover:translate-x-2 transition-transform"/>
             </NavLink>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white relative">
         <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-4xl mx-auto bg-gray-50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl shadow-orange-900/5">
                <div className="absolute top-0 right-0 w-64 h-64 bg-nijma-orange/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-nijma-gold/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

                <h2 className="font-display font-black text-4xl md:text-6xl text-nijma-dark mb-8 relative z-10">
                   Votre prochain départ vous attend
                </h2>
                <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto relative z-10">
                   Rejoignez les milliers de voyageurs qui font confiance à Nijma Transport. Confort, sécurité, ponctualité.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
                   <NavLink to="/network" className="bg-nijma-dark text-white font-bold px-10 py-5 rounded-full hover:bg-nijma-orange hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                      Trouver ma destination
                   </NavLink>
                   <NavLink to="/contact" className="bg-white text-nijma-dark border-2 border-gray-200 font-bold px-10 py-5 rounded-full hover:border-nijma-orange hover:text-nijma-orange transition-all duration-300">
                      Nous contacter
                   </NavLink>
                </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
