// pages/Dashboard.jsx
import { useState } from 'react';
import {
  Activity, AlertTriangle, Brain, Calendar, CheckCircle,
  ChevronRight, Clock, Eye, FileText, Heart, Microscope,
  Shield, TrendingUp, Users, ScanLine, Zap,
} from 'lucide-react';

export default function Dashboard() {
  // ── KPIs (essentiels) ──
  const kpis = [
    { label: 'Images analysées', value: '1 462', unit: '(X‑Ray: 892 / CT: 570)', change: '+12%', icon: ScanLine, color: 'blue' },
    { label: 'Patients dépistés', value: '2 187', change: '+8%', icon: Users, color: 'teal' },
    { label: 'Cas suspects', value: '34', change: '+5', icon: AlertTriangle, color: 'red' },
    { label: 'Précision IA (globale)', value: '94,8%', change: '+1,2%', icon: Activity, color: 'green' },
    { label: 'Nodules détectés', value: '428', change: '+23', icon: Microscope, color: 'purple' },
    { label: 'Détection précoce', value: '67%', change: '+5%', icon: Heart, color: 'rose' },
  ];

  // ── Données pour les modèles IA ──
  const aiModels = [
    { name: 'Classification', role: 'Cancer vs Non‑cancer', description: 'Détermine si la lésion est maligne', metric: 'AUC 0,96', icon: Brain },
    { name: 'Détection', role: 'Localisation des nodules', description: 'Identifie la position exacte', metric: 'IoU 0,89', icon: AlertTriangle },
    { name: 'Segmentation', role: 'Contour précis & taille', description: 'Mesure volume et marges', metric: 'Dice 0,92', icon: Activity },
  ];

  // ── Analyses récentes (anonymisées) ──
  const recentAnalyses = [
    { id: 'P-2104', exam: 'CT Scan', date: '25/04/25', time: '09:30', risk: 92, nodules: 3, status: 'critical' },
    { id: 'P-2103', exam: 'X-Ray',   date: '24/04/25', time: '14:15', risk: 45, nodules: 1, status: 'suspicious' },
    { id: 'P-2102', exam: 'CT Scan', date: '24/04/25', time: '11:00', risk: 88, nodules: 4, status: 'critical' },
    { id: 'P-2101', exam: 'X-Ray',   date: '23/04/25', time: '16:20', risk: 12, nodules: 0, status: 'normal' },
    { id: 'P-2098', exam: 'CT Scan', date: '22/04/25', time: '08:45', risk: 67, nodules: 2, status: 'suspicious' },
  ];

  // ── Alertes critiques (haute priorité) ──
  const criticalAlerts = [
    { id: 'P-3892', issue: 'Nodule spiculé 12 mm', risk: '92%', action: 'Biopsie guidée sous 48h' },
    { id: 'P-4012', issue: 'Croissance rapide (VDT 85j)', risk: '88%', action: 'CT scan de contrôle à 1 mois' },
    { id: 'P-4156', issue: 'Nodule suspect +18% /6 mois', risk: '79%', action: 'Discussion RCP' },
  ];

  // ── Métriques IA cliniques ──
  const aiMetrics = {
    sensitivity: 94.2,
    specificity: 91.5,
    f1Score: 92.8,
    processingTime: 4.2,
  };

  // ── Performance opérationnelle ──
  const opsMetrics = {
    avgTime: 4.2,
    perHour: 124,
    agreement: 94.5,
  };

  const getRiskBadge = (risk, status) => {
    if (status === 'critical' || risk >= 70) return 'bg-red-100 text-red-700';
    if (status === 'suspicious' || risk >= 40) return 'bg-amber-100 text-amber-700';
    return 'bg-green-100 text-green-700';
  };

  const getStatusText = (status) => {
    if (status === 'critical') return 'Critique';
    if (status === 'suspicious') return 'Suspect';
    return 'Normal';
  };

  const colorMap = {
    blue: 'bg-blue-50 text-blue-600',
    teal: 'bg-teal-50 text-teal-600',
    red: 'bg-red-50 text-red-600',
    green: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-purple-50 text-purple-600',
    rose: 'bg-rose-50 text-rose-600',
  };

  const accentBar = {
    blue: 'bg-blue-500',
    teal: 'bg-teal-500',
    red: 'bg-red-500',
    green: 'bg-emerald-500',
    purple: 'bg-purple-500',
    rose: 'bg-rose-500',
  };

  return (
    <div className="p-5 min-h-screen bg-slate-50/60 font-sans">
      {/* En‑tête */}
      

      {/* 1. KPIs essentiels */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-7">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className={`h-0.5 w-full ${accentBar[kpi.color]}`} />
            <div className="p-3">
              <div className="flex items-center justify-between mb-2.5">
                <div className={`p-1.5 rounded-lg ${colorMap[kpi.color]}`}>
                  <kpi.icon size={13} />
                </div>
                {kpi.change && (
                  <span className={`text-[9px] font-semibold ${kpi.change.startsWith('+') ? 'text-emerald-600' : 'text-red-500'}`}>
                    {kpi.change}
                  </span>
                )}
              </div>
              <p className="text-[9.5px] text-slate-400 leading-tight mb-0.5">{kpi.label}</p>
              <p className="text-[1.35rem] font-bold text-slate-800 leading-none tracking-tight">{kpi.value}</p>
              {kpi.unit && <p className="text-[8px] text-slate-400 mt-0.5">{kpi.unit}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Présentation des 3 modèles IA */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
        {aiModels.map((model, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
              <model.icon size={14} className="text-blue-500" />
              <h2 className="text-[11px] font-semibold tracking-wide uppercase text-slate-500">{model.name}</h2>
            </div>
            <div className="p-3">
              <p className="text-[10px] font-medium text-slate-700">{model.role}</p>
              <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">{model.description}</p>
              <div className="mt-2 pt-1 flex justify-between items-center border-t border-slate-50">
                <span className="text-[8px] text-slate-400">Performance</span>
                <span className="text-[9px] font-semibold text-blue-600">{model.metric}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Analyses récentes (tableau) */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden mb-7">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
          <h2 className="text-[11px] font-semibold tracking-wide uppercase text-slate-500">
            Analyses médicales récentes
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                {['Patient ID', 'Type examen', 'Date / Heure', 'Score IA (%)', 'Nodules', 'Statut'].map((h, i) => (
                  <th key={i} className="px-4 py-2 font-semibold tracking-wider uppercase text-[8px] text-slate-400 text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentAnalyses.map((row, idx) => (
                <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/70">
                  <td className="px-4 py-2.5 font-mono font-medium text-slate-600">{row.id}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-medium border ${
                      row.exam === 'CT Scan' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {row.exam}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="text-slate-600">{row.date}</p>
                    <p className="text-slate-400 text-[8.5px] font-mono">{row.time}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold ${getRiskBadge(row.risk, row.status)}`}>
                      {row.risk}%
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 font-mono">{row.nodules}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${
                      row.status === 'critical' ? 'bg-red-100 text-red-700' :
                      row.status === 'suspicious' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {getStatusText(row.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 text-right text-[9px] text-slate-400">
          Affichage des 5 derniers examens
        </div>
      </div>

      {/* 4. Alertes critiques + 5. Métriques IA (deux colonnes) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-7">
        {/* Alertes critiques */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
            <AlertTriangle size={12} className="text-red-500" />
            <h2 className="text-[11px] font-semibold tracking-wide uppercase text-slate-500">Alertes critiques</h2>
          </div>
          <div className="p-3 space-y-3">
            {criticalAlerts.map((alert, idx) => (
              <div key={idx} className="border-l-4 border-red-500 pl-2 py-1">
                <div className="flex justify-between items-start">
                  <p className="text-[10px] font-semibold text-slate-700">{alert.id}</p>
                  <span className="text-[9px] font-bold text-red-600">Risque {alert.risk}</span>
                </div>
                <p className="text-[9px] text-slate-600 mt-0.5">{alert.issue}</p>
                <p className="text-[8px] text-blue-600 mt-1 font-medium">Action recommandée : {alert.action}</p>
              </div>
            ))}
          </div>
          <div className="px-3 py-2 border-t border-slate-100 bg-slate-50 text-center">
            <button className="text-[8px] text-blue-500 hover:underline">Consulter tous les cas urgents →</button>
          </div>
        </div>

        {/* Métriques IA cliniques */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
            <Brain size={12} className="text-indigo-500" />
            <h2 className="text-[11px] font-semibold tracking-wide uppercase text-slate-500">Performances IA</h2>
          </div>
          <div className="p-3 grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-lg p-2 text-center">
              <p className="text-[9px] text-slate-400">Sensibilité</p>
              <p className="text-base font-bold text-slate-800">{aiMetrics.sensitivity}%</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-2 text-center">
              <p className="text-[9px] text-slate-400">Spécificité</p>
              <p className="text-base font-bold text-slate-800">{aiMetrics.specificity}%</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-2 text-center">
              <p className="text-[9px] text-slate-400">F1‑score</p>
              <p className="text-base font-bold text-slate-800">{aiMetrics.f1Score}%</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-2 text-center">
              <p className="text-[9px] text-slate-400">Temps d’analyse</p>
              <p className="text-base font-bold text-slate-800">{aiMetrics.processingTime} s</p>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Performance opérationnelle (3 cartes) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-3 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-slate-400">Temps moyen d’analyse</p>
            <p className="text-lg font-bold text-slate-800">{opsMetrics.avgTime} s</p>
          </div>
          <Clock size={20} className="text-slate-400" />
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-3 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-slate-400">Analyses / heure</p>
            <p className="text-lg font-bold text-slate-800">{opsMetrics.perHour}</p>
          </div>
          <Zap size={20} className="text-amber-400" />
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-3 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-slate-400">Concordance IA / relecture</p>
            <p className="text-lg font-bold text-slate-800">{opsMetrics.agreement}%</p>
          </div>
          <CheckCircle size={20} className="text-emerald-500" />
        </div>
      </div>

    

      {/* Footer */}
      <div className="text-center text-[8px] text-slate-400 mt-6 pt-3 border-t border-slate-200">
        Système d’assistance IA conçu pour aider à la détection précoce du cancer du poumon
          et soutenir la décision clinique des radiologues.
      </div>
    </div>
  );
}