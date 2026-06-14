// src/components/Navbar.jsx
import { Bell, Search, HelpCircle, Settings, LogOut, UserCircle, Shield, FileText, Moon, Sun, ChevronRight, MessageCircle, Calendar, Activity, X, Menu } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileSearchActive, setMobileSearchActive] = useState(false); // pour champ recherche expansible
  const profileRef = useRef(null);
  const notificationsRef = useRef(null);
  const helpRef = useRef(null);
  const searchRef = useRef(null);

  const patientsList = [
    { id: "P-1001", nom: "Helena Schmidt", age: 49, path: "/patients" },
    { id: "P-1002", nom: "Thomas Bernard", age: 62, path: "/patients" },
    { id: "P-1003", nom: "Sophie Martin", age: 55, path: "/patients" },
    { id: "P-1004", nom: "Jean Dupont", age: 71, path: "/patients" },
    { id: "P-1005", nom: "Marie Lambert", age: 43, path: "/patients" },
  ];

  const notifications = [
    { id: 1, title: "Nouvelle analyse disponible", message: "Le rapport de Helena Schmidt est prêt", time: "Il y a 5 min", type: "success", read: false, icon: Activity },
    { id: 2, title: "Rappel consultation", message: "Thomas Bernard a une consultation demain", time: "Il y a 1 heure", type: "warning", read: false, icon: Calendar },
    { id: 3, title: "Mise à jour système", message: "Nouvelle version de Pulmo-X IA disponible", time: "Il y a 3 heures", type: "info", read: true, icon: Settings },
    { id: 4, title: "Cas urgent détecté", message: "Nouveau patient avec risque élevé", time: "Il y a 1 jour", type: "error", read: true, icon: Activity },
  ];

  const getPageTitle = () => {
    const titles = {
      "/dashboard": "Tableau de bord",
      "/patients": "Patients",
      "/analyse": "Analyse IA",
      "/jumeau": "Segmentation",
      "/rapports": "Rapports",
      "/archives": "Archives",
      "/parametres": "Paramètres",
      "/securite": "Sécurité",
      "/support": "Support",
      "/profile": "Mon profil",
    };
    return titles[location.pathname] || "Tableau de bord";
  };

  useEffect(() => {
    if (searchQuery.length > 1) {
      const results = patientsList.filter(p =>
        p.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileOpen(false);
      if (notificationsRef.current && !notificationsRef.current.contains(e.target)) setIsNotificationsOpen(false);
      if (helpRef.current && !helpRef.current.contains(e.target)) setIsHelpOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchResults(false);
        setMobileSearchActive(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSelect = (patient) => {
    setSearchQuery("");
    setShowSearchResults(false);
    setMobileSearchActive(false);
    navigate(patient.path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const notifColors = {
    success: { bg: "#f0fdf4", dot: "#22c55e" },
    warning: { bg: "#fffbeb", dot: "#f59e0b" },
    error:   { bg: "#fef2f2", dot: "#ef4444" },
    info:    { bg: "#eff6ff", dot: "#3b82f6" },
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const avatarUrl = "https://ui-avatars.com/api/?name=Inas+Chaala&background=e0e7ff&color=3730a3&size=80&font-size=0.38&bold=true";

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 px-3 sm:px-6 py-2 h-14 sm:h-16 flex items-center justify-between">
      {/* Titre et date - version simplifiée sur mobile */}
      <div className="flex flex-col">
        <h1 className="text-xs sm:text-sm font-semibold text-slate-800 leading-tight">
          {getPageTitle()}
        </h1>
        <p className="hidden sm:block text-[9px] sm:text-[10px] text-slate-400">
          {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Partie droite : icônes + recherche mobile */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Champ recherche expansible sur mobile */}
        <div className="relative" ref={searchRef}>
          {!mobileSearchActive ? (
            <button
              onClick={() => setMobileSearchActive(true)}
              className="p-1.5 sm:p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            >
              <Search size={18} className="sm:w-4 sm:h-4" />
            </button>
          ) : (
            <div className="absolute right-0 top-0 w-screen max-w-[calc(100vw-2rem)] sm:relative sm:w-auto bg-white border border-gray-200 rounded-lg shadow-lg sm:shadow-none p-1 flex items-center gap-1 z-50">
              <Search size={14} className="text-slate-400 ml-1" />
              <input
                type="text"
                placeholder="Patient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-xs text-slate-700 w-32 sm:w-48 md:w-64 py-1.5"
                autoFocus
              />
              <button onClick={() => { setSearchQuery(""); setMobileSearchActive(false); }} className="p-1">
                <X size={12} className="text-slate-400" />
              </button>
            </div>
          )}

          {/* Résultats de recherche (commun desktop/mobile) */}
          {showSearchResults && (
            <div className="absolute top-full mt-2 left-0 sm:left-auto sm:right-0 w-[280px] sm:w-80 bg-white rounded-xl border border-gray-200 shadow-xl z-50 overflow-hidden">
              <div className="px-3 py-2 bg-slate-50 border-b border-gray-100">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">Patients trouvés</span>
              </div>
              {searchResults.length > 0 ? (
                searchResults.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleSearchSelect(p)}
                    className="w-full flex items-center gap-2 px-3 py-2 border-b border-gray-50 hover:bg-slate-50 transition text-left"
                  >
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(p.nom)}&background=f1f5f9&color=475569&size=40&font-size=0.38`}
                      alt={p.nom}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="text-xs font-medium text-slate-700">{p.nom}</div>
                      <div className="text-[10px] text-slate-400">{p.id} · {p.age} ans</div>
                    </div>
                    <ChevronRight size={12} className="text-slate-300" />
                  </button>
                ))
              ) : (
                <div className="px-3 py-3 text-center text-xs text-slate-400">Aucun patient trouvé</div>
              )}
              <div className="px-3 py-2 bg-slate-50 border-t border-gray-100 text-center">
                <button className="text-[11px] text-blue-500 font-medium">Voir tous les résultats</button>
              </div>
            </div>
          )}
        </div>

        {/* Dark mode (caché sur très petit ? on le garde mais réduit) */}
        <button
          onClick={toggleDarkMode}
          className="p-1.5 sm:p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition"
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Aide */}
        <div className="relative" ref={helpRef}>
          <button
            onClick={() => setIsHelpOpen(!isHelpOpen)}
            className="p-1.5 sm:p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition"
          >
            <HelpCircle size={17} />
          </button>
          {isHelpOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl border border-gray-200 shadow-lg py-1 z-50">
              {[
                { icon: HelpCircle, label: "Centre d'aide", path: "/support" },
                { icon: FileText, label: "Documentation", path: "/guide" },
                { icon: MessageCircle, label: "Contacter le support", path: "/contact" },
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => { navigate(item.path); setIsHelpOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                >
                  <item.icon size={13} className="text-slate-400" />
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-100 mt-1 pt-1 px-3 pb-1">
                <span className="text-[10px] text-slate-300">Version 2.1.0</span>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-1.5 sm:p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition relative"
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center border border-white">
                {unreadCount}
              </span>
            )}
          </button>
          {isNotificationsOpen && (
            <div className="absolute right-0 top-full mt-2 w-[300px] sm:w-80 bg-white rounded-xl border border-gray-200 shadow-xl z-50 overflow-hidden">
              <div className="flex justify-between items-center px-3 py-2 border-b border-gray-100">
                <span className="text-xs font-semibold text-slate-700">Notifications</span>
                <button className="text-[10px] text-blue-500">Tout marquer lu</button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map(n => {
                  const col = notifColors[n.type] || notifColors.info;
                  const Icon = n.icon;
                  return (
                    <button
                      key={n.id}
                      className={`w-full flex gap-2 px-3 py-2 border-b border-gray-50 text-left hover:bg-slate-50 transition ${!n.read ? 'bg-blue-50/30' : ''}`}
                    >
                      <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: col.bg }}>
                        <Icon size={13} color={col.dot} />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-medium text-slate-700">{n.title}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{n.message}</div>
                        <div className="text-[9px] text-slate-400 mt-1">{n.time}</div>
                      </div>
                      {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              <div className="px-3 py-2 bg-slate-50 border-t border-gray-100 text-center">
                <button className="text-[11px] text-blue-500 font-medium">Voir toutes</button>
              </div>
            </div>
          )}
        </div>

        {/* Séparateur (caché sur mobile) */}
        <div className="hidden sm:block w-px h-6 bg-gray-200 mx-1" />

        {/* Profil */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 pl-1 pr-1.5 py-1 rounded-lg hover:bg-slate-50 transition"
          >
            <div className="hidden sm:block text-right">
              <div className="text-xs font-semibold text-slate-700">Dr. Inas Chaala</div>
              <div className="text-[10px] text-slate-400">Radiologue</div>
            </div>
            <div className="relative">
              <img
                src={avatarUrl}
                alt="Dr. Inas Chaala"
                className="w-8 h-8 rounded-full object-cover border border-gray-200"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white" />
            </div>
          </button>
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-gray-200 shadow-lg py-1 z-50">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100">
                <img src={avatarUrl} alt="Dr. Inas Chaala" className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <div className="text-xs font-semibold text-slate-700">Dr. Inas Chaala</div>
                  <div className="text-[10px] text-slate-400">inas.chaala@pulmo-x.com</div>
                </div>
              </div>
              {[
                { icon: UserCircle, label: "Mon profil", path: "/profile" },
                { icon: Settings, label: "Paramètres", path: "/parametres" },
                { icon: Shield, label: "Sécurité", path: "/securite" },
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => { navigate(item.path); setIsProfileOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                >
                  <item.icon size={13} className="text-slate-400" />
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-100 my-1" />
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-red-50"
              >
                <LogOut size={13} />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}