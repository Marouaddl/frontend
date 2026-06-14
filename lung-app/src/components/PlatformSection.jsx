// PlatformSection.jsx
import scanImage from "../assets/scan-image.png";
import { useState } from "react";

export default function PlatformSection() {
  const [isHovered, setIsHovered] = useState(false);

  const services = [
    {
      title: "Gestion des patients",
      description:
        "Organisation centralisée des dossiers patients avec accès rapide aux examens et aux analyses.",
    },
    {
      title: "Analyse des scanners",
      description:
        "Traitement automatique des images CT pour identifier et segmenter les nodules pulmonaires.",
    },
    {
      title: "Visualisation interactive ",
      description:
        "Exploration tridimensionnelle des nodules pour une meilleure compréhension clinique.",
      highlight: true,
    },
    {
      title: "Suivi longitudinal",
      description:
        "Comparaison des examens dans le temps pour analyser l'évolution des nodules.",
    },
    {
      title: "Génération de rapports",
      description:
        "Création automatique de rapports médicaux exploitables pour le diagnostic et le suivi.",
    },
  ];

  return (
    <section className="relative bg-[#F8FAFE] font-['Inter','Segoe_UI',sans-serif] overflow-hidden py-16 px-5">
      {/* Cercle décoratif en haut à droite */}
      <div className="absolute -top-[60px] -right-[60px] w-[220px] h-[220px] rounded-full border-[40px] border-[rgba(202,31,56,0.08)] pointer-events-none" />

      <div className="max-w-[1100px] mx-auto px-5">
        {/* En-tête */}
        <div className="mb-12 max-w-[640px]">
          <p className="text-[13px] font-bold text-[#111827] inline-block border-b-2 border-[#CA1F38] pb-0.5 mb-3.5 tracking-wide">
            Services de la plateforme
          </p>
          <h2 className="text-[28px] font-bold text-[#0F172A] leading-[1.38] m-0">
            Une solution d'intelligence artificielle pour assister les médecins
            dans la{" "}
            <span className="text-[#CA1F38]">détection des tumeurs pulmonaires</span>
          </h2>
        </div>

        {/* Services + Image */}
        <div className="relative">
          {/* Conteneur principal : colonne sur mobile, ligne sur desktop */}
          <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-[60px]">
            {/* Liste des services */}
            <div className="w-full lg:w-[55%]">
              {services.map((service, idx) => {
                const isHighlight = service.highlight;
                if (isHighlight) {
                  return (
                    <div
                      key={idx}
                      className="relative bg-[#CA1F38] -ml-5 lg:-ml-12 w-[calc(100%+40px)] lg:w-screen lg:max-w-none py-5 lg:py-[22px] px-5 lg:px-12 flex flex-col lg:flex-row items-start gap-4 lg:gap-10"
                    >
                      <h3 className="text-sm font-bold text-white min-w-[200px] lg:min-w-[220px] flex-shrink-0 m-0 pt-0.5">
                        {service.title}
                      </h3>
                      <p className="text-[13px] text-white/88 leading-relaxed m-0 max-w-[300px]">
                        {service.description}
                      </p>
                    </div>
                  );
                }
                const nextIsHighlight = services[idx + 1]?.highlight;
                return (
                  <div
                    key={idx}
                    className={`flex flex-col lg:flex-row items-start gap-4 lg:gap-10 py-5 lg:py-[22px] ${
                      idx < services.length - 1 && !nextIsHighlight
                        ? "border-b border-[#DDE3EA]"
                        : ""
                    }`}
                  >
                    <h3 className="text-sm font-bold text-[#0F172A] min-w-[200px] lg:min-w-[220px] flex-shrink-0 m-0 pt-0.5">
                      {service.title}
                    </h3>
                    <p className="text-[13px] text-[#64748B] leading-relaxed m-0">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Image scanner (position absolue sur desktop, relative sur mobile) */}
            <div
              className={`
                relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2
                w-full max-w-[280px] lg:max-w-[25%] mx-auto lg:mx-0
                transition-transform duration-300 ease-in-out
                ${isHovered ? "rotate-0" : "lg:rotate-3"}
              `}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{ transformOrigin: "center" }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={scanImage}
                  alt="Analyse scanner pulmonaire"
                  className="w-full h-auto block object-cover aspect-[4/3]"
                />
              </div>
              {/* Ombre factice sous l'image */}
              <div className="absolute -bottom-2 left-2.5 right-2.5 h-5 bg-black/10 blur-md rounded-full -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}