// pages/Signup.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import lung2 from "../assets/lung2.png";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    professionalId: "",
    institution: "",
    email: "",
    password: "",
    acceptTerms: false,
  });
  const [focusField, setFocusField] = useState(null);
  const [hovering, setHovering] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup:", formData);
  };

  // Icônes SVG avec taille adaptable
  const IconUser = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-3 sm:h-3">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  );
  const IconBadge = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-3 sm:h-3">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
  const IconBuilding = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-3 sm:h-3">
      <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
    </svg>
  );
  const IconMail = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-3 sm:h-3">
      <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
  const IconLock = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-3 sm:h-3">
      <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eef2ff] to-[#e0e7ff] font-sans p-3 sm:p-4">
      <div className="flex flex-col md:flex-row w-full max-w-[860px] md:h-[520px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Panneau gauche bleu - responsive */}
        <div className="w-full md:w-[38%] bg-gradient-to-br from-[#1460D4] to-[#1118BB] flex flex-col justify-between p-5 sm:p-6 md:p-5 relative text-white min-h-[240px] sm:min-h-[260px] md:min-h-full">
          <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/5 pointer-events-none"></div>
          <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-white/5 pointer-events-none"></div>
          
          <div className="relative z-10 text-[10px] sm:text-xs font-bold tracking-[0.25em]">Pulmo-X</div>
          
          <div className="relative z-10 text-center my-3 sm:my-4">
            <h2 className="text-base sm:text-lg font-bold mb-1">Rejoignez Pulmo-X</h2>
            <p className="text-[9px] sm:text-[10px] text-white/75 leading-relaxed">Une plateforme innovante dédiée à l'analyse pulmonaire intelligente</p>
          </div>
          
          <div className="relative z-10 flex justify-center">
            <img src={lung2} alt="Lung" className="w-16 sm:w-20 opacity-75" />
          </div>
          
          <div className="relative z-10 text-center">
            <p className="text-[7px] sm:text-[8px] text-white/35">IA médicale · Diagnostic assisté</p>
          </div>
        </div>
        
        {/* Panneau droit formulaire - responsive */}
        <div className="flex-1 flex items-center justify-center p-5 sm:p-6 md:p-5">
          <form onSubmit={handleSubmit} className="w-full max-w-[360px]">
            <h1 className="text-base sm:text-lg font-bold text-[#16183a] mb-1">Créer un compte professionnel</h1>
            <p className="text-[9px] sm:text-[10px] text-[#b0b7c9] mb-4 sm:mb-5">Créez votre compte pour accéder à une plateforme d'analyse avancée</p>
            
            {/* Ligne Nom + ID - responsive : sur mobile, colonne si besoin ? Ici flex row reste mais on réduit gap */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-2 mb-3">
              <div className="flex-1">
                <label className="block text-[9px] sm:text-[10px] font-medium text-[#555] mb-1">Nom complet</label>
                <div className={`flex items-center bg-[#f3f5fb] rounded-lg border transition-all ${focusField === "fullName" ? "border-[#1460D4] bg-[#f0f4ff]" : "border-[#e4e7f0]"}`}>
                  <span className="mx-2 text-[#b5bcd4]"><IconUser /></span>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                    onFocus={() => setFocusField("fullName")} onBlur={() => setFocusField(null)}
                    className="flex-1 bg-transparent border-none outline-none py-2.5 sm:py-2 pr-2 text-xs sm:text-[11px] text-[#222] placeholder:text-[#b5bcd4]"
                    placeholder="Inas Chaala" />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-[9px] sm:text-[10px] font-medium text-[#555] mb-1">ID professionnel</label>
                <div className={`flex items-center bg-[#f3f5fb] rounded-lg border transition-all ${focusField === "professionalId" ? "border-[#1460D4] bg-[#f0f4ff]" : "border-[#e4e7f0]"}`}>
                  <span className="mx-2 text-[#b5bcd4]"><IconBadge /></span>
                  <input type="text" name="professionalId" value={formData.professionalId} onChange={handleChange}
                    onFocus={() => setFocusField("professionalId")} onBlur={() => setFocusField(null)}
                    className="flex-1 bg-transparent border-none outline-none py-2.5 sm:py-2 pr-2 text-xs sm:text-[11px] text-[#222] placeholder:text-[#b5bcd4]"
                    placeholder="MD-8892-PX" />
                </div>
              </div>
            </div>
            
            {/* Établissement */}
            <div className="mb-3">
              <label className="block text-[9px] sm:text-[10px] font-medium text-[#555] mb-1">Nom de l'établissement</label>
              <div className={`flex items-center bg-[#f3f5fb] rounded-lg border transition-all ${focusField === "institution" ? "border-[#1460D4] bg-[#f0f4ff]" : "border-[#e4e7f0]"}`}>
                <span className="mx-2 text-[#b5bcd4]"><IconBuilding /></span>
                <input type="text" name="institution" value={formData.institution} onChange={handleChange}
                  onFocus={() => setFocusField("institution")} onBlur={() => setFocusField(null)}
                  className="flex-1 bg-transparent border-none outline-none py-2.5 sm:py-2 pr-2 text-xs sm:text-[11px] text-[#222] placeholder:text-[#b5bcd4]"
                  placeholder="Ex: CHU Alger" />
              </div>
            </div>
            
            {/* Email */}
            <div className="mb-3">
              <label className="block text-[9px] sm:text-[10px] font-medium text-[#555] mb-1">E-mail professionnel</label>
              <div className={`flex items-center bg-[#f3f5fb] rounded-lg border transition-all ${focusField === "email" ? "border-[#1460D4] bg-[#f0f4ff]" : "border-[#e4e7f0]"}`}>
                <span className="mx-2 text-[#b5bcd4]"><IconMail /></span>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  onFocus={() => setFocusField("email")} onBlur={() => setFocusField(null)}
                  className="flex-1 bg-transparent border-none outline-none py-2.5 sm:py-2 pr-2 text-xs sm:text-[11px] text-[#222] placeholder:text-[#b5bcd4]"
                  placeholder="sanaa@gmail.com" />
              </div>
            </div>
            
            {/* Mot de passe */}
            <div className="mb-4">
              <label className="block text-[9px] sm:text-[10px] font-medium text-[#555] mb-1">Mot de passe</label>
              <div className={`flex items-center bg-[#f3f5fb] rounded-lg border transition-all ${focusField === "password" ? "border-[#1460D4] bg-[#f0f4ff]" : "border-[#e4e7f0]"}`}>
                <span className="mx-2 text-[#b5bcd4]"><IconLock /></span>
                <input type="password" name="password" value={formData.password} onChange={handleChange}
                  onFocus={() => setFocusField("password")} onBlur={() => setFocusField(null)}
                  className="flex-1 bg-transparent border-none outline-none py-2.5 sm:py-2 pr-2 text-xs sm:text-[11px] text-[#222] placeholder:text-[#b5bcd4]"
                  placeholder="••••••••" />
              </div>
            </div>
            
            {/* Checkbox - taille augmentée sur mobile */}
            <div className="flex items-start gap-2 mb-5">
              <input type="checkbox" id="acceptTerms" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange}
                className="w-4 h-4 sm:w-3.5 sm:h-3.5 accent-[#1460D4] cursor-pointer mt-0.5" />
              <label htmlFor="acceptTerms" className="text-[8px] sm:text-[9px] text-gray-500 cursor-pointer leading-tight">
                J'accepte les <span className="text-[#1460D4] font-medium">conditions d'utilisation</span> et la politique de confidentialité
              </label>
            </div>
            
            {/* Bouton d'inscription */}
            <button
              type="submit"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className={`w-full py-3 rounded-lg text-white text-xs sm:text-sm font-semibold shadow-md transition-all duration-200 cursor-pointer ${
                hovering
                  ? "bg-gradient-to-r from-[#0f54bc] to-[#0e14a0] transform -translate-y-px"
                  : "bg-gradient-to-r from-[#1460D4] to-[#1118BB]"
              }`}
            >
              S'inscrire
            </button>
            
            {/* Lien vers login */}
            <p className="text-center text-[9px] sm:text-[10px] text-gray-400 mt-4">
              Vous avez déjà un compte ?{" "}
              <span onClick={() => navigate('/login')} className="text-[#1460D4] font-semibold cursor-pointer hover:underline">
                Connectez-vous
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}