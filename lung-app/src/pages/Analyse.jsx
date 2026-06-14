// src/pages/Analyse.jsx - Version responsive (mobile, tablette, desktop)
import { useState, useEffect, useRef } from "react";
import {
  Upload, AlertTriangle, CheckCircle, Circle, History, Plus,
  FileText, X, ScanLine, Microscope, Download, Share2, Activity,
  Maximize2, Search, ChevronRight, Box, Play, RotateCcw,
  ChevronLeft, Layers, ZoomIn, ZoomOut,
} from "lucide-react";

// ─── JSZip loader ────────────────────────────────────────────────────────────
let jszipPromise = null;
async function loadJSZip() {
  if (window.JSZip) return window.JSZip;
  if (!jszipPromise) {
    jszipPromise = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
      s.onload = () => res(window.JSZip);
      s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  return jszipPromise;
}

const IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".bmp", ".gif", ".webp", ".tif", ".tiff"];
async function extractImagesFromZip(file) {
  const JSZip = await loadJSZip();
  const zip = await JSZip.loadAsync(file);
  const entries = [];
  zip.forEach((path, entry) => {
    if (!entry.dir && IMAGE_EXTS.some(e => path.toLowerCase().endsWith(e)))
      entries.push({ path, entry });
  });
  entries.sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }));
  return Promise.all(entries.map(async ({ path, entry }) => {
    const blob = await entry.async("blob");
    return { name: path.split("/").pop(), url: URL.createObjectURL(blob) };
  }));
}

