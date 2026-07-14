import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pb-20 bg-white">
      {/* Header */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src="/Assets/468044127_1208360920956669_3729031673268569336_n.jpg" alt="Nijma Transport - Notre Histoire" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-nijma-dark/80 mix-blend-multiply"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
           <span className="text-nijma-orange font-bold uppercase tracking-widest text-sm mb-4 block animate-fade-in-up">Notre Histoire</span>
           <h1 className="font-display font-black text-5xl md:text-7xl mb-6 animate-fade-in-up delay-100">L'Étoile du<br/>Transport au Niger</h1>
           <p className="text-xl text-orange-100 max-w-2xl mx-auto font-light animate-fade-in-up delay-200">
              Nijma Transport — votre partenaire de confiance pour le transport de personnes et de biens à travers le Niger et la sous-région.
           </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-16 border border-gray-100">
            {/* Story Section */}
            <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
               <div className="w-full md:w-1/2">
                  <div className="relative group">
                     <img src="/Assets/497916886_1356810746111685_7981348733722533819_n.jpg" alt="Bus Nijma Transport" className="rounded-3xl shadow-xl relative z-10 grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" />
                     <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-nijma-orange rounded-3xl -z-0 opacity-20 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
                     <div className="absolute -top-6 -left-6 w-40 h-40 border-4 border-nijma-orange/10 rounded-full -z-0"></div>
                  </div>
               </div>
               <div className="w-full md:w-1/2">
                  <h3 className="font-display font-black text-3xl md:text-4xl text-nijma-dark mb-8 leading-tight">
                    Une étoile au service<br/>de la mobilité régionale
                  </h3>
                  <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light">
                    <p>
                      <strong className="text-nijma-dark font-bold">Nijma Transport</strong> est une société de transport qui assure le transport des personnes et de leurs biens dans le confort et la sécurité.
                      Basée à Niamey, au carrefour Mali Bero, nous desservons l'ensemble du territoire national et les pays de la sous-région : Togo, Bénin et Burkina Faso.
                    </p>
                    <p>
                      Notre engagement : offrir un service disponible 7j/7 et 24h/24, pour que chaque voyageur puisse partir quand il le souhaite, en toute sécurité et avec le confort qu'il mérite.
                    </p>
                  </div>
               </div>
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
               <div className="bg-nijma-dark text-white p-12 rounded-[2.5rem] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700"></div>
                  <div className="relative z-10">
                     <h3 className="font-display font-bold text-3xl mb-6 text-nijma-orange">Notre Mission</h3>
                     <p className="opacity-90 leading-relaxed text-lg font-light">
                       Offrir à chaque voyageur un transport sûr, confortable et accessible.
                       Nous travaillons chaque jour pour relier les villes du Niger et de la sous-région, rapprocher les familles et faciliter les échanges.
                     </p>
                  </div>
               </div>
               <div className="bg-gray-50 border border-gray-100 p-12 rounded-[2.5rem] relative overflow-hidden group hover:shadow-lg transition-shadow">
                  <h3 className="font-display font-bold text-3xl text-nijma-dark mb-6">Notre Vision</h3>
                  <p className="text-gray-600 leading-relaxed text-lg font-light">
                    Devenir la référence incontestée du transport voyageurs au Niger et dans la sous-région ouest-africaine,
                    en alliant modernité de la flotte, qualité de service et proximité avec nos clients.
                  </p>
               </div>
            </div>

            {/* Quote */}
            <div className="text-center max-w-4xl mx-auto border-y border-gray-100 py-16">
               <div className="w-20 h-20 bg-orange-50 rounded-full mx-auto mb-8 overflow-hidden border-4 border-white shadow-lg flex items-center justify-center">
                   <img src="/Assets/logo.png" className="w-full h-full object-contain p-2" alt="Nijma Transport" />
               </div>
               <blockquote className="font-display font-bold text-2xl md:text-3xl text-gray-900 italic mb-8 leading-relaxed">
                 "Chez Nijma Transport, nous ne transportons pas seulement des passagers — nous transportons la confiance de familles entières.
                 Chaque kilomètre est une promesse tenue."
               </blockquote>
               <cite className="not-italic">
                 <span className="block font-bold text-nijma-orange tracking-widest uppercase text-sm">La Direction Générale — Nijma Transport</span>
               </cite>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
