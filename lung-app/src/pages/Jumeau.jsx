import { useState, useRef } from 'react';
import {
  Upload, CheckCircle, X, ScanLine, Activity,
  ChevronRight, ChevronLeft, AlertTriangle, Plus,
  FileArchive, Folder, Play, Box
} from 'lucide-react';
import NoduleViewer3D from '../components/NoduleViewer3D';

const API_BASE_URL = 'http://localhost:8000/api';
const MEDIA_BASE_URL = 'http://localhost:8000';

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

function getImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  if (path.startsWith('/media/')) return `${MEDIA_BASE_URL}${path}`;
  return `${MEDIA_BASE_URL}/media/${path.replace(/^\/+/, '')}`;
}

export default function Jumeau() {
  const [ctSourceName, setCtSourceName] = useState(null);
  const [ctFile, setCtFile] = useState(null);
  const [segmentationResult, setSegmentationResult] = useState(null);
  const [isSegmenting, setIsSegmenting] = useState(false);
  const [segmentationError, setSegmentationError] = useState(null);
  const [progress, setProgress] = useState(0);
  const [currentNoduleIndex, setCurrentNoduleIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  const [show3DView, setShow3DView] = useState(true);

  const zipInputRef = useRef(null);
  const dcmInputRef = useRef(null);

  const handleZipUpload = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    resetState();
    setCtFile(f);
    setCtSourceName(f.name);
    e.target.value = "";
  };

  const handleDcmUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    resetState();

    try {
      const JSZip = await loadJSZip();
      const zip = new JSZip();
      files.forEach(f => zip.file(f.name, f));
      const blob = await zip.generateAsync({ type: "blob" });
      const zipFile = new File([blob], "dicom_scan.zip", { type: "application/zip" });
      setCtFile(zipFile);
      setCtSourceName(`${files.length} fichiers DICOM`);
    } catch (err) {
      console.error("Erreur création ZIP:", err);
      alert("Erreur lors de la création du ZIP : " + err.message);
    }
    e.target.value = "";
  };

  const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files.length === 1 && files[0].name.toLowerCase().endsWith(".zip")) {
      resetState();
      setCtFile(files[0]);
      setCtSourceName(files[0].name);
    } else if (files.length > 0) {
      const dcmFiles = Array.from(files).filter(f =>
        f.name.toLowerCase().endsWith('.dcm') || !f.name.includes('.')
      );
      if (dcmFiles.length > 0) {
        try {
          const JSZip = await loadJSZip();
          const zip = new JSZip();
          dcmFiles.forEach(f => zip.file(f.name, f));
          const blob = await zip.generateAsync({ type: "blob" });
          const zipFile = new File([blob], "dicom_scan.zip", { type: "application/zip" });
          setCtFile(zipFile);
          setCtSourceName(`${dcmFiles.length} fichiers DICOM`);
          resetState();
        } catch (err) {
          alert("Erreur création ZIP : " + err.message);
        }
      }
    }
  };

  const resetState = () => {
    setSegmentationResult(null);
    setSegmentationError(null);
    setCurrentNoduleIndex(0);
    setProgress(0);
    setImageErrors({});
  };

  const deleteCt = () => {
    setCtFile(null);
    setCtSourceName(null);
    resetState();
  };

  const resetAll = () => {
    deleteCt();
  };

  const startSegmentation = async () => {
    if (!ctFile) {
      alert("Veuillez importer un scan DICOM");
      return;
    }
    setIsSegmenting(true);
    resetState();

    const progressInterval = setInterval(() => {
      setProgress(p => Math.min(p + Math.random() * 8, 95));
    }, 500);

    try {
      const formData = new FormData();
      formData.append('dicom_file', ctFile);

      console.log(`Envoi du fichier : ${ctFile.name} (filtrage score >= 90%)`);
      const response = await fetch(`${API_BASE_URL}/segment/`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      if (!data.success) {
        throw new Error(data.error || "Erreur inconnue du backend");
      }

      if (data.total === 0) {
        setSegmentationError(data.message || "Aucun nodule avec score >= 90% détecté");
        setIsSegmenting(false);
        return;
      }

      console.log(`Résultats reçus : ${data.total} nodules (score >= 90%)`);
      setSegmentationResult({
        nodules: data.nodules,
        total: data.total,
        jobId: data.job_id,
        duration: data.duree,
        minScore: 0.9,  // Forcé à 90%
      });
    } catch (err) {
      console.error("Erreur segmentation :", err);
      clearInterval(progressInterval);
      setSegmentationError(err.message);
    } finally {
      setIsSegmenting(false);
    }
  };

  const hasData = ctFile !== null;

  const handleImageError = (noduleId, type) => {
    console.warn(`Image non chargée: nodule ${noduleId}, type ${type}`);
    setImageErrors(prev => ({ ...prev, [`${noduleId}-${type}`]: true }));
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-3 font-['Inter',system-ui]">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Segmentation 3D</h1>
          
        </div>
        {hasData && (
          <button onClick={resetAll}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#151FB7] rounded-lg text-white text-[10px] font-medium hover:bg-[#1118BB] transition">
            <Plus size={12} /> Nouvelle analyse
          </button>
        )}
      </div>

      {/* Zone d'import */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 mb-3">
        <div className="flex items-center gap-1.5 mb-3">
          <Upload size={14} className="text-[#151FB7]" />
          <h3 className="text-[11px] font-semibold text-slate-700">IMPORT CT SCAN</h3>
          {hasData && (
            <button onClick={deleteCt} className="ml-auto p-1 text-gray-400 hover:text-red-500"><X size={14} /></button>
          )}
        </div>

        {!hasData ? (
          <div onDragOver={handleDragOver} onDrop={handleDrop}
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#151FB7] hover:bg-blue-50 transition-all">
            <ScanLine size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-[12px] font-medium text-slate-700 mb-1">Glissez un scan DICOM ici</p>
            <p className="text-[10px] text-gray-400 mb-3">Formats : .dcm, .zip</p>
            
            
            <div className="flex gap-2 justify-center">
              <button onClick={() => zipInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-medium text-slate-700 hover:bg-gray-50">
                <FileArchive size={12} /> ZIP
              </button>
              <button onClick={() => dcmInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-[10px] font-medium text-slate-700 hover:bg-gray-50">
                <Folder size={12} /> DICOM
              </button>
            </div>
            <input ref={zipInputRef} type="file" accept=".zip" className="hidden" onChange={handleZipUpload} />
            <input ref={dcmInputRef} type="file" accept=".dcm" multiple className="hidden" onChange={handleDcmUpload} />
          </div>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-medium text-slate-800 truncate">{ctSourceName}</p>
              
            </div>
            <button onClick={startSegmentation} disabled={isSegmenting}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#151FB7] text-white text-[11px] font-semibold rounded-lg disabled:opacity-50 hover:bg-[#1118BB] transition flex-shrink-0">
              {isSegmenting ? <><Activity size={13} className="animate-pulse" /> Analyse...</> : <><Play size={13} /> Lancer</>}
            </button>
          </div>
        )}
      </div>

      {/* Affichage des résultats */}
      {hasData && (
        <div className="space-y-4">
          {isSegmenting && (
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex flex-col items-center justify-center py-6 gap-3">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
                  <div className="absolute inset-0 border-4 border-[#151FB7] rounded-full animate-spin" style={{ borderTopColor: "transparent" }} />
                </div>
                <p className="text-[12px] text-gray-700 font-medium">Analyse en cours...</p>
                
                <div className="w-full max-w-[300px] h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#151FB7] transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          )}

          {segmentationError && !isSegmenting && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
              <AlertTriangle size={20} className="text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800">{segmentationError}</p>
            </div>
          )}

          {segmentationResult && !isSegmenting && (
            <div className="space-y-4">
              {/* Info sur le filtrage */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center gap-3">
                <CheckCircle size={18} className="text-blue-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900">
                    {segmentationResult.total} nodule{segmentationResult.total > 1 ? 's' : ''} détecté{segmentationResult.total > 1 ? 's' : ''}  
                  </p>
                </div>
              </div>

              {/* Sélecteur de nodules */}
              {segmentationResult.nodules.length > 1 && (
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-slate-700">
                      Nodules ({segmentationResult.nodules.length})
                    </h3>
                    <div className="flex gap-2">
                      <button onClick={() => setCurrentNoduleIndex(i => Math.max(0, i - 1))}
                        disabled={currentNoduleIndex === 0}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 disabled:opacity-30 rounded text-sm">
                        <ChevronLeft size={16} />
                      </button>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded text-sm font-medium">
                        {currentNoduleIndex + 1} / {segmentationResult.nodules.length}
                      </span>
                      <button onClick={() => setCurrentNoduleIndex(i => Math.min(segmentationResult.nodules.length - 1, i + 1))}
                        disabled={currentNoduleIndex === segmentationResult.nodules.length - 1}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 disabled:opacity-30 rounded text-sm">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {segmentationResult.nodules.map((nodule, idx) => {
                      const thumbUrl = getImageUrl(nodule.ct_url);
                      return (
                        <button key={nodule.nodule_id}
                          onClick={() => setCurrentNoduleIndex(idx)}
                          className={`flex-shrink-0 p-2 rounded-lg border-2 transition ${
                            idx === currentNoduleIndex ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                          }`}>
                          <img src={thumbUrl}
                            alt={`Nodule ${nodule.nodule_id}`}
                            className="w-24 h-24 object-contain rounded"
                            onError={() => handleImageError(nodule.nodule_id, 'thumb')}
                          />
                          <p className="text-[10px] text-center mt-1 text-slate-600">Nodule {nodule.nodule_id}</p>
                          <p className="text-[9px] text-center text-green-600 font-semibold">
                            {(nodule.rpn_score * 100).toFixed(0)}%
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Contenu du nodule courant */}
              {segmentationResult.nodules[currentNoduleIndex] && (() => {
                const nodule = segmentationResult.nodules[currentNoduleIndex];
                const ctUrl = getImageUrl(nodule.ct_url);
                const maskUrl = getImageUrl(nodule.mask_image_url);
                const contourUrl = getImageUrl(nodule.contour_url);
                const meshUrl = nodule.mesh_url ? getImageUrl(nodule.mesh_url) : null;
                const ctError = imageErrors[`${nodule.nodule_id}-ct`];
                const maskError = imageErrors[`${nodule.nodule_id}-mask`];
                const contourError = imageErrors[`${nodule.nodule_id}-contour`];

                return (
                  <>
                    {/* Toggle 2D/3D */}
                    <div className="bg-white rounded-xl p-3 border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Box size={16} className="text-[#151FB7]" />
                          <h4 className="text-sm font-semibold text-slate-700">Mode d'affichage</h4>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setShow3DView(false)}
                            className={`px-4 py-1.5 rounded text-xs font-medium transition ${
                              !show3DView ? 'bg-[#151FB7] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            2D (Coupes)
                          </button>
                          <button
                            onClick={() => setShow3DView(true)}
                            className={`px-4 py-1.5 rounded text-xs font-medium transition ${
                              show3DView ? 'bg-[#151FB7] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            3D (Modèle)
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Mode 3D */}
                    {show3DView && meshUrl && (
                      <NoduleViewer3D meshUrl={meshUrl} noduleInfo={nodule} />
                    )}
                    
                    {show3DView && !meshUrl && (
                      <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
                        <Box size={40} className="mx-auto text-gray-300 mb-3" />
                        <p className="text-sm text-gray-600">Modèle 3D non disponible pour ce nodule</p>
                      </div>
                    )}

                    {/* Mode 2D - Coupes */}
                    {!show3DView && (
                      <div className="bg-white rounded-xl p-4 border border-gray-200">
                        <h4 className="text-sm font-semibold text-slate-700 mb-4">
                          Nodule {nodule.nodule_id} — Coupes 2D
                        </h4>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-slate-400" />
                              <h5 className="text-sm font-medium text-slate-700">CT crop</h5>
                            </div>
                            <div className="aspect-square bg-black rounded-lg overflow-hidden border-2 border-slate-300 flex items-center justify-center">
                              {!ctError ? (
                                <img src={ctUrl} alt="CT" className="w-full h-full object-contain" onError={() => handleImageError(nodule.nodule_id, 'ct')} />
                              ) : (
                                <span className="text-white text-xs">Image non disponible</span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-white border border-gray-300" />
                              <h5 className="text-sm font-medium text-slate-700">Masque</h5>
                            </div>
                            <div className="aspect-square bg-black rounded-lg overflow-hidden border-2 border-white flex items-center justify-center">
                              {!maskError ? (
                                <img src={maskUrl} alt="Masque" className="w-full h-full object-contain" onError={() => handleImageError(nodule.nodule_id, 'mask')} />
                              ) : (
                                <span className="text-white text-xs">Image non disponible</span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-green-500" />
                              <h5 className="text-sm font-medium text-slate-700">CT + contour</h5>
                            </div>
                            <div className="aspect-square bg-black rounded-lg overflow-hidden border-2 border-green-600 flex items-center justify-center">
                              {!contourError ? (
                                <img src={contourUrl} alt="Contour" className="w-full h-full object-contain" onError={() => handleImageError(nodule.nodule_id, 'contour')} />
                              ) : (
                                <span className="text-white text-xs">Image non disponible</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Caractéristiques */}
                    <div className="bg-white rounded-xl p-4 border border-gray-200">
                      <h4 className="text-sm font-semibold text-slate-700 mb-3">
                        Caractéristiques
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-[10px] text-slate-500 mb-1">Diamètre</p>
                          <p className="text-lg font-bold text-green-600">{nodule.diam_seg.toFixed(1)} mm</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-[10px] text-slate-500 mb-1">Volume</p>
                          <p className="text-lg font-bold text-orange-600">{nodule.volume_mm3} mm³</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-[10px] text-slate-500 mb-1">Voxels</p>
                          <p className="text-lg font-bold text-red-600">{nodule.n_voxels}</p>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <p className="text-[10px] text-slate-500 mb-1">Score</p>
                          <p className="text-lg font-bold text-blue-600">{(nodule.rpn_score * 100).toFixed(0)}%</p>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}

              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                <p className="text-[10px] text-slate-500 text-center">
                  Job: {segmentationResult.jobId} • Durée: {segmentationResult.duration}s • 
                  Score min: 90%
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}