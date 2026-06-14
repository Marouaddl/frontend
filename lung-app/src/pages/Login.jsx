// pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import lung2 from "../assets/lung2.png";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [passFocus, setPassFocus] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", { email, password, remember });
    localStorage.setItem("token", "fake-jwt-token");
    navigate("/dashboard");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-[#eef2ff] to-[#e0e7ff] font-['Inter','Poppins',sans-serif] p-5 overflow-auto">
      <div className="flex w-[860px] max-w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex-col md:flex-row">
        
        {/* Panneau gauche - Bleu */}
        <div className="w-full md:w-[38%] bg-gradient-to-br from-[#1460D4] to-[#1118BB] flex flex-col justify-between p-8 md:p-6 text-white min-h-[300px] md:min-h-0">
          <div>
            <h1 className="text-sm font-bold tracking-[0.25em]">Pulmo-X</h1>
          </div>
          <div className="text-center my-4">
            <h2 className="text-xl md:text-2xl font-bold mb-3">Heureux de vous revoir</h2>
            <p className="text-xs text-white/80">Connectez-vous pour continuer à accéder à votre espace</p>
          </div>
          <div className="flex justify-center">
            <img src={lung2} alt="Lung" className="w-24 md:w-28 opacity-85" />
          </div>
          <div className="text-center">
            <p className="text-[10px] text-white/40">IA médicale · Diagnostic assisté</p>
          </div>
        </div>
        
        {/* Panneau droit - Formulaire */}
        <div className="flex-1 flex items-center justify-center p-6 md:p-8">
          <form onSubmit={handleSubmit} className="w-full max-w-[320px]">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 text-center mb-1">Connexion à votre compte</h3>
            <p className="text-xs text-slate-500 text-center mb-7">Accédez à votre espace en toute sécurité</p>
            
            {/* Email */}
            <div className="mb-5">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">E-mail</label>
              <div className={`flex items-center bg-slate-50 rounded-xl border ${emailFocus ? 'border-[#1460D4]' : 'border-slate-200'}`}>
                <svg className="w-4 h-4 mx-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocus(true)}
                  onBlur={() => setEmailFocus(false)}
                  placeholder="sanaa@gmail.com"
                  className="flex-1 bg-transparent border-none outline-none py-3 pr-3 text-sm text-slate-700"
                  required
                />
              </div>
            </div>
            
            {/* Mot de passe */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-medium text-slate-700">Mot de passe</label>
                <a href="#" className="text-xs text-[#1460D4] hover:underline">Mot de passe oublié ?</a>
              </div>
              <div className={`flex items-center bg-slate-50 rounded-xl border ${passFocus ? 'border-[#1460D4]' : 'border-slate-200'}`}>
                <svg className="w-4 h-4 mx-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6-4h12a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2zm10-4V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setPassFocus(true)}
                  onBlur={() => setPassFocus(false)}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent border-none outline-none py-3 pr-3 text-sm text-slate-700"
                  required
                />
              </div>
            </div>
            
            {/* Remember me */}
            <div className="flex items-center gap-2.5 mb-7">
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-[#1460D4] cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-slate-600 cursor-pointer">Se souvenir de moi</label>
            </div>
            
            {/* Bouton de connexion avec cursor-pointer */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#1460D4] to-[#1118BB] text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Se connecter
            </button>
            
            {/* Lien vers inscription */}
            <p className="text-center text-xs text-slate-500 mt-6">
              Vous n'avez pas de compte ?{" "}
              <span 
                onClick={() => navigate('/signup')}
                className="text-[#1460D4] font-medium cursor-pointer hover:underline"
              >
                Inscrivez-vous
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}