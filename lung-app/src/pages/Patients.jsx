// pages/Patients.jsx - Version avec noms algériens
import { useState, useRef, useEffect } from 'react';
import { 
  Users, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Plus, 
  Download, 
  MoreHorizontal, 
  Search, 
  X,
  Filter,
  Eye,
  Trash2,
  Activity,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

export default function Patients() {
  const [period, setPeriod] = useState('30');
  const [examType, setExamType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState(null);
  const itemsPerPage = 8;
  const menuRef = useRef(null);
  const buttonRefs = useRef({});

  // Formulaire nouveau patient
  const [newPatient, setNewPatient] = useState({
    nom: '',
    prenom: '',
    age: '18',
    sexe: 'Homme',
    telephone: '',
    adresse: '',
    dateExamen: '',
    historiqueMedical: ''
  });

  // Patients avec noms algériens
  const [patientsData, setPatientsData] = useState([
    { id: 'P-1001', nom: 'Sarah Benali', age: 49, sexe: 'Femme', dateExamen: '2023-10-24', dateFormatee: '24 Oct 2023', donnees: true, resultat: 'Risque élevé', pourcentage: 88, resultatType: 'elevé', derniereVisite: '2023-10-24' },
    { id: 'P-1002', nom: 'Mohamed Amine', age: 62, sexe: 'Homme', dateExamen: '2023-10-25', dateFormatee: '25 Oct 2023', donnees: true, resultat: 'Normal', pourcentage: 12, resultatType: 'normal', derniereVisite: '2023-10-25' },
    
  ]);

  // Fermer le menu au clic en dehors
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        const isButtonClick = Object.values(buttonRefs.current).some(
          btn => btn && btn.contains(event.target)
        );
        if (!isButtonClick) {
          setOpenMenuId(null);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getResultatStyle = (type) => {
    switch(type) {
      case 'elevé':
        return { 
          background: '#fef2f2',
          color: '#b91c1c',
          padding: '3px 8px',
          borderRadius: '4px',
          fontSize: '10px',
          fontWeight: '600',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          borderLeft: '2px solid #dc2626'
        };
      case 'suspect':
        return { 
          background: '#fffbeb',
          color: '#b45309',
          padding: '3px 8px',
          borderRadius: '4px',
          fontSize: '10px',
          fontWeight: '600',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          borderLeft: '2px solid #f59e0b'
        };
      default:
        return { 
          background: '#ecfdf5',
          color: '#047857',
          padding: '3px 8px',
          borderRadius: '4px',
          fontSize: '10px',
          fontWeight: '600',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          borderLeft: '2px solid #10b981'
        };
    }
  };

  const getResultIcon = (type) => {
    switch(type) {
      case 'elevé': return <AlertTriangle size={9} />;
      case 'suspect': return <Activity size={9} />;
      default: return <CheckCircle size={9} />;
    }
  };

  const filteredPatients = patientsData.filter(patient => {
    const matchesSearch = patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         patient.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExamType = examType === 'all' || 
                           (examType === 'ctscan' && patient.resultatType === 'elevé') ||
                           (examType === 'xray' && patient.resultatType !== 'elevé');
    return matchesSearch && matchesExamType;
  });

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPatients = filteredPatients.slice(startIndex, startIndex + itemsPerPage);

  const handleMenuToggle = (id, event) => {
    if (openMenuId === id) {
      setOpenMenuId(null);
    } else {
      const button = buttonRefs.current[id];
      if (button) {
        const rect = button.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const menuHeight = 100;
        setMenuPosition({
          top: spaceBelow > menuHeight ? rect.bottom + window.scrollY : rect.top + window.scrollY - menuHeight,
          right: window.innerWidth - rect.right
        });
      }
      setOpenMenuId(id);
    }
  };

  const handleConsult = (patient) => {
    alert(`Consultation du dossier de ${patient.nom} (${patient.id})`);
    setOpenMenuId(null);
  };

  const handleDeleteClick = (patient) => {
    setPatientToDelete(patient);
    setShowDeleteModal(true);
    setOpenMenuId(null);
  };

  const confirmDelete = () => {
    if (patientToDelete) {
      setPatientsData(patientsData.filter(p => p.id !== patientToDelete.id));
      setShowDeleteModal(false);
      setPatientToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setPatientToDelete(null);
  };

  const handleAddPatient = () => {
    setShowAddModal(true);
  };

  const handleInputChange = (e) => {
    setNewPatient({
      ...newPatient,
      [e.target.name]: e.target.value
    });
  };

  // ========== FONCTION CORRIGÉE : ENREGISTREMENT DU NOUVEAU PATIENT ==========
  const saveNewPatient = () => {
    // Validation
    if (!newPatient.nom.trim() || !newPatient.prenom.trim()) {
      alert('Veuillez remplir le nom et le prénom');
      return;
    }

    // Génération d'un ID unique
    const newId = `P-${String(patientsData.length + 1001).slice(-4)}`;
    
    // Formatage de la date d'examen
    let dateExamenValue = newPatient.dateExamen;
    let dateFormatee = '';
    if (dateExamenValue) {
      const dateObj = new Date(dateExamenValue);
      if (!isNaN(dateObj.getTime())) {
        dateFormatee = dateObj.toLocaleDateString('fr-FR', { 
          day: '2-digit', 
          month: 'short', 
          year: 'numeric' 
        });
      } else {
        dateFormatee = dateExamenValue;
      }
    } else {
      // Date du jour par défaut
      const today = new Date();
      dateExamenValue = today.toISOString().split('T')[0];
      dateFormatee = today.toLocaleDateString('fr-FR', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
      });
    }

    // Construction du nouveau patient
    const patient = {
      id: newId,
      nom: `${newPatient.nom.trim()} ${newPatient.prenom.trim()}`,
      age: parseInt(newPatient.age) || 18,
      sexe: newPatient.sexe,
      dateExamen: dateExamenValue,
      dateFormatee: dateFormatee,
      donnees: true,
      resultat: 'Normal',
      pourcentage: 0,
      resultatType: 'normal',
      derniereVisite: dateFormatee
    };

    // Ajout en tête de liste
    setPatientsData([patient, ...patientsData]);
    // Retour à la première page pour voir le nouveau patient
    setCurrentPage(1);
    // Fermeture de la modale
    setShowAddModal(false);
    // Réinitialisation du formulaire
    setNewPatient({
      nom: '',
      prenom: '',
      age: '18',
      sexe: 'Homme',
      telephone: '',
      adresse: '',
      dateExamen: '',
      historiqueMedical: ''
    });
  };
  // =================================================================

  const cancelAdd = () => {
    setShowAddModal(false);
    setNewPatient({
      nom: '',
      prenom: '',
      age: '18',
      sexe: 'Homme',
      telephone: '',
      adresse: '',
      dateExamen: '',
      historiqueMedical: ''
    });
  };

  const clearFilters = () => {
    setExamType('all');
    setPeriod('30');
    setSearchTerm('');
    setCurrentPage(1);
  };

  const stats = [
    { title: 'Total patients', value: patientsData.length.toString(), icon: Users, color: '#151FB7', bgColor: '#eef2ff' },
    { title: 'Analyses terminées', value: '1 500', icon: CheckCircle, color: '#10b981', bgColor: '#ecfdf5', subtitle: '90% réussite' },
    { title: 'Cas urgents', value: patientsData.filter(p => p.resultatType === 'elevé').length.toString(), icon: AlertCircle, color: '#ef4444', bgColor: '#fef2f2' },
    { title: 'Taux anormal', value: `${Math.round((patientsData.filter(p => p.resultatType !== 'normal').length / patientsData.length) * 100)}%`, icon: TrendingUp, color: '#f59e0b', bgColor: '#fffbeb' },
  ];

  return (
    <div style={{ padding: '24px 28px', backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* Modal Ajouter un nouveau patient */}
      {showAddModal && (
        <>
          <div 
            onClick={cancelAdd}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 999,
              backdropFilter: 'blur(2px)'
            }}
          />
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '20px 24px',
            width: '90%',
            maxWidth: '560px',
            zIndex: 1000,
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>
              Ajouter un nouveau patient
            </h2>
            <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '16px', borderLeft: '2px solid #151FB7', paddingLeft: '8px' }}>
              Complétez les informations pour le nouveau dossier clinique.
            </p>

            <h3 style={{ fontSize: '12px', fontWeight: '600', color: '#1e293b', marginBottom: '10px' }}>
              Données personnelles
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Nom</label>
                <input
                  type="text"
                  name="nom"
                  value={newPatient.nom}
                  onChange={handleInputChange}
                  placeholder="Benali"
                  style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Prénom</label>
                <input
                  type="text"
                  name="prenom"
                  value={newPatient.prenom}
                  onChange={handleInputChange}
                  placeholder="Sarah"
                  style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Âge</label>
                <input
                  type="number"
                  name="age"
                  value={newPatient.age}
                  onChange={handleInputChange}
                  min="0"
                  style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Sexe</label>
                <select
                  name="sexe"
                  value={newPatient.sexe}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px', backgroundColor: 'white' }}
                >
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Téléphone</label>
                <input
                  type="tel"
                  name="telephone"
                  value={newPatient.telephone}
                  onChange={handleInputChange}
                  placeholder="+213 00 00 00 00"
                  style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Adresse</label>
                <input
                  type="text"
                  name="adresse"
                  value={newPatient.adresse}
                  onChange={handleInputChange}
                  placeholder="Alger"
                  style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
                />
              </div>
            </div>

            <h3 style={{ fontSize: '12px', fontWeight: '600', color: '#1e293b', marginBottom: '10px' }}>
              Informations diagnostique
            </h3>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Date examen</label>
              <input
                type="date"
                name="dateExamen"
                value={newPatient.dateExamen}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '10px', color: '#64748b', display: 'block', marginBottom: '2px' }}>Notes médicales</label>
              <textarea
                name="historiqueMedical"
                value={newPatient.historiqueMedical}
                onChange={handleInputChange}
                placeholder="symptômes, observations..."
                rows="2"
                style={{ width: '100%', padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '11px', resize: 'none', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <button
                onClick={cancelAdd}
                style={{
                  padding: '5px 16px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  backgroundColor: 'white',
                  color: '#475569',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Annuler
              </button>
              <button
                onClick={saveNewPatient}
                style={{
                  padding: '5px 18px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#151FB7',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                Enregistrer 
              </button>
            </div>
          </div>
        </>
      )}

      {/* Modal de confirmation de suppression */}
      {showDeleteModal && (
        <>
          <div 
            onClick={cancelDelete}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 999,
              backdropFilter: 'blur(2px)'
            }}
          />
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '20px',
            width: '90%',
            maxWidth: '380px',
            zIndex: 1000,
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#fef2f2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Trash2 size={16} color="#dc2626" />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>Confirmer la suppression</h3>
            </div>
            <p style={{ fontSize: '12px', color: '#475569', marginBottom: '6px' }}>
              Êtes-vous sûr de vouloir supprimer ce patient ?
            </p>
            <p style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', padding: '6px 10px', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
              {patientToDelete?.nom} ({patientToDelete?.id})
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={cancelDelete}
                style={{
                  padding: '5px 16px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  backgroundColor: 'white',
                  color: '#475569',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Annuler
              </button>
              <button
                onClick={confirmDelete}
                style={{
                  padding: '5px 16px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#dc2626',
                  color: 'white',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Supprimer
              </button>
            </div>
          </div>
        </>
      )}

      {/* En-tête */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '600', color: '#0f172a', marginBottom: '6px', letterSpacing: '-0.3px' }}>
              Gestion des patients
            </h1>
            
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px', 
              padding: '7px 14px', 
              border: '1px solid #151FB7', 
              borderRadius: '6px', 
              backgroundColor: 'white', 
              color: '#151FB7', 
              fontSize: '12px', 
              fontWeight: '500', 
              cursor: 'pointer'
            }}>
              <Download size={14} /> Exporter
            </button>
            <button 
              onClick={handleAddPatient}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '6px', 
                padding: '7px 14px', 
                border: 'none', 
                borderRadius: '6px', 
                backgroundColor: '#151FB7', 
                color: 'white', 
                fontSize: '12px', 
                fontWeight: '500', 
                cursor: 'pointer'
              }}>
              <Plus size={14} /> Nouveau patient
            </button>
          </div>
        </div>
      </div>

      {/* Cartes statistiques */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '24px' }}>
        {stats.map((stat, index) => (
          <div key={index} style={{ 
            backgroundColor: 'white', 
            borderRadius: '10px', 
            padding: '14px 16px', 
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '8px', 
                backgroundColor: stat.bgColor, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <stat.icon size={16} color={stat.color} />
              </div>
            </div>
            <p style={{ color: '#64748b', fontSize: '11px', fontWeight: '500', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>{stat.title}</p>
            <p style={{ fontSize: '24px', fontWeight: '600', color: '#0f172a' }}>{stat.value}</p>
            {stat.subtitle && <p style={{ color: '#10b981', fontSize: '10px', marginTop: '4px' }}>{stat.subtitle}</p>}
          </div>
        ))}
      </div>

      {/* Section filtres */}
      <div style={{ backgroundColor: 'white', borderRadius: '10px', padding: '14px 18px', marginBottom: '20px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={14} color="#151FB7" />
            <h3 style={{ fontSize: '13px', fontWeight: '600', color: '#1e293b' }}>Filtres</h3>
          </div>
          <button 
            onClick={clearFilters}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '4px', 
              padding: '4px 10px', 
              border: '1px solid #e2e8f0', 
              borderRadius: '5px', 
              backgroundColor: '#f8fafc', 
              color: '#64748b', 
              fontSize: '10px', 
              cursor: 'pointer'
            }}
          >
            <X size={10} /> Effacer les filtres
          </button>
        </div>
        
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={{ fontSize: '10px', color: '#64748b', marginBottom: '4px', display: 'block', fontWeight: '500' }}>Période</label>
            <select 
              value={period} 
              onChange={(e) => setPeriod(e.target.value)}
              style={{ padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', backgroundColor: 'white', fontSize: '12px', width: '100%' }}
            >
              <option value="7">7 derniers jours</option>
              <option value="30">30 derniers jours</option>
              <option value="90">90 derniers jours</option>
            </select>
          </div>
          
          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={{ fontSize: '10px', color: '#64748b', marginBottom: '4px', display: 'block', fontWeight: '500' }}>Type examen</label>
            <select 
              value={examType} 
              onChange={(e) => setExamType(e.target.value)}
              style={{ padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: '6px', backgroundColor: 'white', fontSize: '12px', width: '100%' }}
            >
              <option value="all">Tous</option>
              <option value="ctscan">CT Scan</option>
              <option value="xray">Radiographie</option>
            </select>
          </div>

          <div style={{ flex: 2, minWidth: '220px' }}>
            <label style={{ fontSize: '10px', color: '#64748b', marginBottom: '4px', display: 'block', fontWeight: '500' }}>Recherche</label>
            <div style={{ position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Nom ou ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '6px 10px 6px 32px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tableau des patients */}
      <div style={{ backgroundColor: 'white', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', minWidth: '800px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569' }}>ID</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569' }}>Patient</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569' }}>Âge / Sexe</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569' }}>Date examen</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569' }}>Rapport</th>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569' }}>Diagnostic</th>
                <th style={{ textAlign: 'center', padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#475569', width: '70px' }}>Actions</th>
               </tr>
            </thead>
            <tbody>
              {paginatedPatients.map((patient) => (
                <tr key={patient.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: '#151FB7' }}>{patient.id}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <UserCircle size={16} color="#151FB7" />
                      </div>
                      <div>
                        <p style={{ fontSize: '12px', fontWeight: '500', color: '#0f172a' }}>{patient.nom}</p>
                        <p style={{ fontSize: '9px', color: '#94a3b8' }}>Dernière visite: {patient.derniereVisite}</p>
                      </div>
                    </div>
                   </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: '12px', color: '#334155' }}>{patient.age} ans</span>
                    <span style={{ fontSize: '10px', color: '#94a3b8', marginLeft: '6px' }}>({patient.sexe === 'Femme' ? 'F' : 'H'})</span>
                   </td>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: '#475569' }}>{patient.dateFormatee}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FileText size={12} color="#151FB7" />
                      <span style={{ fontSize: '11px', color: '#151FB7', fontWeight: '500' }}>Voir rapport</span>
                    </div>
                   </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={getResultatStyle(patient.resultatType)}>
                      {getResultIcon(patient.resultatType)}
                      {patient.resultat} ({patient.pourcentage}%)
                    </span>
                   </td>
                  <td style={{ padding: '12px 16px', textAlign: 'center', position: 'relative' }}>
                    <button 
                      ref={el => buttonRefs.current[patient.id] = el}
                      onClick={(e) => handleMenuToggle(patient.id, e)} 
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        cursor: 'pointer', 
                        padding: '6px 10px',
                        borderRadius: '6px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <MoreHorizontal size={16} color="#64748b" />
                    </button>
                   </td>
                 </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ padding: '10px 16px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fafcff' }}>
            <p style={{ fontSize: '11px', color: '#64748b' }}>{startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredPatients.length)} / {filteredPatients.length}</p>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} style={{ padding: '5px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', backgroundColor: 'white', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', opacity: currentPage === 1 ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px' }}>
                <ChevronLeft size={12} /> Prec
              </button>
              <span style={{ padding: '5px 10px', fontSize: '11px', fontWeight: '500', color: '#151FB7', backgroundColor: '#eef2ff', borderRadius: '6px' }}>{currentPage} / {totalPages}</span>
              <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} style={{ padding: '5px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', backgroundColor: 'white', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', opacity: currentPage === totalPages ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px' }}>
                Suiv <ChevronRight size={12} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Menu déroulant */}
      {openMenuId && (() => {
        const patient = patientsData.find(p => p.id === openMenuId);
        if (!patient) return null;
        return (
          <div 
            ref={menuRef}
            style={{ 
              position: 'fixed', 
              top: menuPosition.top,
              right: menuPosition.right,
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)', 
              zIndex: 1000,
              minWidth: '140px',
              overflow: 'hidden'
            }}
          >
            <button
              onClick={() => handleConsult(patient)}
              style={{ 
                width: '100%', 
                padding: '10px 14px', 
                border: 'none', 
                backgroundColor: 'white', 
                textAlign: 'left', 
                cursor: 'pointer', 
                fontSize: '12px', 
                color: '#1e293b', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                transition: 'background 0.15s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
            >
              <Eye size={14} color="#151FB7" /> Consulter
            </button>
            <button
              onClick={() => handleDeleteClick(patient)}
              style={{ 
                width: '100%', 
                padding: '10px 14px', 
                border: 'none', 
                backgroundColor: 'white', 
                textAlign: 'left', 
                cursor: 'pointer', 
                fontSize: '12px', 
                color: '#dc2626', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                borderTop: '1px solid #f1f5f9',
                transition: 'background 0.15s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
            >
              <Trash2 size={14} /> Supprimer
            </button>
          </div>
        );
      })()}

      {/* Légende */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '20px', marginTop: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#dc2626' }}></span><span style={{ fontSize: '10px', color: '#64748b' }}>Risque élevé</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#f59e0b' }}></span><span style={{ fontSize: '10px', color: '#64748b' }}>Suspect</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#10b981' }}></span><span style={{ fontSize: '10px', color: '#64748b' }}>Normal</span></div>
      </div>
    </div>
  );
}