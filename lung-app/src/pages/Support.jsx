// pages/Support.jsx
import { useState } from 'react';
import {
  HelpCircle, Mail, Phone, MessageCircle, FileText, Download,
  ChevronDown, ChevronUp, Send, BookOpen, ExternalLink,
} from 'lucide-react';

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);

  const faqs = [
    {
      question: 'Comment importer une image médicale ?',
      answer:
        'Rendez-vous dans la section "Analyse IA", puis cliquez sur "IMPORT CHEST X-RAY" ou "IMPORT CT SCAN". Vous pouvez glisser-déposer un fichier ou le sélectionner depuis votre ordinateur.',
    },
    {
      question: 'Que faire si l’analyse ne démarre pas ?',
      answer:
        'Vérifiez que vous avez bien sélectionné un patient et importé au moins une image (X‑Ray ou CT). L’analyse nécessite également une connexion internet active.',
    },
    {
      question: 'Comment interpréter le pourcentage de malignité ?',
      answer:
        'Le score IA (0‑100%) est une probabilité. Un score ≥70% est considéré comme risque élevé et nécessite une validation par un radiologue. Un score entre 40 et 69% est suspect, un suivi rapproché est conseillé.',
    },
    {
      question: 'Puis‑je exporter mes rapports ?',
      answer:
        'Oui. Dans la page "Rapports", vous pouvez imprimer, partager ou télécharger au format PDF. Les rapports sont également archivés automatiquement.',
    },
    {
      question: 'Comment contacter le support technique ?',
      answer:
        'Utilisez le formulaire ci‑dessous ou envoyez un email à support@pulmo-x.com. Notre équipe vous répondra sous 24h ouvrées.',
    },
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      alert('Votre message a été envoyé. Nous vous répondrons rapidement.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="p-6 min-h-screen bg-slate-50/60">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Support & assistance</h1>
        <p className="text-xs text-slate-400 mt-0.5">Besoin d’aide ? Consultez notre FAQ ou contactez‑nous</p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Colonne gauche : FAQ */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <HelpCircle size={16} className="text-blue-500" />
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Foire aux questions
                </h2>
              </div>
              <div className="divide-y divide-slate-100">
                {faqs.map((faq, idx) => (
                  <div key={idx}>
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-5 py-3 flex justify-between items-center text-left hover:bg-slate-50 transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-700">{faq.question}</span>
                      {openFaq === idx ? (
                        <ChevronUp size={16} className="text-slate-400" />
                      ) : (
                        <ChevronDown size={16} className="text-slate-400" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-3 pt-0 text-xs text-slate-500 leading-relaxed bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Ressources utiles */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <BookOpen size={16} className="text-emerald-500" />
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Ressources & documentation
                </h2>
              </div>
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="#"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700">Guide d’utilisation</span>
                  </div>
                  <Download size={14} className="text-slate-400" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ExternalLink size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700">Documentation API</span>
                  </div>
                  <Download size={14} className="text-slate-400" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700">Protocole clinique</span>
                  </div>
                  <Download size={14} className="text-slate-400" />
                </a>
                <a
                  href="#"
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ExternalLink size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-slate-700">Changelog LUNA AI</span>
                  </div>
                  <Download size={14} className="text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Colonne droite : Contact / formulaire */}
          <div className="space-y-5">
            {/* Coordonnées */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <MessageCircle size={16} className="text-indigo-500" />
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Nous contacter
                </h2>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Mail size={16} className="text-slate-400" />
                  <a href="mailto:support@luna-medical.com" className="hover:text-blue-600">
                    support@luna-medical.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Phone size={16} className="text-slate-400" />
                  <a href="tel:+21321600000" className="hover:text-blue-600">
                    +213 (0) 21 23 55 00
                  </a>
                </div>
                <div className="pt-2 text-xs text-slate-400 border-t border-slate-100 mt-2">
                  <p>Lundi – Vendredi : 08h30 – 17h00</p>
                  <p>Support technique : 24h/24 (urgence uniquement)</p>
                </div>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <Send size={16} className="text-amber-500" />
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Envoyez‑nous un message
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Nom complet</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Sujet</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#151FB7] text-white text-sm font-medium rounded-lg hover:bg-[#1118BB] transition disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Envoyer
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer discret */}
        <div className="mt-8 text-center text-[10px] text-slate-400 border-t border-slate-200 pt-4">
          Assistance disponible – Réponse garantie sous 24h ouvrées
        </div>
      </div>
    </div>
  );
}