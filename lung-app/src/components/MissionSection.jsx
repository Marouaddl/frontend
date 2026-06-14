// MissionSection.jsx
import { useEffect, useRef, useState } from "react";

export default function MissionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const cards = [
    {
      title: "Innovation",
      description: "Développer des solutions intelligentes basées sur l'intelligence artificielle pour repousser les limites du diagnostic médical.",
      bg: "#FFF5F5",
      accentColor: "#CA1F38",
    },
    {
      title: "Fiabilité",
      description: "Garantir des résultats précis, reproductibles et exploitables dans un contexte médical exigeant.",
      bg: "#CA1F38",
      accentColor: "#fff",
      isMain: true,
    },
    {
      title: "Accessibilité",
      description: "Rendre les outils d'analyse simples, intuitifs et accessibles à tous les professionnels de santé.",
      bg: "#FFF5F5",
      accentColor: "#CA1F38",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(135deg, #FFF8F8 0%, #FEF4F5 100%)",
        padding: "80px 20px",
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(202,31,56,0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-80px",
          right: "-80px",
          width: "250px",
          height: "250px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(202,31,56,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Header amélioré */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "64px",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "2px",
                background: "#CA1F38",
                borderRadius: "2px",
              }}
            />
            <p
              style={{
                fontSize: "12px",
                fontWeight: "600",
                color: "#CA1F38",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Notre mission
            </p>
            <div
              style={{
                width: "40px",
                height: "2px",
                background: "#CA1F38",
                borderRadius: "2px",
              }}
            />
          </div>

          <h2
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#0F172A",
              lineHeight: "1.3",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Mettre l'intelligence artificielle au service de la{" "}
            <span
              style={{
                color: "#CA1F38",
                position: "relative",
                display: "inline-block",
              }}
            >
              santé pulmonaire
              <span
                style={{
                  position: "absolute",
                  bottom: "-6px",
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: "rgba(202,31,56,0.25)",
                  borderRadius: "2px",
                }}
              />
            </span>
          </h2>
          
          <p
            style={{
              fontSize: "15px",
              color: "#64748B",
              marginTop: "20px",
              maxWidth: "550px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Trois piliers fondamentaux qui guident notre mission au quotidien
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "28px",
            alignItems: "stretch",
          }}
          className="mission-grid"
        >
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                background: card.bg,
                borderRadius: "24px",
                padding: "32px 24px 28px",
                position: "relative",
                boxShadow: card.isMain
                  ? "0 20px 40px rgba(202,31,56,0.25)"
                  : "0 8px 24px rgba(0,0,0,0.06)",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${index * 0.15}s`,
                border: card.isMain ? "none" : "1px solid rgba(202,31,56,0.1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                if (card.isMain) {
                  e.currentTarget.style.boxShadow = "0 28px 48px rgba(202,31,56,0.3)";
                } else {
                  e.currentTarget.style.boxShadow = "0 16px 32px rgba(0,0,0,0.1)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                if (card.isMain) {
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(202,31,56,0.25)";
                } else {
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.06)";
                }
              }}
            >
              {/* Numéro décoratif */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: card.isMain ? "rgba(255,255,255,0.15)" : "#FEE2E2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  fontSize: "20px",
                  fontWeight: "600",
                  color: card.isMain ? "#fff" : "#CA1F38",
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: card.isMain ? "#fff" : "#0F172A",
                  margin: "0 0 12px 0",
                  letterSpacing: "-0.01em",
                }}
              >
                {card.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: "14px",
                  color: card.isMain ? "rgba(255,255,255,0.85)" : "#5A6E8A",
                  lineHeight: "1.6",
                  margin: 0,
                }}
              >
                {card.description}
              </p>

              {/* Ligne décorative */}
              <div
                style={{
                  marginTop: "28px",
                  width: "40px",
                  height: "2px",
                  background: card.isMain ? "rgba(255,255,255,0.3)" : "#CA1F38",
                  borderRadius: "2px",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .mission-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 768px) {
          .mission-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 480px) {
          section {
            padding: 60px 15px !important;
          }
        }
      `}</style>
    </section>
  );
}