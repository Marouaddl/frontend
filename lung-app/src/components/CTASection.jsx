// CTASection.jsx
export default function CTASection() {
  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      
      {/* Cercles décoratifs roses - positions ajustées */}
      
      {/* Grand cercle en haut à droite - repositionné */}
      <div className="absolute -top-16 -right-16 lg:-top-20 lg:right-0">
        <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-full border-[14px] lg:border-[18px] border-[#FCDADA]/50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 lg:w-36 lg:h-36 rounded-full border-[12px] lg:border-[14px] border-[#FCDADA]/40"></div>
      </div>

      {/* Petit cercle à gauche - repositionné */}
      <div className="absolute top-1/3 -left-10 lg:left-12">
        <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-full border-[10px] lg:border-[12px] border-[#FCDADA]/45"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 rounded-full border-[8px] lg:border-[10px] border-[#FCDADA]/35"></div>
      </div>

      {/* Nouveau cercle en bas à gauche */}
      <div className="absolute bottom-10 left-20 lg:bottom-16 lg:left-32">
        <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full border-[8px] lg:border-[10px] border-[#FCDADA]/40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full border-[6px] lg:border-[8px] border-[#FCDADA]/30"></div>
      </div>

      {/* Nouveau cercle en bas à droite */}
      <div className="absolute bottom-20 right-16 lg:bottom-24 lg:right-24">
        <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full border-[8px] lg:border-[10px] border-[#FCDADA]/35"></div>
      </div>

      {/* Contenu centré */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Titre */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
          <span className="text-[#C82039]">Rejoignez</span> l'innovation en santé pulmonaire
        </h2>

        {/* Description */}
        <p className="text-base lg:text-lg text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto">
          Découvrez comment notre solution peut améliorer le diagnostic et faciliter la prise de décision médicale
        </p>

        {/* Bouton */}
        <button className="group inline-flex items-center gap-2 bg-[#C82039] hover:bg-[#a81b30] transition-all duration-300 pl-6 pr-1.5 py-1.5 rounded-full text-white text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95">
          <span>Essayer maintenant</span>
          <span className="bg-white rounded-full w-7 h-7 flex items-center justify-center text-[#C82039] text-lg font-bold shadow-sm group-hover:translate-x-0.5 transition-transform">
            ›
          </span>
        </button>

      </div>
    </section>
  );
}