// src/components/Sidebar.jsx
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
} from "lucide-react";

const MAIN_NAV = [
  { key: "dashboard", label: "Tableau de bord", path: "/dashboard", icon: LayoutDashboard },
  { key: "patients", label: "Patients", path: "/patients", icon: Users },
  { key: "analyse", label: "Analyse IA", path: "/analyse", icon: Brain },
  { key: "jumeau", label: "Segmentation", path: "/jumeau", icon: GitBranch }, // ← renommé
  { key: "rapports", label: "Rapports", path: "/rapports", icon: FileText },


];

const BOTTOM_NAV = [
  { key: "parametres", label: "Paramètres", path: "/parametres", icon: Settings },
  { key: "securite", label: "Sécurité", path: "/securite", icon: Shield },
  { key: "support", label: "Support", path: "/support", icon: HelpCircle },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-[160px] min-w-[160px] h-screen bg-white border-r border-gray-100 flex flex-col shrink-0 overflow-hidden">
      
      {/* ── LOGO TEXTE "Pulmo-X" EN BLEU ── */}
      <div className="px-3 py-5 border-b border-gray-100 flex justify-center items-center">
        <span className="text-[#151FB7] text-lg font-bold tracking-wide">Pulmo-X</span>
      </div>

      {/* ── MAIN NAV ── */}
      <nav className="flex-1 px-2 py-4 flex flex-col gap-0.5 overflow-y-auto">
        {MAIN_NAV.map(({ key, label, path, icon: Icon }) => (
          <NavLink
            key={key}
            to={path}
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

        {/* ── SÉPARATEUR ── */}
        <div className="my-2 px-2">
          <div className="h-px bg-gray-100"></div>
        </div>

        {/* ── BOUTON NOUVELLE ANALYSE ── */}
        <div className="px-1 mt-1">
          <button
            onClick={() => navigate("/analyse")}
            className="w-full py-1.5 px-2 bg-[#151FB7] rounded-lg text-white text-[10px] font-medium cursor-pointer flex items-center justify-center gap-1.5 transition-all hover:bg-[#1118BB] active:scale-[0.98]"
          >
            <Plus size={11} strokeWidth={2.5} />
            <span>Nouvelle analyse</span>
          </button>
        </div>
      </nav>

      {/* ── BOTTOM NAV ── */}
      <div className="px-2 py-3 border-t border-gray-100 flex flex-col gap-0.5">
        {BOTTOM_NAV.map(({ key, label, path, icon: Icon }) => (
          <NavLink
            key={key}
            to={path}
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
    </aside>
  );
}