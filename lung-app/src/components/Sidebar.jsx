// src/components/Sidebar.jsx
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Brain,
  GitBranch,
  FileText,
  Settings,
  Shield,
  HelpCircle,
  Plus,
  Menu,
  X,
} from "lucide-react";

const MAIN_NAV = [
  { key: "dashboard", label: "Tableau de bord", path: "/dashboard", icon: LayoutDashboard },
  { key: "patients", label: "Patients", path: "/patients", icon: Users },
  { key: "analyse", label: "Analyse IA", path: "/analyse", icon: Brain },
  { key: "jumeau", label: "Segmentation", path: "/jumeau", icon: GitBranch },
  { key: "rapports", label: "Rapports", path: "/rapports", icon: FileText },
];

const BOTTOM_NAV = [
  { key: "parametres", label: "Paramètres", path: "/parametres", icon: Settings },
  { key: "securite", label: "Sécurité", path: "/securite", icon: Shield },
  { key: "support", label: "Support", path: "/support", icon: HelpCircle },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (desktop) setIsMobileOpen(false); // fermer le mobile si on passe en desktop
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMobile = () => setIsMobileOpen(false);

  // Contenu commun de la sidebar
  const SidebarContent = () => (
    <>
      {/* LOGO */}
      <div className="px-3 py-5 border-b border-gray-100 flex justify-center items-center">
        <span className="text-[#151FB7] text-lg font-bold tracking-wide">Pulmo-X</span>
      </div>

      <nav className="flex-1 px-2 py-4 flex flex-col gap-0.5 overflow-y-auto">
        {MAIN_NAV.map(({ key, label, path, icon: Icon }) => (
          <NavLink
            key={key}
            to={path}
            onClick={closeMobile}
            className={({ isActive }) => `
              flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-medium cursor-pointer whitespace-nowrap transition-all duration-200
              ${isActive 
                ? "bg-[#EEF0FF] text-[#151FB7]" 
                : "text-[#5B6B7F] hover:bg-gray-50 hover:text-[#151FB7]"
              }
            `}
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={15}
                  color={isActive ? "#151FB7" : "#94A3B8"}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}

        <div className="my-2 px-2">
          <div className="h-px bg-gray-100"></div>
        </div>

        <div className="px-1 mt-1">
          <button
            onClick={() => {
              navigate("/analyse");
              closeMobile();
            }}
            className="w-full py-1.5 px-2 bg-[#151FB7] rounded-lg text-white text-[10px] font-medium cursor-pointer flex items-center justify-center gap-1.5 transition-all hover:bg-[#1118BB] active:scale-[0.98]"
          >
            <Plus size={11} strokeWidth={2.5} />
            <span>Nouvelle analyse</span>
          </button>
        </div>
      </nav>

      <div className="px-2 py-3 border-t border-gray-100 flex flex-col gap-0.5">
        {BOTTOM_NAV.map(({ key, label, path, icon: Icon }) => (
          <NavLink
            key={key}
            to={path}
            onClick={closeMobile}
            className={({ isActive }) => `
              flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-medium cursor-pointer whitespace-nowrap transition-all duration-200
              ${isActive 
                ? "bg-[#EEF0FF] text-[#151FB7]" 
                : "text-[#5B6B7F] hover:bg-gray-50 hover:text-[#151FB7]"
              }
            `}
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={15}
                  color={isActive ? "#151FB7" : "#94A3B8"}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </>
  );

  return (
    <>
      {/* Bouton hamburger (mobile uniquement) */}
      {!isDesktop && (
        <button
          onClick={() => setIsMobileOpen(true)}
          className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-gray-200 md:hidden"
          aria-label="Menu"
        >
          <Menu size={20} className="text-[#151FB7]" />
        </button>
      )}

      {/* Sidebar desktop : toujours visible */}
      {isDesktop && (
        <aside className="w-[160px] min-w-[160px] h-screen bg-white border-r border-gray-100 flex flex-col shrink-0 overflow-hidden">
          <SidebarContent />
        </aside>
      )}

      {/* Sidebar mobile : overlay + slide */}
      {!isDesktop && isMobileOpen && (
        <>
          {/* Overlay sombre */}
          <div
            className="fixed inset-0 bg-black/50 z-40 transition-opacity"
            onClick={closeMobile}
          />
          {/* Sidebar elle-même */}
          <aside className="fixed top-0 left-0 w-64 h-screen bg-white z-50 shadow-xl flex flex-col animate-slide-in">
            <div className="flex justify-end p-2">
              <button onClick={closeMobile} className="p-2 rounded-full hover:bg-gray-100">
                <X size={18} className="text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarContent />
            </div>
          </aside>
        </>
      )}
    </>
  );
}