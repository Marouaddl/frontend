// pages/Profile.jsx
import { useState, useRef } from 'react';
import {
  User, Mail, Phone, MapPin, Calendar, Award, Camera, Save, X,
  Edit2, Shield, Activity, Users, CheckCircle, Briefcase, GraduationCap,
  Smartphone, Clock
} from 'lucide-react';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    photo: null,
    civilite: 'Dr.',
    nom: 'Chaala Ians',
    email: 'chaala.ians@chu-sba.dz',
    telephone: '+213 55 12 34 56',
    adresse: 'CHU Sidi bel Abbès, Service de Radiologie',
    specialite: 'Radiologie interventionnelle',
    hopital: 'CHU Sidi bel Abbès',
    bio: 'Radiologue spécialisée en imagerie pulmonaire avec plus de 12 ans d’expérience.',
    dateInscription: '1 janvier 2020',
  });

  const [editForm, setEditForm] = useState({ ...profile });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordError, setPasswordError] = useState('');

  const stats = [
    { value: '1 247', label: 'Patients', icon: Users },
    { value: '892', label: 'Examens', icon: Activity },
    { value: '98.5%', label: 'Précision', icon: CheckCircle },
    { value: '12 ans', label: 'Expérience', icon: Award }
  ];

  const handleEdit = () => {
    setEditForm({ ...profile });
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile({ ...editForm });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({ ...profile });
    setIsEditing(false);
  };

  const handlePhotoClick = () => fileInputRef.current?.click();
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, photo: reader.result });
        if (isEditing) setEditForm({ ...editForm, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas');
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      setPasswordError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }
    alert('Mot de passe modifié avec succès');
    setShowPasswordModal(false);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setPasswordError('');
  };

  return (
    <div className="min-h-screen bg-slate-50/60 p-6">
      {/* Modal changement mot de passe */}
      {showPasswordModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[999]" onClick={() => setShowPasswordModal(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] bg-white rounded-xl shadow-2xl z-[1000] p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Changer le mot de passe</h3>
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">Mot de passe actuel</label>
              <input type="password" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} />
            </div>
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">Nouveau mot de passe</label>
              <input type="password" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} />
            </div>
            <div className="mb-5">
              <label className="block text-xs font-medium text-slate-600 mb-1">Confirmer</label>
              <input type="password" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} />
            </div>
            {passwordError && <p className="text-xs text-red-500 mb-3">{passwordError}</p>}
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowPasswordModal(false)} className="px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">Annuler</button>
              <button onClick={handlePasswordChange} className="px-4 py-2 bg-[#151FB7] text-white rounded-lg text-sm hover:bg-[#1118BB]">Changer</button>
            </div>
          </div>
        </>
      )}

      {/* Header simple */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Mon profil</h1>
        <p className="text-xs text-slate-400">Informations personnelles et professionnelles</p>
      </div>

      {/* Grille principale */}
      <div className="max-w-5xl mx-auto">

        {/* Carte photo et informations de base */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="p-6">
            <div className="flex items-start gap-6">
              {/* Photo */}
              <div className="relative cursor-pointer" onClick={handlePhotoClick}>
                {profile.photo ? (
                  <img src={profile.photo} alt="Profile" className="w-24 h-24 rounded-full object-cover border-2 border-slate-200" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#151FB7] to-[#1118BB] flex items-center justify-center text-white text-3xl font-bold">
                    {profile.civilite.charAt(0)}{profile.nom.charAt(0)}
                  </div>
                )}
                <div className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1.5 border-2 border-white">
                  <Camera size={12} />
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
              </div>

              {/* Infos principales */}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">{profile.civilite} {profile.nom}</h2>
                    <p className="text-sm text-blue-600 font-medium mt-0.5">{profile.specialite}</p>
                    <p className="text-xs text-slate-400 mt-1">{profile.hopital}</p>
                  </div>
                  {!isEditing ? (
                    <button onClick={handleEdit} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50">
                      <Edit2 size={12} /> Modifier
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={handleCancel} className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50">Annuler</button>
                      <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#151FB7] text-white rounded-lg hover:bg-[#1118BB]">
                        <Save size={12} /> Enregistrer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cartes statistiques */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-2">
                <stat.icon size={18} className="text-blue-500" />
                <span className="text-xl font-bold text-slate-800">{stat.value}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Détails du profil - deux colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Colonne gauche */}
          <div className="space-y-5">
            {/* Informations personnelles */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-2">
                  <User size={13} /> Informations personnelles
                </h3>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Nom complet</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.nom}
                      onChange={(e) => setEditForm({ ...editForm, nom: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm text-slate-700">{profile.civilite} {profile.nom}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Email professionnel</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm text-slate-700">{profile.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Téléphone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editForm.telephone}
                      onChange={(e) => setEditForm({ ...editForm, telephone: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm text-slate-700">{profile.telephone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Adresse</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.adresse}
                      onChange={(e) => setEditForm({ ...editForm, adresse: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm text-slate-700">{profile.adresse}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Bio</label>
                  {isEditing ? (
                    <textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                      rows="3"
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                    />
                  ) : (
                    <p className="text-sm text-slate-500 leading-relaxed">{profile.bio}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Bouton mot de passe */}
            <button
              onClick={() => setShowPasswordModal(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition"
            >
              <Shield size={14} /> Changer le mot de passe
            </button>
          </div>

          {/* Colonne droite */}
          <div className="space-y-5">
            {/* Informations professionnelles */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-2">
                  <Briefcase size={13} /> Exercice professionnel
                </h3>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Spécialité</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.specialite}
                      onChange={(e) => setEditForm({ ...editForm, specialite: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm text-slate-700">{profile.specialite}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Établissement</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.hopital}
                      onChange={(e) => setEditForm({ ...editForm, hopital: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  ) : (
                    <p className="text-sm text-slate-700">{profile.hopital}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Membre depuis</label>
                  <p className="text-sm text-slate-700">{profile.dateInscription}</p>
                </div>
              </div>
            </div>

            {/* Statistiques supplémentaires */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100 bg-slate-50">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-2">
                  <Activity size={13} /> Activité
                </h3>
              </div>
              <div className="p-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-slate-800">1 247</p>
                  <p className="text-xs text-slate-400">Patients traités</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">892</p>
                  <p className="text-xs text-slate-400">Examens réalisés</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">98.5%</p>
                  <p className="text-xs text-slate-400">Précision diagnostique</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">12 ans</p>
                  <p className="text-xs text-slate-400">Expérience</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-[10px] text-slate-400 border-t border-slate-200 pt-4">
          Dernière connexion : {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  );
}