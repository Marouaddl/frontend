// pages/Rapports.jsx - Version responsive
import { useRef } from 'react';
import {
  Printer,
  Share2,
  Download,
  Activity,
  MapPin,
  ClipboardList,
  ScanLine,
  ArrowLeft,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

export default function Rapports() {
  const reportRef = useRef(null);

  const report = {
    id: 'P102',
    patient: {
      nom: 'Sarah Benali',
      id: '#Pulmo-X-294-08',
      sexe: 'F',
      age: 49,
      datePremierExamen: '21/03/2023',
      dateDernierExamen: '21/07/2026',
    },
    situationActuelle: {
      description: 'Nodule solide de 12 mm identifié dans le lobe supérieur droit (RUL).',
      morphologie: 'Morphologie : Contours spiculés, cinétique de croissance rapide confirmée par comparaison aux clichés précédents.',
      maligniteIA: 89,
    },
    radiographie: {
      date: '12/08/2023',
      resultat: 'Suspect',
      description:
        'La projection frontale révèle une opacité focale de 12mm dans le champ pulmonaire supérieur gauche. Les contours sont irréguliers, suggérant un processus infiltrant. Pas de lymphadénopathie hilaire évidente en 2D.',
    },
    ctScan: {
      date: '12/08/2023',
      nodules: [
        { id: '#001', localisation: 'dans la cote gauche', taille: '4.2mm', malignite: 92 },
        { id: '#002', localisation: 'dans la cote gauche', taille: '4.2mm', malignite: 52 },
        { id: '#003', localisation: 'dans la cote gauche', taille: '4.2mm', malignite: 12 },
      ],
    },
    hopital: {
      nom: 'CHU Sidi bel Abbès',
      service: 'Service de Radiologie',
      adresse: 'Sidi bel Abbès, Algérie',
      telephone: '+213 (0) 48 12 34 56',
    },
    syntheseClinique: {
      description:
        "Mise en évidence d'un nodule pulmonaire solide de 8.3 mm au niveau de l'apex du lobe supérieur droit. Les caractéristiques morphologiques (contours spiculés) et la cinétique de croissance rapide (VDT < 100 jours) calculée par le module Pulmo-X Twin classent cette lésion en Lung-RADS 4B.",
      recommandation:
        'Suspicion élevée de néoplasie bronchopulmonaire primitive. Une confrontation histologique par biopsie guidée ou une exérèse chirurgicale à visée diagnostique est impérativement recommandée après discussion en RCP.',
      parcoursPatient:
        "Suivi initié en Octobre 2023 suite à un dépistage systématique révélant une opacité suspecte. Le patient présente un profil à risque élevé (64 ans, 30 paquets-années). Le parcours a inclus une radiographie initiale suivie d'une surveillance scanographique rapprochée.",
    },
  };

  const getMaligniteStyle = (pct) => {
    if (pct >= 70) return 'bg-red-50 text-red-600 border border-red-200';
    if (pct >= 40) return 'bg-amber-50 text-amber-600 border border-amber-200';
    return 'bg-green-50 text-green-600 border border-green-200';
  };

  const downloadPDF = async () => {
    if (!reportRef.current) {
      console.error("Référence non trouvée");
      alert("Impossible de générer le PDF : contenu non trouvé.");
      return;
    }

    try {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const dataUrl = await toPng(reportRef.current, {
        cacheBust: true,
        backgroundColor: '#ffffff',
        pixelRatio: 2,
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 190;
      const pageHeight = 277;
      const img = new Image();
      img.src = dataUrl;
      await new Promise((resolve) => { img.onload = resolve; });

      const imgHeight = (img.height * imgWidth) / img.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(dataUrl, 'PNG', 10, position + 10, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, 'PNG', 10, position + 10, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`rapport_${report.id}_${report.patient.nom.replace(/\s/g, '_')}.pdf`);
      document.body.style.overflow = originalOverflow;
    } catch (error) {
      console.error("Erreur lors de la génération du PDF :", error);
      alert("Une erreur est survenue lors de la création du PDF. Vérifiez la console.");
      document.body.style.overflow = '';
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 text-[13px] font-['Segoe_UI',system-ui,sans-serif] px-4 sm:px-6 py-4 sm:py-6">
      {/* TOP HEADER */}
      <div className="pt-2 sm:pt-4 pb-4 sm:pb-5">
        <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-3.5">
          <span className="bg-[#E8EDF5] text-[#3B5FC0] text-[10px] sm:text-[11px] font-semibold px-3 py-1 rounded-full tracking-wide">
            RAPPORT MEDICAL
          </span>
          <span className="text-[11px] sm:text-[13px] text-slate-500 font-medium">ID - P102</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 font-medium text-sm bg-transparent border-none cursor-pointer p-0 transition-colors"
          >
            <ArrowLeft size={16} />
            Retour
          </button>

          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 border border-slate-300 rounded-lg bg-white text-slate-700 text-[11px] sm:text-[13px] font-medium cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <Printer size={14} /> Imprimer
            </button>
            <button 
              onClick={() => alert("Fonctionnalité à venir")}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 border border-slate-300 rounded-lg bg-white text-slate-700 text-[11px] sm:text-[13px] font-medium cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <Share2 size={14} /> Partager
            </button>
            <button 
              onClick={downloadPDF}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 border-none rounded-lg bg-[#1E3A8A] text-white text-[11px] sm:text-[13px] font-medium cursor-pointer hover:bg-blue-900 transition-colors"
            >
              <Download size={14} /> Telecharger le pdf
            </button>
          </div>
        </div>
      </div>

      <div className="h-px bg-slate-200 mb-5" />

      {/* Contenu à capturer pour le PDF */}
      <div ref={reportRef}>
        {/* Identification + Hôpital */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden mb-3.5">
          <div className="px-3 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200">
            <span className="font-semibold text-[11px] sm:text-[13px] text-blue-600">
              Identification et Examen :
            </span>
          </div>
          <div className="flex flex-col md:flex-row items-stretch px-4 sm:px-5 py-3 sm:py-4">
            <div className="flex-1 pr-0 md:pr-7 mb-4 md:mb-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6">
                <span className="text-[11px] sm:text-[12px] text-slate-500">
                  Patient : <strong className="text-slate-900 font-semibold">{report.patient.nom}</strong>
                </span>
                <span className="text-[11px] sm:text-[12px] text-slate-500">
                  Date de 1er examen : <strong className="text-slate-900 font-semibold">{report.patient.datePremierExamen}</strong>
                </span>
                <span className="text-[11px] sm:text-[12px] text-slate-500">
                  ID : <strong className="text-blue-600 font-semibold">{report.patient.id}</strong>
                </span>
                <span className="text-[11px] sm:text-[12px] text-slate-500">
                  Date de dernier examen : <strong className="text-slate-900 font-semibold">{report.patient.dateDernierExamen}</strong>
                </span>
                <span className="text-[11px] sm:text-[12px] text-slate-500">
                  Sexe : <strong className="text-slate-900 font-semibold">{report.patient.sexe}</strong>
                  &nbsp;&nbsp;Age : <strong className="text-slate-900 font-semibold">{report.patient.age} ans</strong>
                </span>
              </div>
            </div>
            <div className="hidden md:block w-px bg-slate-200 flex-shrink-0 mx-7" />
          </div>
        </div>

        {/* Deux colonnes : 1fr sur mobile, 60% / 40% sur desktop */}
        <div className="grid grid-cols-1 md:grid-cols-[60%_1fr] gap-3.5 items-start">
          {/* Colonne gauche */}
          <div className="flex flex-col gap-2.5">
            {/* Situation Actuelle */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-3 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 flex items-center gap-2">
                <Activity size={14} className="text-blue-600 flex-shrink-0" />
                <span className="font-semibold text-[11px] sm:text-[13px] text-slate-900">Situation Actuelle du Patient :</span>
              </div>
              <div className="px-3 sm:px-4 py-3 sm:py-3.5">
                <p className="text-[11px] sm:text-[12.5px] leading-relaxed text-slate-700 mb-1.5">
                  {report.situationActuelle.description}
                </p>
                <p className="text-[11px] sm:text-[12px] text-slate-500 leading-relaxed mb-3.5">
                  {report.situationActuelle.morphologie}
                </p>
                <span className="font-bold text-[12px] sm:text-[13px] text-red-600 block mb-1.5">
                  Malignité IA : {report.situationActuelle.maligniteIA}%
                </span>
                <div className="h-1.5 rounded-full bg-red-100 overflow-hidden">
                  <div className="h-full bg-red-600 rounded-full" style={{ width: `${report.situationActuelle.maligniteIA}%` }} />
                </div>
              </div>
            </div>

            {/* CT-Scan Thoracique */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-3 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ScanLine size={14} className="text-blue-600 flex-shrink-0" />
                  <span className="font-semibold text-[11px] sm:text-[13px] text-slate-900">Ct-scan thoracique :</span>
                </div>
                <span className="text-[11px] sm:text-[12px] text-slate-500">{report.ctScan.date}</span>
              </div>
              <div className="px-2 sm:px-4 py-2 sm:py-3.5 overflow-x-auto">
                <table className="min-w-[400px] w-full border-collapse text-[10px] sm:text-[11.5px]">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left px-1.5 py-1 text-slate-400 font-semibold text-[9px] sm:text-[10px] uppercase">Id nodule</th>
                      <th className="text-left px-1.5 py-1 text-slate-400 font-semibold text-[9px] sm:text-[10px] uppercase">Localisation</th>
                      <th className="text-left px-1.5 py-1 text-slate-400 font-semibold text-[9px] sm:text-[10px] uppercase">Taille</th>
                      <th className="text-left px-1.5 py-1 text-slate-400 font-semibold text-[9px] sm:text-[10px] uppercase">Malignité</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.ctScan.nodules.map((n) => (
                      <tr key={n.id} className="border-b border-slate-100">
                        <td className="px-1.5 py-1.5 text-blue-600 font-semibold text-[10px] sm:text-[11px]">{n.id}</td>
                        <td className="px-1.5 py-1.5 text-slate-500 text-[10px] sm:text-[11px]">
                          <span className="flex items-center gap-1">
                            <MapPin size={10} className="text-slate-400 flex-shrink-0" />
                            {n.localisation}
                          </span>
                        </td>
                        <td className="px-1.5 py-1.5 text-slate-700 font-medium text-[10px] sm:text-[11px]">{n.taille}</td>
                        <td className="px-1.5 py-1.5">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10.5px] font-bold ${getMaligniteStyle(n.malignite)}`}>
                            {n.malignite}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Colonne droite */}
          <div className="flex flex-col gap-2.5">
            {/* Synthèse clinique */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-3 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 flex items-center gap-2">
                <ClipboardList size={14} className="text-blue-600 flex-shrink-0" />
                <span className="font-semibold text-[11px] sm:text-[13px] text-slate-900">Synthese clinique :</span>
              </div>
              <div className="px-3 sm:px-4 py-3 sm:py-3.5 flex flex-col gap-2">
                <p className="text-[11px] sm:text-[12px] leading-[1.6] sm:leading-[1.75] text-slate-700">
                  {report.syntheseClinique.description}
                </p>
                <p className="text-[11px] sm:text-[12px] leading-[1.6] sm:leading-[1.7] text-slate-700">
                  {report.syntheseClinique.recommandation}
                </p>
                <p className="text-[11px] sm:text-[12px] leading-[1.6] sm:leading-[1.7] text-slate-700">
                  <strong className="font-semibold">Parcours Patient :</strong>{' '}
                  {report.syntheseClinique.parcoursPatient}
                </p>
              </div>
            </div>

            {/* Validation médicale (optionnel, laissé vide pour garder la structure) */}
            
          </div>
        </div>
      </div>
    </div>
  );
}