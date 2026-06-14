// SolutionSection.jsx
import { useEffect, useRef, useState } from "react";

export default function SolutionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const features = [
    {
      num: "01",
      title: "Analyse précise",
      desc: "Détection assistée des nodules pulmonaires",
      active: true,
    },
    {
      num: "02",
      title: "Résultats rapides",
      desc: "Analyse en quelques secondes",
      active: false,
    },
    {
      num: "03",
      title: "Aide au diagnostic",
      desc: "Estimation du risque de malignité",
      active: false,
    },
    {
      num: "04",
      title: "IA avancée",
      desc: "Modèles entraînés sur données cliniques",
      active: false,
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
        background: "#fff",
        padding: "80px 20px",
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
        position: "relative",
      }}
    >
      <style>{`
        @media (max-width: 1024px) {
          .solution-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 640px) {
          .solution-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
        @media (max-width: 768px) {
          .solution-header h2 {
            font-size: 28px !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* ── Header ── */}
        <div
          className="solution-header"
          style={{
            textAlign: "center",
            marginBottom: "64px",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              fontWeight: "600",
              color: "#CA1F38",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Solution basée sur l'IA
          </p>

          <h2
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#0F172A",
              lineHeight: "1.35",
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            Une technologie intelligente pour analyser
            <br className="hidden sm:block" />
            les{" "}
            <span
              style={{
                color: "#CA1F38",
                position: "relative",
                display: "inline-block",
              }}
            >
              scanners pulmonaires
            </span>{" "}
            avec précision
          </h2>
        </div>

        {/* ── 4 Cards ── */}
        <div
          className="solution-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "24px",
            marginBottom: "48px",
          }}
        >
          {features.map((item, index) => (
            <div
              key={item.num}
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "28px 20px",
                border: item.active
                  ? "2px solid #CA1F38"
                  : "1px solid #E9EFF4",
                boxShadow: item.active
                  ? "0 8px 24px rgba(202,31,56,0.08)"
                  : "0 2px 12px rgba(0,0,0,0.04)",
                transition: "all 0.3s ease",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${index * 0.1}s`,
                cursor: "pointer",
                minHeight: "260px",
              }}
              onMouseEnter={(e) => {
                // Hover identique pour TOUTES les cartes
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(202,31,56,0.12)";
                e.currentTarget.style.borderColor = "#CA1F38";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = item.active
                  ? "0 8px 24px rgba(202,31,56,0.08)"
                  : "0 2px 12px rgba(0,0,0,0.04)";
                e.currentTarget.style.borderColor = item.active 
                  ? "#CA1F38" 
                  : "#E9EFF4";
              }}
            >
              {/* Circle + Number */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: item.active ? "#CA1F38" : "#F1F5F9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.active && (
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "#fff",
                      }}
                    />
                  )}
                </div>

                <span
                  style={{
                    fontSize: "26px",
                    fontWeight: "700",
                    color: item.active ? "#CA1F38" : "#E2E8F0",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item.num}
                </span>
              </div>

              {/* Text */}
              <div>
                <p
                  style={{
                    fontSize: "17px",
                    fontWeight: "600",
                    color: "#0F172A",
                    margin: "0 0 8px",
                  }}
                >
                  {item.title}
                </p>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#64748B",
                    margin: 0,
                    lineHeight: "1.5",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom Pill ── */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease 0.3s",
          }}
        >
          <div
            style={{
              background: "#F8FAFE",
              border: "1px solid #E9EFF4",
              borderRadius: "100px",
              padding: "14px 32px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "13px", color: "#475569", margin: 0 }}>
              Une technologie conçue pour{" "}
              <span style={{ color: "#CA1F38", fontWeight: "500" }}>
                aider les professionnels de santé
              </span>{" "}
              au quotidien
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}