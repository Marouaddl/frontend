// src/components/Navbar.jsx
import { Bell, Search, HelpCircle, Settings, LogOut, UserCircle, Shield, FileText, Moon, Sun, ChevronRight, MessageCircle, Calendar, Activity, X } from "lucide-react";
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
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSearchResults(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSelect = (patient) => {
    setSearchQuery("");
    setShowSearchResults(false);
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

  // Photo de profil — cercle avec initiales colorées naturellement
  const avatarUrl = "https://ui-avatars.com/api/?name=Inas+Chaala&background=e0e7ff&color=3730a3&size=80&font-size=0.38&bold=true";

  return (
    <nav style={{
      background: "#ffffff",
      borderBottom: "1px solid #f1f5f9",
      padding: "0 24px",
      height: "56px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 40,
    }}>

      {/* Left — titre page */}
      <div>
        <h1 style={{ fontSize: "14px", fontWeight: "600", color: "#1e293b", margin: 0, lineHeight: 1.3 }}>
          {getPageTitle()}
        </h1>
        <p style={{ fontSize: "10px", color: "#94a3b8", margin: 0 }}>
          {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>

        {/* Barre de recherche */}
        <div style={{ position: "relative" }} ref={searchRef}>
          <div style={{
            display: "flex", alignItems: "center",
            background: "#f8fafc", border: "1px solid #e2e8f0",
            borderRadius: "8px", padding: "6px 11px", width: "220px",
            transition: "all .2s",
          }}>
            <Search size={13} color="#94a3b8" />
            <input
              type="text"
              placeholder="Rechercher un patient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: "transparent", border: "none", outline: "none",
                fontSize: "12px", color: "#334155", marginLeft: "7px",
                width: "100%", fontFamily: "inherit",
              }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
                <X size={12} color="#94a3b8" />
              </button>
            )}
          </div>

          {showSearchResults && (
            <div style={{
              position: "absolute", top: "calc(100% + 6px)", left: 0,
              width: "300px", background: "#fff", borderRadius: "10px",
              border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(0,0,0,.08)",
              zIndex: 50, overflow: "hidden",
            }}>
              <div style={{ padding: "8px 12px", background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: "10px", fontWeight: "600", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Patients trouvés</span>
              </div>
              {searchResults.length > 0 ? searchResults.map(p => (
                <button key={p.id} onClick={() => handleSearchSelect(p)}
                  style={{
                    width: "100%", padding: "9px 12px", display: "flex", alignItems: "center",
                    gap: "10px", background: "none", border: "none", cursor: "pointer",
                    borderBottom: "1px solid #f8fafc", textAlign: "left",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                >
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(p.nom)}&background=f1f5f9&color=475569&size=40&font-size=0.38`}
                    alt={p.nom}
                    style={{ width: "30px", height: "30px", borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", fontWeight: "500", color: "#1e293b" }}>{p.nom}</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8" }}>{p.id} · {p.age} ans</div>
                  </div>
                  <ChevronRight size={12} color="#cbd5e1" />
                </button>
              )) : (
                <div style={{ padding: "16px", textAlign: "center", fontSize: "12px", color: "#94a3b8" }}>Aucun patient trouvé</div>
              )}
              <div style={{ padding: "8px 12px", background: "#f8fafc", borderTop: "1px solid #f1f5f9", textAlign: "center" }}>
                <button style={{ fontSize: "11px", color: "#3b82f6", fontWeight: "500", background: "none", border: "none", cursor: "pointer" }}>
                  Voir tous les résultats
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dark mode */}
        <button onClick={toggleDarkMode}
          style={{ padding: "6px", borderRadius: "7px", border: "none", background: "none", cursor: "pointer", display: "flex", color: "#64748b" }}
          onMouseEnter={e => e.currentTarget.style.background = "#f1f5f9"}
          onMouseLeave={e => e.currentTarget.style.background = "none"}
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Aide */}
        <div style={{ position: "relative" }} ref={helpRef}>
          <button onClick={() => setIsHelpOpen(!isHelpOpen)}
            style={{ padding: "6px", borderRadius: "7px", border: "none", background: "none", cursor: "pointer", display: "flex", color: "#64748b" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f1f5f9"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}
          >
            <HelpCircle size={17} />
          </button>
          {isHelpOpen && (
            <div style={{
              position: "absolute", right: 0, top: "calc(100% + 6px)",
              width: "200px", background: "#fff", borderRadius: "10px",
              border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(0,0,0,.08)",
              padding: "6px 0", zIndex: 50,
            }}>
              {[
                { icon: HelpCircle, label: "Centre d'aide", path: "/support" },
                { icon: FileText, label: "Documentation", path: "/guide" },
                { icon: MessageCircle, label: "Contacter le support", path: "/contact" },
              ].map(item => (
                <button key={item.label} onClick={() => { navigate(item.path); setIsHelpOpen(false); }}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "8px 14px", background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "#475569", textAlign: "left" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                >
                  <item.icon size={13} color="#94a3b8" />
                  {item.label}
                </button>
              ))}
              <div style={{ borderTop: "1px solid #f1f5f9", margin: "4px 0", padding: "6px 14px 2px" }}>
                <span style={{ fontSize: "10px", color: "#cbd5e1" }}>Version 2.1.0</span>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }} ref={notificationsRef}>
          <button onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            style={{ padding: "6px", borderRadius: "7px", border: "none", background: "none", cursor: "pointer", display: "flex", color: "#64748b", position: "relative" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f1f5f9"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span style={{
                position: "absolute", top: "3px", right: "3px",
                width: "14px", height: "14px", background: "#ef4444",
                borderRadius: "50%", fontSize: "8px", fontWeight: "700",
                color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                border: "1.5px solid #fff",
              }}>{unreadCount}</span>
            )}
          </button>

          {isNotificationsOpen && (
            <div style={{
              position: "absolute", right: 0, top: "calc(100% + 6px)",
              width: "300px", background: "#fff", borderRadius: "10px",
              border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(0,0,0,.08)",
              zIndex: 50, overflow: "hidden",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderBottom: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", color: "#1e293b" }}>Notifications</span>
                <button style={{ fontSize: "10px", color: "#3b82f6", background: "none", border: "none", cursor: "pointer" }}>
                  Tout marquer comme lu
                </button>
              </div>
              <div style={{ maxHeight: "320px", overflowY: "auto" }}>
                {notifications.map(n => {
                  const col = notifColors[n.type] || notifColors.info;
                  const Icon = n.icon;
                  return (
                    <button key={n.id}
                      style={{
                        width: "100%", padding: "10px 14px", display: "flex", gap: "10px",
                        background: n.read ? "none" : "#fafbff", border: "none", cursor: "pointer",
                        borderBottom: "1px solid #f8fafc", textAlign: "left", alignItems: "flex-start",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                      onMouseLeave={e => e.currentTarget.style.background = n.read ? "none" : "#fafbff"}
                    >
                      <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: col.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={13} color={col.dot} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "11px", fontWeight: "500", color: "#1e293b" }}>{n.title}</div>
                        <div style={{ fontSize: "10px", color: "#64748b", marginTop: "2px" }}>{n.message}</div>
                        <div style={{ fontSize: "9px", color: "#94a3b8", marginTop: "3px" }}>{n.time}</div>
                      </div>
                      {!n.read && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#3b82f6", flexShrink: 0, marginTop: "4px" }} />}
                    </button>
                  );
                })}
              </div>
              <div style={{ padding: "8px 14px", background: "#f8fafc", borderTop: "1px solid #f1f5f9", textAlign: "center" }}>
                <button style={{ fontSize: "11px", color: "#3b82f6", fontWeight: "500", background: "none", border: "none", cursor: "pointer" }}>
                  Voir toutes les notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Séparateur */}
        <div style={{ width: "1px", height: "28px", background: "#f1f5f9", margin: "0 4px" }} />

        {/* Profil */}
        <div style={{ position: "relative" }} ref={profileRef}>
          <button onClick={() => setIsProfileOpen(!isProfileOpen)}
            style={{ display: "flex", alignItems: "center", gap: "9px", padding: "4px 6px", borderRadius: "9px", border: "none", background: "none", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
            onMouseLeave={e => e.currentTarget.style.background = "none"}
          >
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", color: "#1e293b", lineHeight: 1.3 }}>Dr. Inas Chaala</div>
              <div style={{ fontSize: "10px", color: "#94a3b8" }}>Radiologue</div>
            </div>
            {/* Photo profil circulaire */}
            <div style={{ position: "relative" }}>
              <img
                src={avatarUrl}
                alt="Dr. Inas Chaala"
                style={{
                  width: "36px", height: "36px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #e2e8f0",
                  display: "block",
                }}
              />
              {/* Pastille en ligne */}
              <span style={{
                position: "absolute", bottom: "1px", right: "1px",
                width: "9px", height: "9px",
                background: "#22c55e", borderRadius: "50%",
                border: "1.5px solid #fff",
              }} />
            </div>
          </button>

          {isProfileOpen && (
            <div style={{
              position: "absolute", right: 0, top: "calc(100% + 6px)",
              width: "220px", background: "#fff", borderRadius: "10px",
              border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(0,0,0,.08)",
              padding: "6px 0", zIndex: 50,
            }}>
              {/* En-tête dropdown avec photo */}
              <div style={{ padding: "10px 14px 10px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src={avatarUrl}
                  alt="Dr. Inas Chaala"
                  style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1.5px solid #e2e8f0", objectFit: "cover" }}
                />
                <div>
                  <div style={{ fontSize: "12px", fontWeight: "600", color: "#1e293b" }}>Dr. Inas Chaala</div>
                  <div style={{ fontSize: "10px", color: "#94a3b8" }}>inas.chaala@pulmo-x.com</div>
                </div>
              </div>

              {[
                { icon: UserCircle, label: "Mon profil", path: "/profile" },
                { icon: Settings, label: "Paramètres", path: "/parametres" },
                { icon: Shield, label: "Sécurité", path: "/securite" },
              ].map(item => (
                <button key={item.label} onClick={() => { navigate(item.path); setIsProfileOpen(false); }}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "8px 14px", background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "#475569", textAlign: "left" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                >
                  <item.icon size={13} color="#94a3b8" />
                  {item.label}
                </button>
              ))}

              <div style={{ borderTop: "1px solid #f1f5f9", margin: "4px 0" }} />

              <button onClick={handleLogout}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "8px 14px", background: "none", border: "none", cursor: "pointer", fontSize: "12px", color: "#ef4444", textAlign: "left" }}
                onMouseEnter={e => e.currentTarget.style.background = "#fef2f2"}
                onMouseLeave={e => e.currentTarget.style.background = "none"}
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