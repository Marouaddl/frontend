// components/Hero.jsx
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import logo from "../assets/logo3.png"
import ct1 from "../assets/ct1.png"
import ct2 from "../assets/ct2.png"
import { ArrowRight, Globe, Search, X, Menu } from "lucide-react"

// ---------- Scène 3D ----------
function MedicalScene() {
  return (
    <div style={{
      position: "absolute", top: 0, left: 0,
      width: "100%", height: "100%", zIndex: 0,
      background: "linear-gradient(135deg, #0a1a3a 0%, #0a2a4a 100%)"
    }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} />
        <pointLight position={[-3, 2, 4]} intensity={0.8} color="#ffaa66" />
        <pointLight position={[3, -1, 2]} intensity={0.5} color="#66aaff" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
          enableDamping
        />
      </Canvas>
    </div>
  )
}

export default function Hero() {
  const navigate = useNavigate()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      alert(`Recherche : ${searchQuery}`)
      setIsSearchOpen(false)
      setSearchQuery("")
    }
  }

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen flex flex-col text-white overflow-hidden">
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeInRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes expandWidth { from { width: 0px; opacity: 0; transform: scaleX(0); } to { width: 220px; opacity: 1; transform: scaleX(1); } }
        @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes floatCards { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        .animate-fade-in { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fade-in-left { animation: fadeInLeft 0.8s ease-out forwards; }
        .animate-fade-in-right { animation: fadeInRight 0.8s ease-out forwards; }
        .animate-fade-in-down { animation: fadeInDown 0.2s ease-out forwards; }
        .animate-expand { animation: expandWidth 0.3s ease-out forwards; }
        .animate-slide-in { animation: slideIn 0.3s ease-out forwards; }
        .cards-group { animation: floatCards 5s ease-in-out infinite; }
      `}</style>

      <MedicalScene />

      {/* Barre langue et navbar */}
      <div className="relative z-20 bg-[#1A66C2]/70 backdrop-blur-sm flex justify-between items-center px-4 md:px-10 py-2 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-white/40 rounded-full"></div>
          <span className="text-white/70 text-[10px] tracking-wider">IA MEDICALE 3D</span>
          <div className="w-1 h-1 bg-white/40 rounded-full"></div>
        </div>
        
      </div>

      <div className="relative z-20 flex justify-between items-center px-4 md:px-10 py-4">
        <img src={logo} alt="LUNA" className="h-14 md:h-20 lg:h-28 w-auto object-contain cursor-pointer" />
        <div className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="border-b-2 border-white pb-1 hover:opacity-80">Accueil</button>
          <button onClick={() => scrollToSection('notre-solution')} className="hover:border-b-2 hover:border-white/50 pb-1">Notre solution</button>
          <button onClick={() => scrollToSection('plateforme-ia')} className="hover:border-b-2 hover:border-white/50 pb-1">Plateforme IA</button>
          <button onClick={() => scrollToSection('a-propos')} className="hover:border-b-2 hover:border-white/50 pb-1">À propos</button>
          <button onClick={() => scrollToSection('notre-mission')} className="hover:border-b-2 hover:border-white/50 pb-1">Notre mission</button>
          <button onClick={() => scrollToSection('contact')} className="hover:border-b-2 hover:border-white/50 pb-1">Contact</button>
        </div>
        <div className="flex items-center gap-3">
          
          <button
            onClick={() => navigate('/signup')}
            className="group flex items-center gap-2 bg-[#CA1F38] hover:bg-[#b91c1c] pl-4 md:pl-5 pr-1.5 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-lg hover:scale-105 transition"
          >
            <span>Commencer</span>
            <span className="bg-white rounded-full w-6 h-6 md:w-7 md:h-7 flex items-center justify-center text-[#CA1F38] group-hover:translate-x-0.5 transition">
              <ArrowRight size={14} strokeWidth={2.5} />
            </span>
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-1.5 hover:bg-white/10 rounded-full">
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[#1A5FCC]/95 backdrop-blur-md z-30 py-4 px-6 animate-slide-in">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMobileMenuOpen(false); }} className="border-b border-white/30 pb-2 text-left">Accueil</button>
            <button onClick={() => { scrollToSection('notre-solution'); setIsMobileMenuOpen(false); }} className="border-b border-white/30 pb-2 text-left">Notre solution</button>
            <button onClick={() => { scrollToSection('plateforme-ia'); setIsMobileMenuOpen(false); }} className="border-b border-white/30 pb-2 text-left">Plateforme IA</button>
            <button onClick={() => { scrollToSection('a-propos'); setIsMobileMenuOpen(false); }} className="border-b border-white/30 pb-2 text-left">À propos</button>
            <button onClick={() => { scrollToSection('notre-mission'); setIsMobileMenuOpen(false); }} className="border-b border-white/30 pb-2 text-left">Notre mission</button>
            <button onClick={() => { scrollToSection('contact'); setIsMobileMenuOpen(false); }} className="text-left">Contact</button>
          </div>
        </div>
      )}

      {/* Section héroïque avec images CT – tailles inversées */}
      <div className="relative z-20 px-5 md:px-12 lg:px-16 pt-8 lg:pt-12 pb-12 lg:pb-0 flex-1">
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-10 lg:gap-0">
          {/* Texte gauche */}
          <div className="lg:max-w-lg text-center lg:text-left animate-fade-in-left">
            <h1
              className="text-[100px] sm:text-6xl lg:text-[88px] xl:text-[100px] font-black leading-none select-none"
              style={{ color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.85)", marginLeft: "60px" }}
            >
              Radiologie
            </h1>
            <h2 className="text-[100px] sm:text-6xl lg:text-[88px] xl:text-[100px] font-extrabold leading-none -mt-2 lg:-mt-4 lg:ml-40 animate-fade-in">
              Pulmonaire
            </h2>
            <p className="mt-8 text-xs md:text-sm text-white/90 max-w-xs mx-auto lg:mx-0 backdrop-blur-sm bg-black/20 p-2 rounded-lg">
              Analyse avancée des scanners pulmonaires avec une intelligence artificielle conçue pour assister les médecins dans le diagnostic.
            </p>
          </div>

          {/* Images CT – inversion : la première (ct1) plus petite, la seconde (ct2) plus grande */}
          <div className="hidden lg:flex ml-auto justify-center items-center animate-fade-in-right">
            <div className="cards-group relative w-[320px] h-[280px]">
              {/* CT principal – petite */}
              <div
                className="
                  absolute
                  left-0
                  top-0
                  w-[135px]
                  h-[165px]
                  rounded-[20px]
                  overflow-hidden
                  bg-black/50
                  border border-white/15
                  backdrop-blur-md
                "
                style={{
                  boxShadow: "0 15px 40px rgba(0,0,0,0.45)"
                }}
              >
                <img
                  src={ct1}
                  alt="CT Scan"
                  className="w-full h-full object-contain p-2"
                />
              </div>

              {/* CT Détection – grande */}
              <div
                className="
                  absolute
                  right-0
                  bottom-0
                  w-[180px]
                  h-[230px]
                  rounded-[24px]
                  overflow-hidden
                  bg-black/60
                  border border-red-500/40
                "
                style={{
                  boxShadow: "0 0 20px rgba(239,68,68,0.25)"
                }}
              >
                <img
                  src={ct2}
                  alt="Nodule Detection"
                  className="w-full h-full object-contain p-2"
                />
                <div className="absolute top-2 left-2">
                  <div className="bg-red-500 text-white px-2 py-1 rounded-full text-[9px] font-semibold">
                    Nodule détecté
                  </div>
                </div>
              </div>

              {/* Ligne de liaison ajustée */}
              <div
                className="absolute"
                style={{
                  width: "55px",
                  height: "2px",
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.2), rgba(239,68,68,0.8))",
                  top: "115px",
                  right: "135px"
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}