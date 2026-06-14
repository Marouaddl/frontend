import { Archive, Folder, Trash2, Upload, Calendar, Eye, Download, HardDrive, FolderOpen, Cpu, FileText, Clock, Sparkles, Share2 } from "lucide-react";

const patients = [
  { id: "#001", name: "Ahmed Benali", pid: "#001", date: "21/02/2026", time: "14:20", doctor: "Dr.M.Djili", initials: "ML" },
  { id: "#001", name: "Ahmed Benali", pid: "#001", date: "21/02/2026", time: "14:20", doctor: "Dr.M.Djili", initials: "ML" },
  { id: "#001", name: "Ahmed Benali", pid: "#001", date: "21/02/2026", time: "14:20", doctor: "Dr.M.Djili", initials: "ML" },
  { id: "#001", name: "Ahmed Benali", pid: "#001", date: "21/02/2026", time: "14:20", doctor: "Dr.M.Djili", initials: "ML" },
];

const history = [
  { type: "Scanner CT toracique", score: "Score 0.49", color: "blue" },
  { type: "Scanner CT toracique", score: "Score 0.89", color: "blue" },
  { type: "Radio X-ray", score: "positif", color: "orange" },
  { type: "Digital twin", score: "Score 0.89", color: "blue" },
];

export default function Archives() {
  return (
    <div style={{ padding: "14px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "13px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "500", color: "#2563eb" }}>
          <Archive size={17} /> Archives des dossiers patients
        </div>
        <div style={{ display: "flex", gap: "7px" }}>
          <button style={{ background: "#ef4444", color: "#fff", border: "none", padding: "6px 13px", borderRadius: "7px", cursor: "pointer", fontSize: "11px", fontWeight: "500", display: "flex", alignItems: "center", gap: "5px" }}>
            <Trash2 size={13} /> Supprimer
          </button>
          <button style={{ background: "#1d4ed8", color: "#fff", border: "none", padding: "6px 13px", borderRadius: "7px", cursor: "pointer", fontSize: "11px", fontWeight: "500", display: "flex", alignItems: "center", gap: "5px" }}>
            <Upload size={13} /> Exporter tous
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 210px", gap: "10px" }}>
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
          {/* Récents */}
          <div>
            <div style={{ fontSize: "11px", fontWeight: "500", color: "#64748b", marginBottom: "5px" }}>Récemment consultés</div>
            <div style={{ display: "flex", gap: "7px" }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ background: "white", borderRadius: "8px", padding: "9px 11px", flex: 1, border: "0.5px solid #e2e8f0" }}>
                  <Folder size={16} color="#64748b" />
                  <div style={{ fontWeight: "500", fontSize: "11px", marginTop: "4px" }}>Ahmed Benali</div>
                  <div style={{ fontSize: "10px", color: "#94a3b8" }}>20 files</div>
                  <span style={{ background: "#f1f5f9", color: "#64748b", fontSize: "9px", padding: "1px 5px", borderRadius: "10px" }}>6.92 go</span>
                </div>
              ))}
            </div>
          </div>

          {/* Filtres */}
          <div style={{ display: "flex", gap: "7px", alignItems: "center" }}>
            <Calendar size={13} color="#94a3b8" />
            {["Année 2026", "Mois Septembre", "X-ray", "Dr.Djili"].map(f => (
              <select key={f} style={{ border: "0.5px solid #e2e8f0", background: "white", borderRadius: "6px", padding: "4px 7px", fontSize: "11px", color: "#64748b" }}>
                <option>{f}</option>
              </select>
            ))}
          </div>

          {/* Tableau */}
          <div style={{ background: "white", borderRadius: "9px", border: "0.5px solid #e2e8f0", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  {["ID-dossier", "Nom / ID-patient", "Dernier modification", "med-validation", "Actions"].map(h => (
                    <th key={h} style={{ padding: "7px 11px", textAlign: "left", fontSize: "10px", fontWeight: "500", color: "#64748b", borderBottom: "0.5px solid #e2e8f0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {patients.map((p, i) => (
                  <tr key={i} style={{ borderBottom: "0.5px solid #f1f5f9" }}>
                    <td style={{ padding: "8px 11px" }}><span style={{ background: "#eff6ff", color: "#1d4ed8", fontWeight: "500", padding: "2px 7px", borderRadius: "4px", fontSize: "10px" }}>{p.id}</span></td>
                    <td style={{ padding: "8px 11px" }}><div style={{ fontWeight: "500", fontSize: "11px" }}>{p.name}</div><div style={{ color: "#94a3b8", fontSize: "9px" }}>{p.pid}</div></td>
                    <td style={{ padding: "8px 11px" }}><div style={{ fontWeight: "500", fontSize: "11px" }}>{p.date}</div><div style={{ color: "#94a3b8", fontSize: "9px" }}>{p.time}</div></td>
                    <td style={{ padding: "8px 11px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px" }}>
                        <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#dbeafe", color: "#1d4ed8", fontSize: "8px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center" }}>{p.initials}</div>
                        {p.doctor}
                      </div>
                    </td>
                    <td style={{ padding: "8px 11px" }}>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", display: "flex" }}><Eye size={14} /></button>
                        <button style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", display: "flex" }}><Download size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
            <div style={{ background: "white", borderRadius: "8px", padding: "9px 12px", border: "0.5px solid #e2e8f0" }}>
              <div style={{ fontSize: "9px", fontWeight: "500", color: "#2563eb", display: "flex", alignItems: "center", gap: "5px", marginBottom: "3px" }}><HardDrive size={11} /> Capacité</div>
              <div style={{ fontSize: "18px", fontWeight: "500" }}>128Go</div>
              <div style={{ fontSize: "9px", color: "#94a3b8", marginTop: "2px" }}>Utilisation stockage clinique</div>
              <div style={{ background: "#e2e8f0", borderRadius: "10px", height: "3px", marginTop: "5px" }}><div style={{ background: "#2563eb", height: "3px", borderRadius: "10px", width: "58%" }}></div></div>
            </div>
            <div style={{ background: "white", borderRadius: "8px", padding: "9px 12px", border: "0.5px solid #e2e8f0" }}>
              <div style={{ fontSize: "9px", fontWeight: "500", display: "flex", alignItems: "center", gap: "5px", marginBottom: "3px" }}><FolderOpen size={11} /> Total dossiers</div>
              <div style={{ fontSize: "18px", fontWeight: "500" }}>340</div>
              <div style={{ fontSize: "9px", color: "#94a3b8", marginTop: "2px" }}>Dossiers archivés au total</div>
            </div>
            <div style={{ background: "white", borderRadius: "8px", padding: "9px 12px", border: "0.5px solid #e2e8f0" }}>
              <div style={{ fontSize: "9px", fontWeight: "500", display: "flex", alignItems: "center", gap: "5px", marginBottom: "3px" }}><Cpu size={11} /> Confiance d'IA</div>
              <div style={{ fontSize: "18px", fontWeight: "500", color: "#10b981" }}>94.2%</div>
              <div style={{ fontSize: "9px", color: "#10b981", marginTop: "2px" }}>+0.3% ce mois-ci</div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
          <div style={{ background: "white", borderRadius: "9px", border: "0.5px solid #e2e8f0", padding: "11px" }}>
            <div style={{ fontSize: "11px", fontWeight: "500", marginBottom: "7px", display: "flex", alignItems: "center", gap: "5px" }}><FileText size={13} /> Résumé de dossier</div>
            <div style={{ fontWeight: "500", fontSize: "12px" }}>Ahmed Benali</div>
            <div style={{ fontSize: "9px", color: "#94a3b8" }}>ica001-002-001</div>
            <div style={{ fontSize: "10px", color: "#64748b" }}>Homme · 28 ans</div>
            <div style={{ display: "flex", gap: "7px", marginTop: "7px" }}>
              <div style={{ background: "#f8fafc", borderRadius: "6px", padding: "5px 8px", flex: 1, border: "0.5px solid #e2e8f0", textAlign: "center" }}>
                <div style={{ fontSize: "9px", color: "#94a3b8" }}>Dernier score IA</div>
                <div style={{ fontSize: "15px", fontWeight: "500" }}>0.49</div>
              </div>
              <div style={{ background: "#f8fafc", borderRadius: "6px", padding: "5px 8px", flex: 1, border: "0.5px solid #e2e8f0", textAlign: "center" }}>
                <div style={{ fontSize: "9px", color: "#94a3b8" }}>Stade clinique</div>
                <div style={{ fontSize: "10px", color: "#64748b", marginTop: "3px" }}>bbbbe</div>
              </div>
            </div>
          </div>

          <div style={{ background: "white", borderRadius: "9px", border: "0.5px solid #e2e8f0", padding: "11px" }}>
            <div style={{ fontSize: "11px", fontWeight: "500", marginBottom: "7px", display: "flex", alignItems: "center", gap: "5px" }}><Clock size={13} /> Historique (les derniers)</div>
            {history.map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 0", borderBottom: "0.5px solid #f1f5f9" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: h.color === "orange" ? "#10b981" : "#3b82f6", flexShrink: 0 }}></div>
                  <div>
                    <div style={{ fontWeight: "500", fontSize: "10px" }}>{h.type}</div>
                    <div style={{ color: "#94a3b8", fontSize: "9px" }}>12 janv 2025 · Dr Djili Mansua</div>
                  </div>
                </div>
                <span style={{ padding: "2px 6px", borderRadius: "10px", fontSize: "9px", fontWeight: "500", background: h.color === "orange" ? "#fef3c7" : "#dbeafe", color: h.color === "orange" ? "#b45309" : "#1d4ed8" }}>{h.score}</span>
              </div>
            ))}
          </div>

          <div style={{ background: "white", borderRadius: "9px", border: "0.5px solid #e2e8f0", padding: "11px" }}>
            <div style={{ fontSize: "11px", fontWeight: "500", marginBottom: "7px", display: "flex", alignItems: "center", gap: "5px" }}><Sparkles size={13} /> Synthèse IA</div>
            <div style={{ background: "#f8fafc", borderRadius: "6px", padding: "7px" }}>
              <div style={{ fontSize: "9px", color: "#94a3b8" }}>ica001-002-055</div>
              <div style={{ fontSize: "10px", color: "#64748b" }}>Homme · 28 ans</div>
            </div>
            <button style={{ width: "100%", background: "#1d4ed8", color: "#fff", border: "none", borderRadius: "7px", padding: "7px", fontSize: "10px", fontWeight: "500", cursor: "pointer", marginTop: "6px", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
              <FolderOpen size={12} /> Ouvrir le dossier complet
            </button>
            <div style={{ display: "flex", gap: "6px", marginTop: "5px" }}>
              <button style={{ flex: 1, background: "white", color: "#64748b", border: "0.5px solid #e2e8f0", borderRadius: "7px", padding: "5px", fontSize: "9px", fontWeight: "500", cursor: "pointer" }}>Désarchiver le dossier</button>
              <button style={{ flex: 1, background: "#eff6ff", color: "#1d4ed8", border: "0.5px solid #bfdbfe", borderRadius: "7px", padding: "5px", fontSize: "9px", fontWeight: "500", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}>
                <Share2 size={10} /> Partager
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}