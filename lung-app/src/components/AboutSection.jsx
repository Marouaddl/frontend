// AboutSection.jsx
import doctorImage from "../assets/doctor-lung.jpg";
import tabletImage from "../assets/tablet-scan.jpg";

export default function AboutSection() {
  return (
    <section
      style={{
        background: "#fff",
        padding: "80px 0",
        overflow: "hidden",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      <style>{`
        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 50px !important;
          }
          .about-images-container {
            height: 420px !important;
            margin: 0 auto !important;
            max-width: 420px;
          }
        }
        @media (max-width: 768px) {
          .about-images-container {
            height: 360px !important;
          }
          .about-image1 {
            left: 50% !important;
            transform: translateX(-55%) rotate(-6deg) !important;
            width: 220px !important;
          }
          .about-image2 {
            left: 50% !important;
            transform: translateX(-40%) rotate(4deg) !important;
            width: 190px !important;
            top: 110px !important;
          }
        }
        @media (max-width: 480px) {
          .about-images-container {
            height: 300px !important;
          }
          .about-image1 {
            width: 175px !important;
          }
          .about-image2 {
            width: 155px !important;
            top: 95px !important;
          }
        }
      `}</style>

      <div
        className="about-grid"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 48px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        {/* ── LEFT — Overlapping images ── */}
        <div
          className="about-images-container"
          style={{
            position: "relative",
            height: "420px",
          }}
        >
          {/* Image 1 — doctor / lung (behind, rotated left) */}
          <div
            className="about-image1"
            style={{
              position: "absolute",
              left: "20px",
              top: "20px",
              width: "260px",
              transform: "rotate(-6deg)",
              zIndex: 1,
              borderRadius: "18px",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
              background: "#fff",
              padding: "6px",
            }}
          >
            <img
              src={tabletImage}
              alt="Médecin analysant un poumon"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "12px",
                objectFit: "cover",
                aspectRatio: "3/4",
              }}
            />
          </div>

          {/* Image 2 — tablet scan (front, rotated right) */}
          <div
            className="about-image2"
            style={{
              position: "absolute",
              left: "160px",
              top: "120px",
              width: "200px",
              transform: "rotate(4deg)",
              zIndex: 2,
              borderRadius: "18px",
              overflow: "hidden",
              boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
              background: "#fff",
              padding: "6px",
            }}
          >
            <img
              src={doctorImage}
              alt="Analyse scanner sur tablette"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "12px",
                objectFit: "cover",
                aspectRatio: "3/4",
              }}
            />
          </div>
        </div>

        {/* ── RIGHT — Content ── */}
        <div>
          {/* Label */}
          <p
            style={{
              fontSize: "13px",
              fontWeight: "700",
              color: "#111827",
              display: "inline-block",
              borderBottom: "2px solid #CA1F38",
              paddingBottom: "2px",
              marginBottom: "20px",
              letterSpacing: "0.01em",
            }}
          >
            À propos
          </p>

          {/* Title */}
          <h2
            style={{
              fontSize: "30px",
              fontWeight: "700",
              color: "#0F172A",
              lineHeight: "1.38",
              marginBottom: "24px",
            }}
          >
            Une plateforme médicale intelligente dédiée à l'analyse des{" "}
            <span style={{ color: "#CA1F38" }}>scanners pulmonaires</span>
          </h2>

          {/* Paragraphs */}
          <p
            style={{
              fontSize: "14px",
              color: "#4B5563",
              lineHeight: "1.75",
              marginBottom: "16px",
            }}
          >
            Pulmo-Xest une plateforme médicale innovante basée sur l'intelligence
            artificielle, dédiée à l'analyse des scanners pulmonaires. Elle a
            pour objectif d'assister les professionnels de santé dans la
            détection, la segmentation et l'évaluation des nodules pulmonaires,
            en fournissant des résultats rapides, précis et exploitables.
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "#4B5563",
              lineHeight: "1.75",
              marginBottom: "36px",
            }}
          >
            En combinant des modèles avancés de deep learning avec des outils
            de visualisation interactive, Pulmo-X  permet une meilleure
            compréhension des anomalies détectées et facilite le suivi de leur
            évolution dans le temps. Notre solution s'inscrit dans une démarche
            d'amélioration du diagnostic médical, en apportant un support
            technologique fiable, intuitif et adapté aux besoins cliniques.
          </p>

          {/* Button */}
          <button
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0",
              background: "#CA1F38",
              border: "none",
              borderRadius: "999px",
              paddingLeft: "22px",
              paddingRight: "6px",
              paddingTop: "6px",
              paddingBottom: "6px",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#a81830")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#CA1F38")
            }
          >
            <span
              style={{
                fontSize: "13.5px",
                fontWeight: "600",
                color: "#fff",
                marginRight: "12px",
                letterSpacing: "0.01em",
              }}
            >
              En savoir plus
            </span>
            {/* Arrow circle */}
            <span
              style={{
                background: "#fff",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#CA1F38",
                fontSize: "18px",
                fontWeight: "700",
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              ›
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}