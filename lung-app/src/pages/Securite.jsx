// pages/Securite.jsx
import { useState } from 'react';
import {
  Shield, Lock, Key, Smartphone, History, Eye, EyeOff,
  RefreshCw, Save, CheckCircle, AlertCircle,
} from 'lucide-react';

export default function Securite() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');

  const handlePasswordChange = (e) => {
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });
    setPasswordError('');
  };

  const updatePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Les nouveaux mots de passe ne correspondent pas');
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      setPasswordError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Mot de passe mis à jour avec succès');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    }, 800);
  };

  const toggleTwoFactor = () => {
    setTwoFactor(!twoFactor);
    // Simuler un enregistrement
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert(`Authentification à deux facteurs ${!twoFactor ? 'activée' : 'désactivée'}`);
    }, 500);
  };

  return (
    <div className="p-6 min-h-screen bg-slate-50/60">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Sécurité</h1>
        <p className="text-xs text-slate-400 mt-0.5">Protégez votre compte et vos données médicales</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Changement de mot de passe */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2 bg-slate-50">
            <Lock size={16} className="text-blue-500" />
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Changer le mot de passe</h2>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Mot de passe actuel</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-3 py-2 pr-10 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Nouveau mot de passe</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-3 py-2 pr-10 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Confirmer le nouveau mot de passe</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                placeholder="••••••••"
              />
              {passwordError && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {passwordError}
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <button
                onClick={updatePassword}
                disabled={isSaving || !passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
                className="flex items-center gap-2 px-4 py-2 bg-[#151FB7] text-white text-xs font-medium rounded-lg hover:bg-[#1118BB] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
                Mettre à jour
              </button>
            </div>
          </div>
        </div>

        {/* Authentification à deux facteurs */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2 bg-slate-50">
            <Smartphone size={16} className="text-emerald-500" />
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Authentification à deux facteurs</h2>
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700">2FA</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {twoFactor
                    ? 'Votre compte est protégé par une double authentification'
                    : 'Ajoutez une couche de sécurité supplémentaire à votre compte'}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={twoFactor}
                  onChange={toggleTwoFactor}
                />
                <div className="w-10 h-5 bg-slate-200 rounded-full peer peer-checked:bg-blue-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
              </label>
            </div>
            {twoFactor && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-xs text-blue-800 flex items-center gap-1.5">
                  <CheckCircle size={12} /> L'authentification à deux facteurs est activée.
                  Un code sera envoyé à votre email lors de chaque connexion.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sessions actives & historique (optionnel mais utile) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2 bg-slate-50">
            <History size={16} className="text-indigo-500" />
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Appareils connectés</h2>
          </div>
          <div className="p-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-700">Ordinateur – CHU Sidi bel Abbès</p>
                  <p className="text-xs text-slate-400">Dernière activité : aujourd'hui 09:45</p>
                </div>
                <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Actif</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <div>
                  <p className="text-sm font-medium text-slate-700">Mobile – Dr. Inna Chaab</p>
                  <p className="text-xs text-slate-400">Dernière activité : 02/05/2025 18:22</p>
                </div>
                <button className="text-xs text-red-500 hover:text-red-600">Déconnecter</button>
              </div>
            </div>
            <button className="mt-4 text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1">
              Voir l'historique complet →
            </button>
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="bg-amber-50 rounded-lg border border-amber-200 p-4">
          <div className="flex items-start gap-2">
            <Shield size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-amber-800">Recommandation de sécurité</p>
              <p className="text-xs text-amber-700 mt-0.5">
                Activez l'authentification à deux facteurs et choisissez un mot de passe robuste
                (minimum 8 caractères, incluant chiffres, lettres et symboles).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}