// ─── Slice Viewer responsive ────────────────────────────────────────────────
function CtSliceViewer({ slices, height = "h-40 md:h-48 lg:h-56", onFullscreen }) {
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const drag = useRef({ active: false, startY: 0, startIdx: 0 });

  useEffect(() => { setIdx(0); setZoom(1); }, [slices]);

  const go = (i) => setIdx(Math.max(0, Math.min(slices.length - 1, i)));
  if (!slices?.length) return null;

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`relative bg-black rounded-lg overflow-hidden select-none ${height}`}
        style={{ cursor: "ns-resize" }}
        onMouseDown={e => { drag.current = { active: true, startY: e.clientY, startIdx: idx }; }}
        onMouseMove={e => { if (drag.current.active) go(drag.current.startIdx + Math.round((e.clientY - drag.current.startY) / 5)); }}
        onMouseUp={() => { drag.current.active = false; }}
        onMouseLeave={() => { drag.current.active = false; }}
        onWheel={e => { e.preventDefault(); go(idx + (e.deltaY > 0 ? 1 : -1)); }}
      >
        <img src={slices[idx].url} alt={`slice ${idx + 1}`} draggable={false}
          className="w-full h-full object-contain transition-transform duration-150"
          style={{ transform: `scale(${zoom})` }} />
        <span className="absolute top-1.5 left-1.5 bg-black/70 text-white text-[8px] md:text-[9px] px-1.5 py-0.5 rounded font-mono">
          {idx + 1} / {slices.length}
        </span>
        <div className="absolute top-1.5 right-1.5 flex gap-1">
          <button onClick={e => { e.stopPropagation(); setZoom(z => Math.min(z + 0.25, 4)); }}
            className="w-5 h-5 bg-black/70 hover:bg-black/90 rounded flex items-center justify-center text-white"><ZoomIn size={10} /></button>
          <button onClick={e => { e.stopPropagation(); setZoom(z => Math.max(z - 0.25, 0.5)); }}
            className="w-5 h-5 bg-black/70 hover:bg-black/90 rounded flex items-center justify-center text-white"><ZoomOut size={10} /></button>
          {onFullscreen && (
            <button onClick={e => { e.stopPropagation(); onFullscreen(slices[idx].url); }}
              className="w-5 h-5 bg-black/70 hover:bg-black/90 rounded flex items-center justify-center text-white"><Maximize2 size={10} /></button>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-2 py-0.5">
          <p className="text-[6px] md:text-[7px] text-gray-300 truncate">{slices[idx].name}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <button onClick={() => go(idx - 1)} disabled={idx === 0}
          className="p-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-30 flex-shrink-0"><ChevronLeft size={10} /></button>
        <input type="range" min={0} max={slices.length - 1} value={idx}
          onChange={e => go(Number(e.target.value))} className="flex-1 h-1 accent-[#151FB7] cursor-pointer" />
        <button onClick={() => go(idx + 1)} disabled={idx === slices.length - 1}
          className="p-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-30 flex-shrink-0"><ChevronRight size={10} /></button>
      </div>
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
        {slices.map((s, i) => (
          <div key={i} onClick={() => go(i)}
            className={`flex-shrink-0 w-8 h-8 rounded overflow-hidden border-2 cursor-pointer transition-all ${i === idx ? "border-[#151FB7]" : "border-transparent opacity-50 hover:opacity-100"}`}>
            <img src={s.url} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <p className="text-[6px] md:text-[7px] text-gray-400 text-center">
        <Layers size={7} className="inline mr-1" />Glisser verticalement ou molette pour naviguer
      </p>
    </div>
  );
}

// ─── Main component responsive ──────────────────────────────────────────────
export default function Analyse() {
  const [selectedCtFile,   setSelectedCtFile]   = useState(null);
  const [ctZipName,        setCtZipName]        = useState(null);
  const [ctSlices,         setCtSlices]         = useState([]);
  const [ctLoading,        setCtLoading]        = useState(false);
  const [savedSlices,      setSavedSlices]      = useState([]);
  const [analysisResultCt, setAnalysisResultCt] = useState(null);
  const [isAnalyzing,      setIsAnalyzing]      = useState(false);
  const [tempAnalysisResult, setTempAnalysisResult] = useState(null);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [modalSlices,      setModalSlices]      = useState([]);
  const [clinicalNotes,    setClinicalNotes]    = useState("");
  const [activeStep,       setActiveStep]       = useState(0);
  const [isPatientModalOpen,  setIsPatientModalOpen]  = useState(false);
  const [isHistoryModalOpen,  setIsHistoryModalOpen]  = useState(false);
  const [isImageFullscreen,   setIsImageFullscreen]   = useState(false);
  const [fullscreenImage,     setFullscreenImage]     = useState(null);
  const [patientSearch,       setPatientSearch]       = useState("");

  const [selectedPatient, setSelectedPatient] = useState({
    id: "P101", name: "Sarah Benali", age: 49, sex: "Femme",
    lastAnalysis: "24-03-2025", bloodType: "A+",
    allergies: "Aucune", medicalHistory: "Hypertension artérielle",
  });

  const patientsList = [
    { id:"P101", name:"Sarah Benali",  age:49, sex:"Femme", lastAnalysis:"15-03-2025" },
    { id:"P102", name:"Mohamed Amine",    age:62, sex:"Homme", lastAnalysis:"18-03-2025" },
    { id:"P103", name:"Maroua Djili",  age:23, sex:"Femme", lastAnalysis:"15-03-2025" },
  ];

  const filteredPatients = patientsList.filter(p =>
    p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
    p.id.toLowerCase().includes(patientSearch.toLowerCase())
  );

  const steps = [
    { label:"PATIENT" }, { label:"CT SCAN" }, { label:"RAPPORT" }
  ];

  useEffect(() => {
    if (analysisResultCt)   { setActiveStep(2); return; }
    if (selectedCtFile)     { setActiveStep(1); return; }
    setActiveStep(0);
  }, [selectedPatient, selectedCtFile, analysisResultCt]);

  // ── Upload CT ZIP ────────────────────────────────────────────────────────
  const handleCtUpload = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setSelectedCtFile(f);
    setCtZipName(f.name);
    setCtSlices([]);
    setAnalysisResultCt(null);
    setSavedSlices([]);

    if (f.name.endsWith(".zip")) {
      setCtLoading(true);
      try {
        const slices = await extractImagesFromZip(f);
        if (slices.length === 0) {
          alert("Aucune image trouvée dans ce ZIP (formats : JPG, PNG, BMP, TIFF, WebP).");
        } else {
          setCtSlices(slices);
        }
      } catch (err) {
        alert("Erreur extraction ZIP : " + err.message);
      } finally {
        setCtLoading(false);
      }
    } else {
      setCtSlices([{ name: f.name, url: URL.createObjectURL(f) }]);
    }
    e.target.value = "";
  };

  const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };

  const handleCtDrop = async (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (!f) return;
    const fakeEvent = { target: { files: [f], value: "" } };
    await handleCtUpload(fakeEvent);
  };

  const deleteCt = () => {
    ctSlices.forEach(slice => URL.revokeObjectURL(slice.url));
    savedSlices.forEach(slice => URL.revokeObjectURL(slice.url));
    setSelectedCtFile(null);
    setCtZipName(null);
    setCtSlices([]);
    setAnalysisResultCt(null);
    setSavedSlices([]);
  };

  const selectPatient = (p) => { setSelectedPatient({ ...p }); setIsPatientModalOpen(false); setPatientSearch(""); };

  // ── Lancer analyse ────────────────────────────────────────────────────────
  const startAnalysis = () => {
    if (!selectedCtFile) { alert("Veuillez importer un CT scan avant de lancer l'analyse"); return; }
    setIsAnalyzing(true);
    setIsAnalysisModalOpen(true);
    setModalSlices([...ctSlices]);

    setTimeout(() => {
      const now = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
      const result = {
        imageType: "ct",
        confidence: 93,
        malignancy: 85,
        noduleSize: "12.5 mm",
        volume: "1027 mm³",
        location: "LSD - S1",
        interpretation: "Nodule malin détecté avec un score de malignité de 85 %.",
        lastUpdate: now
      };
      setTempAnalysisResult(result);
      setIsAnalyzing(false);
    }, 2800);
  };

  const saveAnalysis = () => {
    if (!tempAnalysisResult) return;
    setAnalysisResultCt(tempAnalysisResult);
    setSavedSlices(ctSlices);
    setIsAnalysisModalOpen(false);
    setTempAnalysisResult(null);
    setModalSlices([]);
  };

  const resetAll = () => {
    ctSlices.forEach(slice => URL.revokeObjectURL(slice.url));
    savedSlices.forEach(slice => URL.revokeObjectURL(slice.url));
    setSelectedCtFile(null);
    setCtZipName(null);
    setCtSlices([]);
    setAnalysisResultCt(null);
    setTempAnalysisResult(null);
    setClinicalNotes("");
    setSavedSlices([]);
    setModalSlices([]);
  };

  const openFullscreen  = (url) => { setFullscreenImage(url); setIsImageFullscreen(true); };
  const closeFullscreen = ()    => { setIsImageFullscreen(false); setFullscreenImage(null); };
  const imagingDataValid = !!selectedCtFile;

  return (
    <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-3 font-['Inter',system-ui]">
      {/* Header responsive */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <div className="flex gap-1.5">
          <button onClick={() => setIsHistoryModalOpen(true)}
            className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-medium text-slate-600 hover:bg-gray-50">
            <History size={12} /> <span className="hidden xs:inline">Historique</span>
          </button>
          <button onClick={resetAll}
            className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 bg-[#151FB7] rounded-lg text-white text-[10px] font-medium hover:bg-[#1118BB] transition">
            <Plus size={12} /> <span className="hidden xs:inline">Nouvelle analyse</span>
          </button>
        </div>
      </div>

      {/* Layout principal : colonnes empilées sur mobile, côte à côte sur desktop */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* COLONNE GAUCHE (fiche patient, upload, checklist) */}
        <div className="w-full lg:w-[320px] space-y-3">
          {/* Patient card */}
          <div className="bg-white rounded-xl p-2.5 border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-1.5">
              <p className="text-[8px] font-semibold text-gray-500 tracking-wide">PATIENT SÉLECTIONNÉ</p>
              <button onClick={() => setIsPatientModalOpen(true)}
                className="w-5 h-5 rounded bg-blue-50 flex items-center justify-center hover:bg-blue-100 border-0 p-0">
                <svg width="11" height="11" fill="none" stroke="#151FB7" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </button>
            </div>
            <div onClick={() => setIsPatientModalOpen(true)}
              className="bg-gray-50 rounded-lg p-2 mb-2 cursor-pointer border border-transparent hover:border-blue-400 transition-colors">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-bold text-[#151FB7]">{selectedPatient.name}</h2>
                <span className="bg-blue-100 text-[#151FB7] text-[8px] px-1.5 py-0.5 rounded-full font-semibold">SÉLECTIONNÉ</span>
              </div>
              <span className="text-[9px] text-gray-500">ID-{selectedPatient.id}</span>
            </div>
            <div className="flex gap-1.5">
              <div className="flex-1 bg-gray-50 rounded-lg p-1.5 border border-gray-200">
                <p className="text-[8px] text-gray-400 font-semibold">ÂGE</p>
                <p className="font-semibold text-xs">{selectedPatient.age} ans</p>
                <p className="text-[8px] text-gray-400">SEXE : {selectedPatient.sex}</p>
              </div>
              <div className="flex-1 bg-gray-50 rounded-lg p-1.5 border border-gray-200">
                <p className="text-[8px] text-gray-400 font-semibold">DERNIÈRE ANALYSE</p>
                <p className="text-[10px] font-semibold">{selectedPatient.lastAnalysis}</p>
              </div>
            </div>
          </div>

          {/* Import CT Scan */}
          <div className="bg-white rounded-xl p-2.5 border border-gray-200">
            <div className="flex items-center gap-1.5 mb-2">
              <Upload size={13} className="text-[#151FB7]" />
              <h3 className="text-[10px] font-semibold text-slate-700">IMPORT CT SCAN</h3>
              {selectedCtFile && (
                <button onClick={deleteCt} className="ml-auto p-1 text-gray-400 hover:text-red-500"><X size={12} /></button>
              )}
            </div>
            {!selectedCtFile ? (
              <div onDragOver={handleDragOver} onDrop={handleCtDrop}
                onClick={() => document.getElementById("ctInput").click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-3 text-center cursor-pointer hover:border-[#151FB7] hover:bg-blue-50 transition-all">
                <ScanLine size={20} className="mx-auto text-gray-400 mb-1" />
                <p className="text-[9px] text-slate-600">Glisser votre ZIP ici</p>
                <p className="text-[8px] text-gray-400 mt-0.5">ex : scan_ct_77.zip</p>
              </div>
            ) : ctLoading ? (
              <div className="flex flex-col items-center justify-center py-6 gap-2">
                <div className="w-6 h-6 border-2 border-[#151FB7] border-t-transparent rounded-full animate-spin" />
                <p className="text-[9px] text-gray-500">Extraction des slices...</p>
              </div>
            ) : ctSlices.length > 0 ? (
              <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-medium text-slate-800 truncate">{ctZipName}</p>
                  <p className="text-[9px] text-slate-500">{ctSlices.length} slices extraites</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 text-[9px] text-gray-400">Aucune image trouvée dans le ZIP</div>
            )}
            <input id="ctInput" type="file" accept=".zip,image/*,.dcm" className="hidden" onChange={handleCtUpload} />
          </div>

          {/* Checklist + Lancer */}
          <div className="bg-white rounded-xl p-2.5 border border-gray-200">
            <h3 className="text-[10px] font-semibold mb-2 text-slate-700">Checklist</h3>
            <div className="space-y-1.5 mb-3">
              <div className="flex items-center gap-1.5 text-[10px]">
                <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
                <span>Données patient validées</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                {imagingDataValid
                  ? <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
                  : <Circle size={12} className="text-gray-300 flex-shrink-0" />}
                <span>CT scan synchronisé</span>
              </div>
              {ctSlices.length > 0 && (
                <div className="flex items-center gap-1.5 text-[10px]">
                  <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
                  <span>{ctSlices.length} slices CT chargées</span>
                </div>
              )}
            </div>
            <button onClick={startAnalysis} disabled={isAnalyzing || !imagingDataValid || ctLoading}
              className="w-full py-2 bg-[#151FB7] text-white text-[10px] font-semibold rounded-lg disabled:opacity-50 flex items-center justify-center gap-1.5 hover:bg-[#1118BB] transition">
              {isAnalyzing
                ? <><Activity size={11} className="animate-pulse" /> Analyse en cours...</>
                : "Lancer Analyse IA"}
            </button>
          </div>
        </div>

        {/* COLONNE DROITE - Résultats */}
        <div className="flex-1 min-w-[280px] space-y-3">
          {/* En-tête résultats */}
          <div className="bg-white rounded-xl p-3 border border-gray-200">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">Résultats d'analyse</h3>
                <p className="text-[9px] text-gray-400">
                  Dernière mise à jour : {analysisResultCt?.lastUpdate || "En attente"}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 rounded-lg text-gray-700 text-[9px] font-medium hover:bg-gray-200">
                  <Download size={11} /> Exporter
                </button>
                <button className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 rounded-lg text-gray-700 text-[9px] font-medium hover:bg-gray-200">
                  <Share2 size={11} /> Partager
                </button>
              </div>
            </div>
          </div>

          {/* Steps (indicateur) */}
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-semibold transition-all ${i <= activeStep ? "bg-[#151FB7] text-white shadow-md" : "bg-gray-100 text-gray-400 border-2 border-gray-200"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <p className={`text-[7px] sm:text-[8px] font-medium mt-1 whitespace-nowrap ${i <= activeStep ? "text-[#151FB7]" : "text-gray-400"}`}>{step.label}</p>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-[2px] mx-1 sm:mx-2 relative" style={{ marginBottom: "18px" }}>
                      <div className={`absolute inset-0 h-full rounded-full transition-all duration-300 ${i < activeStep ? "bg-[#151FB7]" : "bg-gray-200"}`} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Résultat CT Scan */}
          <div className="bg-white rounded-xl p-2.5 border border-gray-200">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-semibold text-slate-900 text-xs">CT SCAN</h4>
                <p className="text-[8px] text-gray-400">Caractérisation du nodule</p>
              </div>
              {analysisResultCt && <span className="text-sm font-bold text-[#151FB7]">{analysisResultCt.confidence}%</span>}
            </div>
            {savedSlices.length > 0 ? (
              <CtSliceViewer slices={savedSlices} height="h-48 sm:h-56 md:h-64 lg:h-72" onFullscreen={openFullscreen} />
            ) : (
              <>
                <div className="rounded-lg w-full mb-2 bg-gray-900 flex items-center justify-center" style={{ height: "200px" }}>
                  <ScanLine size={40} className="text-gray-600" />
                </div>
                <p className="text-[8px] text-gray-500 text-center mb-2">En attente d'analyse</p>
              </>
            )}
            {analysisResultCt ? (
              <div className="bg-red-50 rounded-lg p-2 border border-red-200 mt-2">
                <p className="text-[8px] font-semibold text-red-700 mb-1.5">RÉSULTAT CT</p>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  <div><p className="text-[7px] text-red-500">Taille</p><p className="text-[8px] font-semibold text-red-800">{analysisResultCt.noduleSize}</p></div>
                  <div><p className="text-[7px] text-red-500">Volume</p><p className="text-[8px] font-semibold text-red-800">{analysisResultCt.volume}</p></div>
                  <div><p className="text-[7px] text-red-500">Malignité</p><p className="text-[8px] font-semibold text-red-800">{analysisResultCt.malignancy}%</p></div>
                  <div><p className="text-[7px] text-red-500">Localisation</p><p className="text-[8px] font-semibold text-red-800">{analysisResultCt.location}</p></div>
                </div>
                <p className="text-[8px] font-semibold text-red-800 mt-1">{analysisResultCt.interpretation}</p>
              </div>
            ) : !savedSlices.length && (
              <div className="bg-gray-50 rounded-lg p-2 border border-gray-100 text-center text-[8px] text-gray-400">Aucune analyse CT</div>
            )}
          </div>

          {/* Observations cliniques */}
          <div className="bg-white rounded-xl p-2.5 border border-gray-200">
            <div className="flex items-center gap-1.5 mb-2">
              <FileText size={14} className="text-[#151FB7]" />
              <h3 className="text-[10px] font-semibold text-slate-900">Observations cliniques</h3>
            </div>
            <textarea value={clinicalNotes} onChange={e => setClinicalNotes(e.target.value)}
              placeholder="Ajouter des observations médicales..."
              className="w-full h-24 p-2 border border-gray-200 rounded-lg text-[10px] resize-none outline-none focus:border-[#151FB7] transition-colors"
              style={{ fontFamily: "inherit" }} />
          </div>
        </div>
      </div>

      {/* MODAL ANALYSE (responsive) */}
      {isAnalysisModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[998]" onClick={() => !isAnalyzing && setIsAnalysisModalOpen(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-[1200px] h-[95vh] bg-white shadow-2xl z-[999] overflow-hidden flex flex-col rounded-2xl">
            <div className="px-4 sm:px-5 py-3 border-b border-gray-200 bg-white flex-shrink-0 flex justify-between items-center flex-wrap gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-gray-900">Résultat de l'analyse</h2>
                <p className="text-[9px] sm:text-[10px] text-gray-500 mt-0.5">{selectedPatient.name} • ID-{selectedPatient.id}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setIsAnalysisModalOpen(false)}
                  className="px-2 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-medium border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Fermer</button>
                {!isAnalyzing && tempAnalysisResult && (
                  <button onClick={saveAnalysis}
                    className="px-2 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-medium bg-[#151FB7] text-white rounded-lg hover:bg-[#1118BB] transition-all flex items-center gap-1.5">
                    <CheckCircle size={12} /> Enregistrer
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="relative w-14 h-14 mb-4">
                    <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
                    <div className="absolute inset-0 border-4 border-[#151FB7] rounded-full animate-spin" style={{ borderTopColor: "transparent" }} />
                    <div className="absolute inset-0 flex items-center justify-center"><Activity size={24} className="text-[#151FB7]" /></div>
                  </div>
                  <p className="text-sm text-gray-700 font-medium">Analyse du CT scan en cours...</p>
                  <p className="text-[11px] text-gray-400 mt-1">Veuillez patienter quelques instants</p>
                  <div className="mt-6 w-full max-w-md space-y-2">
                    {[["Prétraitement des slices", true], ["Segmentation des nodules", true], ["Classification IA", false]].map(([label, done]) => (
                      <div key={label} className="flex justify-between text-[11px]">
                        <span className="text-gray-500">{label}</span>
                        <span className={done ? "text-green-500 font-medium" : "text-[#151FB7] font-medium animate-pulse"}>
                          {done ? "Terminé" : "En cours..."}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : tempAnalysisResult && (
                <div className="space-y-4">
                  {modalSlices.length > 0 && (
                    <div className="bg-gray-900 rounded-xl p-2 sm:p-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[9px] sm:text-[10px] font-semibold text-white">
                          Slices CT — {modalSlices.length} images • {ctZipName}
                        </p>
                      </div>
                      <CtSliceViewer slices={modalSlices} height="h-64 sm:h-80" onFullscreen={openFullscreen} />
                    </div>
                  )}
                  <div className="bg-red-50 rounded-xl p-3 border border-red-200">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle size={16} className="text-red-600" />
                      <h3 className="text-xs font-semibold text-red-800">Résultat CT – Caractérisation du nodule</h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-3">
                      {[
                        ["LOCALISATION", tempAnalysisResult.location],
                        ["TAILLE", tempAnalysisResult.noduleSize],
                        ["MALIGNITÉ", `${tempAnalysisResult.malignancy}%`],
                        ["VOLUME", tempAnalysisResult.volume],
                      ].map(([k, v]) => (
                        <div key={k} className="bg-white rounded-lg p-2 border border-red-100">
                          <p className="text-[8px] sm:text-[9px] text-red-500 font-medium">{k}</p>
                          <p className="text-xs sm:text-sm font-bold text-red-900">{v}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] sm:text-[11px] text-red-800 font-medium">{tempAnalysisResult.interpretation}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                    <h3 className="text-[10px] font-semibold text-gray-700 mb-2">Informations patient</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[["Nom", selectedPatient.name], ["ID", selectedPatient.id], ["Âge", `${selectedPatient.age} ans`], ["Sexe", selectedPatient.sex]].map(([k, v]) => (
                        <div key={k}>
                          <p className="text-[8px] sm:text-[9px] text-gray-400">{k}</p>
                          <p className="text-[10px] sm:text-[11px] font-medium text-gray-800 truncate">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!isAnalyzing && tempAnalysisResult && (
              <div className="px-4 sm:px-5 py-3 border-t border-gray-200 bg-gray-50 flex-shrink-0 flex justify-end gap-2">
                <button onClick={() => setIsAnalysisModalOpen(false)}
                  className="px-3 sm:px-4 py-2 text-[10px] sm:text-[11px] font-medium border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Annuler</button>
                <button onClick={saveAnalysis}
                  className="px-3 sm:px-4 py-2 text-[10px] sm:text-[11px] font-medium bg-[#151FB7] text-white rounded-lg hover:bg-[#1118BB] transition-all flex items-center gap-1.5">
                  <CheckCircle size={12} /> Enregistrer l'analyse
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* FULLSCREEN image */}
      {isImageFullscreen && fullscreenImage && (
        <div className="fixed inset-0 bg-black/95 z-[2000] flex items-center justify-center" onClick={closeFullscreen}>
          <button onClick={closeFullscreen} className="absolute top-5 right-5 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"><X size={24} /></button>
          <button onClick={closeFullscreen} className="absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white text-sm">Fermer</button>
          <img src={fullscreenImage} alt="Vue agrandie"
            style={{ maxWidth: "95vw", maxHeight: "95vh", objectFit: "contain" }}
            className="rounded-lg" onClick={e => e.stopPropagation()} />
        </div>
      )}

      {/* MODAL PATIENT (responsive) */}
      {isPatientModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[998]" onClick={() => { setIsPatientModalOpen(false); setPatientSearch(""); }} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[420px] bg-white rounded-2xl shadow-2xl z-[999] overflow-hidden flex flex-col max-h-[80vh]">
            <div className="px-4 pt-4 pb-3 border-b border-gray-100 flex-shrink-0">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Sélectionner un patient</h3>
                  <p className="text-[9px] text-gray-400 mt-0.5">{patientsList.length} patients</p>
                </div>
                <button onClick={() => { setIsPatientModalOpen(false); setPatientSearch(""); }}
                  className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"><X size={15} /></button>
              </div>
              <div className="relative">
                <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Rechercher par nom ou ID..." value={patientSearch}
                  onChange={e => setPatientSearch(e.target.value)} autoFocus
                  className="w-full pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[11px] outline-none focus:border-[#151FB7] focus:bg-white" />
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              {filteredPatients.length === 0
                ? <div className="py-10 text-center text-[11px] text-gray-400">Aucun patient trouvé</div>
                : filteredPatients.map(patient => {
                  const isActive = selectedPatient.id === patient.id;
                  return (
                    <div key={patient.id} onClick={() => selectPatient(patient)}
                      className={`px-4 py-3 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0 ${isActive ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${isActive ? "bg-blue-100 text-[#151FB7]" : "bg-gray-100 text-gray-500"}`}>
                          {patient.name.split(" ").slice(0,2).map(n=>n[0]).join("")}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className={`text-xs font-semibold truncate ${isActive ? "text-[#151FB7]" : "text-slate-800"}`}>{patient.name}</p>
                            {isActive && <span className="text-[8px] font-semibold bg-blue-100 text-[#151FB7] px-1.5 py-0.5 rounded-full">ACTIF</span>}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-[9px] text-gray-400 font-mono">ID-{patient.id}</span>
                            <span className="text-gray-300 text-[9px]">·</span>
                            <span className="text-[9px] text-gray-400">{patient.age} ans · {patient.sex}</span>
                          </div>
                        </div>
                        <ChevronRight size={13} className={isActive ? "text-[#151FB7]" : "text-gray-300"} />
                      </div>
                    </div>
                  );
                })}
            </div>
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              <p className="text-[9px] text-gray-400">{filteredPatients.length} résultat{filteredPatients.length !== 1 ? "s" : ""}</p>
              <button onClick={() => { setIsPatientModalOpen(false); setPatientSearch(""); }}
                className="px-3 py-1.5 text-[10px] font-medium border border-gray-200 rounded-lg text-gray-600 bg-white hover:bg-gray-100">Annuler</button>
            </div>
          </div>
        </>
      )}

      {/* MODAL HISTORIQUE (responsive) */}
      {isHistoryModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[998]" onClick={() => setIsHistoryModalOpen(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[450px] bg-white rounded-2xl shadow-2xl z-[999] overflow-hidden">
            <div className="p-3 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-sm text-slate-900">Historique des analyses</h3>
                <p className="text-[9px] text-gray-400 mt-0.5">{selectedPatient.name}</p>
              </div>
              <button onClick={() => setIsHistoryModalOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"><X size={15} /></button>
            </div>
            <div className="p-4 max-h-[400px] overflow-y-auto">
              {analysisResultCt ? (
                <div className="space-y-2">
                  <div className="p-3 bg-red-50 rounded-xl border border-red-100">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-sm text-slate-800">CT Scan – {analysisResultCt.lastUpdate}</p>
                        <p className="text-[9px] text-gray-400 mt-0.5">Caractérisation • {savedSlices.length} slices</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-red-600">Malignité : {analysisResultCt.malignancy}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-center text-gray-500 text-sm py-8">Aucun historique disponible</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}