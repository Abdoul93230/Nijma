import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  User,
  Phone,
  MapPin,
  Weight,
  FileText,
  DollarSign,
  Calendar,
  ArrowRight,
  Printer,
  Download,
  QrCode,
  Search,
  X
} from 'lucide-react';
import { Colis } from './types';
import { genererCouponPDF } from './utils/couponGenerator';

const NouveauColis: React.FC = () => {
  const navigate = useNavigate();
  const [etape, setEtape] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Autocomplete states
  const [villeDepartSearch, setVilleDepartSearch] = useState('');
  const [villeDestinationSearch, setVilleDestinationSearch] = useState('');
  const [showDepartSuggestions, setShowDepartSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);

  // État du formulaire
  const [formData, setFormData] = useState({
    // Expéditeur
    expediteurNom: '',
    expediteurPrenom: '',
    expediteurTel: '',
    expediteurEmail: '',
    expediteurAdresse: '',
    
    // Destinataire
    destinataireNom: '',
    destinatairePrenom: '',
    destinataireTel: '',
    destinataireEmail: '',
    destinataireAdresse: '',
    
    // Détails colis
    villeDepart: '',
    villeDestination: '',
    poids: '',
    description: '',
    valeurDeclaree: '',
    typeColisage: 'Petit colis',
    
    // Options
    fragile: false,
    assurance: false,
    remarques: ''
  });

  const villes = [
    'Niamey', 'Maradi', 'Zinder', 'Tahoua', 'Agadez', 
    'Dosso', 'Tillaberi', 'Diffa', 'Arlit', 'Gaya',
    'Say', 'Birni N\'Konni', 'Tessaoua', 'Mayahi', 'Aguie',
    'Madaoua', 'Matameye', 'Dakoro', 'Bouza', 'Ilela'
  ];
  
  // Fonction pour filtrer les villes selon la recherche
  const filtrerVilles = (search: string) => {
    if (!search) return villes;
    return villes.filter(ville => 
      ville.toLowerCase().includes(search.toLowerCase())
    );
  };
  
  // Handlers pour l'autocompletion ville de depart
  const handleVilleDepartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setVilleDepartSearch(value);
    setShowDepartSuggestions(true);
  };
  
  const selectVilleDepart = (ville: string) => {
    setFormData(prev => ({ ...prev, villeDepart: ville }));
    setVilleDepartSearch(ville);
    setShowDepartSuggestions(false);
  };
  
  // Handlers pour l'autocompletion ville de destination
  const handleVilleDestinationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setVilleDestinationSearch(value);
    setShowDestinationSuggestions(true);
  };
  
  const selectVilleDestination = (ville: string) => {
    setFormData(prev => ({ ...prev, villeDestination: ville }));
    setVilleDestinationSearch(ville);
    setShowDestinationSuggestions(false);
  };

  const typesColisage = [
    { label: 'Enveloppe', poidsMax: 0.5 },
    { label: 'Petit colis', poidsMax: 5 },
    { label: 'Moyen colis', poidsMax: 20 },
    { label: 'Grand colis', poidsMax: 50 }
  ];

  // Note: Tarification manuelle - politique tarifaire en cours de definition
  const [tarifManuel, setTarifManuel] = useState<string>('');
  
  const calculerTarif = () => {
    // Retourner le tarif manuel saisi ou 0
    return parseFloat(tarifManuel) || 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const genererNumeroSuivi = () => {
    const date = new Date();
    const annee = date.getFullYear().toString().slice(-2);
    const numero = Math.floor(Math.random() * 99999).toString().padStart(5, '0');
    return `SNTV${annee}${numero}`;
  };

  const genererIdColis = () => {
    const date = new Date();
    const annee = date.getFullYear();
    const numero = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    return `COL-${annee}-${numero}`;
  };

  const validerEtape1 = () => {
    const { expediteurNom, expediteurPrenom, expediteurTel, destinataireNom, destinatairePrenom, destinataireTel } = formData;
    
    if (!expediteurNom || !expediteurPrenom || !expediteurTel) {
      alert('Veuillez remplir toutes les informations de l\'expéditeur');
      return false;
    }
    
    if (!destinataireNom || !destinatairePrenom || !destinataireTel) {
      alert('Veuillez remplir toutes les informations du destinataire');
      return false;
    }
    
    // Validation format téléphone
    const telRegex = /^\+227\s?\d{2}\s?\d{2}\s?\d{2}\s?\d{2}$/;
    if (!telRegex.test(expediteurTel.replace(/\s/g, ''))) {
      alert('Format de téléphone expéditeur invalide. Utilisez: +227 XX XX XX XX');
      return false;
    }
    
    if (!telRegex.test(destinataireTel.replace(/\s/g, ''))) {
      alert('Format de téléphone destinataire invalide. Utilisez: +227 XX XX XX XX');
      return false;
    }
    
    return true;
  };

  const validerEtape2 = () => {
    const { villeDepart, villeDestination, poids, description, typeColisage } = formData;
    
    if (!villeDepart || !villeDestination) {
      alert('Veuillez sélectionner les villes de départ et destination');
      return false;
    }
    
    if (villeDepart === villeDestination) {
      alert('La ville de départ et de destination doivent être différentes');
      return false;
    }
    
    if (!poids || parseFloat(poids) <= 0) {
      alert('Veuillez indiquer un poids valide');
      return false;
    }
    
    // Verifier que le poids est compatible avec le type
    const typeSelectionne = typesColisage.find(t => t.label === typeColisage);
    if (typeSelectionne && parseFloat(poids) > typeSelectionne.poidsMax * 2) {
      alert(`Le poids est trop eleve pour ce type. Maximum: ${typeSelectionne.poidsMax * 2}kg`);
      return false;
    }
    
    if (!description) {
      alert('Veuillez décrire le contenu du colis');
      return false;
    }
    
    if (!tarifManuel || parseFloat(tarifManuel) <= 0) {
      alert('Veuillez saisir un tarif valide');
      return false;
    }
    
    return true;
  };

  const handleSuivant = () => {
    if (etape === 1 && validerEtape1()) {
      setEtape(2);
    } else if (etape === 2 && validerEtape2()) {
      setEtape(3);
    }
  };

  const handleEnregistrer = async () => {
    setLoading(true);
    
    try {
      // Créer l'objet colis
      const nouveauColis: Colis = {
        id: genererIdColis(),
        expediteurNom: `${formData.expediteurPrenom} ${formData.expediteurNom}`,
        expediteurTel: formData.expediteurTel,
        expediteurEmail: formData.expediteurEmail,
        expediteurAdresse: formData.expediteurAdresse,
        destinataireNom: `${formData.destinatairePrenom} ${formData.destinataireNom}`,
        destinataireTel: formData.destinataireTel,
        destinataireEmail: formData.destinataireEmail,
        destinataireAdresse: formData.destinataireAdresse,
        villeDepart: formData.villeDepart,
        villeDestination: formData.villeDestination,
        poids: parseFloat(formData.poids),
        description: formData.description,
        valeurDeclaree: formData.valeurDeclaree ? parseFloat(formData.valeurDeclaree) : undefined,
        typeColisage: formData.typeColisage as 'Enveloppe' | 'Petit colis' | 'Moyen colis' | 'Grand colis',
        tarif: calculerTarif(),
        dateEnvoi: new Date().toISOString().split('T')[0],
        numeroSuivi: genererNumeroSuivi(),
        statut: 'En attente',
        remarques: formData.remarques || undefined,
        fragile: formData.fragile,
        assurance: formData.assurance
      };

      // Sauvegarder le colis (ici, simulation - à remplacer par appel API)
      console.log('Nouveau colis créé:', nouveauColis);
      
      // Générer le coupon PDF
      await genererCouponPDF(nouveauColis);
      
      // Redirection après succès
      setTimeout(() => {
        alert('Colis enregistré avec succès! Le coupon a été généré.');
        navigate('/admin/colis');
      }, 1000);
      
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      alert('Une erreur est survenue lors de l\'enregistrement du colis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-black text-gray-900">Nouvel Envoi de Colis</h1>
        <p className="text-gray-500 mt-1">Enregistrement et génération du coupon de suivi</p>
      </div>

      {/* Stepper */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex flex-col items-center flex-1">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${etape >= 1 ? 'bg-nijma-dark text-white' : 'bg-gray-200 text-gray-500'}`}>
              1
            </div>
            <span className="text-xs font-bold mt-2 text-gray-600">Identités</span>
          </div>
          <div className={`h-1 flex-1 ${etape >= 2 ? 'bg-nijma-dark' : 'bg-gray-200'}`}></div>
          <div className="flex flex-col items-center flex-1">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${etape >= 2 ? 'bg-nijma-dark text-white' : 'bg-gray-200 text-gray-500'}`}>
              2
            </div>
            <span className="text-xs font-bold mt-2 text-gray-600">Détails Colis</span>
          </div>
          <div className={`h-1 flex-1 ${etape >= 3 ? 'bg-nijma-dark' : 'bg-gray-200'}`}></div>
          <div className="flex flex-col items-center flex-1">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${etape >= 3 ? 'bg-nijma-dark text-white' : 'bg-gray-200 text-gray-500'}`}>
              3
            </div>
            <span className="text-xs font-bold mt-2 text-gray-600">Confirmation</span>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        
        {/* Étape 1: Identités */}
        {etape === 1 && (
          <div className="space-y-8">
            {/* Expéditeur */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <User className="text-blue-600" size={24} />
                </div>
                Informations Expéditeur
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nom *</label>
                  <input
                    type="text"
                    name="expediteurNom"
                    value={formData.expediteurNom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="Nom de famille"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Prénom *</label>
                  <input
                    type="text"
                    name="expediteurPrenom"
                    value={formData.expediteurPrenom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="Prénom"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Téléphone *</label>
                  <input
                    type="tel"
                    name="expediteurTel"
                    value={formData.expediteurTel}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="+227 XX XX XX XX"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="expediteurEmail"
                    value={formData.expediteurEmail}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    name="expediteurAdresse"
                    value={formData.expediteurAdresse}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="Quartier, ville"
                  />
                </div>
              </div>
            </div>

            {/* Destinataire */}
            <div className="pt-6 border-t border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="p-2 bg-green-50 rounded-lg">
                  <User className="text-green-600" size={24} />
                </div>
                Informations Destinataire
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nom *</label>
                  <input
                    type="text"
                    name="destinataireNom"
                    value={formData.destinataireNom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="Nom de famille"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Prénom *</label>
                  <input
                    type="text"
                    name="destinatairePrenom"
                    value={formData.destinatairePrenom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="Prénom"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Téléphone *</label>
                  <input
                    type="tel"
                    name="destinataireTel"
                    value={formData.destinataireTel}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="+227 XX XX XX XX"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="destinataireEmail"
                    value={formData.destinataireEmail}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    name="destinataireAdresse"
                    value={formData.destinataireAdresse}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    placeholder="Quartier, ville"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Étape 2: Détails Colis */}
        {etape === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Package className="text-orange-600" size={24} />
              </div>
              Détails du Colis
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-bold text-gray-700 mb-2">Ville de Départ *</label>
                <div className="relative">
                  <input
                    type="text"
                    value={villeDepartSearch}
                    onChange={handleVilleDepartChange}
                    onFocus={() => setShowDepartSuggestions(true)}
                    placeholder="Tapez pour rechercher..."
                    className="w-full px-4 py-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    required
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  {villeDepartSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setVilleDepartSearch('');
                        setFormData(prev => ({ ...prev, villeDepart: '' }));
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
                
                {/* Suggestions dropdown */}
                {showDepartSuggestions && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                    {filtrerVilles(villeDepartSearch).length > 0 ? (
                      filtrerVilles(villeDepartSearch).map(ville => (
                        <button
                          key={ville}
                          type="button"
                          onClick={() => selectVilleDepart(ville)}
                          className="w-full px-4 py-3 text-left hover:bg-nijma-orange/10 flex items-center gap-2 transition-colors"
                        >
                          <MapPin size={16} className="text-nijma-dark" />
                          <span className="font-medium">{ville}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-gray-500 text-center">
                        Aucune ville trouvée
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="relative">
                <label className="block text-sm font-bold text-gray-700 mb-2">Ville de Destination *</label>
                <div className="relative">
                  <input
                    type="text"
                    value={villeDestinationSearch}
                    onChange={handleVilleDestinationChange}
                    onFocus={() => setShowDestinationSuggestions(true)}
                    placeholder="Tapez pour rechercher..."
                    className="w-full px-4 py-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                    required
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  {villeDestinationSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setVilleDestinationSearch('');
                        setFormData(prev => ({ ...prev, villeDestination: '' }));
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
                
                {/* Suggestions dropdown */}
                {showDestinationSuggestions && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                    {filtrerVilles(villeDestinationSearch).length > 0 ? (
                      filtrerVilles(villeDestinationSearch).map(ville => (
                        <button
                          key={ville}
                          type="button"
                          onClick={() => selectVilleDestination(ville)}
                          className="w-full px-4 py-3 text-left hover:bg-nijma-orange/10 flex items-center gap-2 transition-colors"
                        >
                          <MapPin size={16} className="text-nijma-dark" />
                          <span className="font-medium">{ville}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-gray-500 text-center">
                        Aucune ville trouvée
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Type de Colisage *</label>
                <select
                  name="typeColisage"
                  value={formData.typeColisage}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  required
                >
                  {typesColisage.map(type => (
                    <option key={type.label} value={type.label}>
                      {type.label} (jusqu'à {type.poidsMax}kg)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Poids (kg) *</label>
                <input
                  type="number"
                  name="poids"
                  value={formData.poids}
                  onChange={handleChange}
                  step="0.1"
                  min="0.1"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="Ex: 2.5"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Valeur Déclarée (FCFA)</label>
                <input
                  type="number"
                  name="valeurDeclaree"
                  value={formData.valeurDeclaree}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="Ex: 50000"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Tarif (FCFA) *</label>
                <input
                  type="number"
                  value={tarifManuel}
                  onChange={(e) => setTarifManuel(e.target.value)}
                  className="w-full px-4 py-3 bg-yellow-50 border-2 border-nijma-orange rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 font-bold"
                  placeholder="Saisir le tarif"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Politique tarifaire en cours de définition - Saisie manuelle</p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Description du Contenu *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 resize-none"
                  placeholder="Décrivez le contenu du colis"
                  required
                ></textarea>
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="fragile"
                    checked={formData.fragile}
                    onChange={handleChange}
                    className="w-5 h-5 text-nijma-dark rounded focus:ring-nijma-orange"
                  />
                  <span className="text-sm font-bold text-gray-700">Colis fragile (manipulation délicate)</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="assurance"
                    checked={formData.assurance}
                    onChange={handleChange}
                    className="w-5 h-5 text-nijma-dark rounded focus:ring-nijma-orange"
                  />
                  <span className="text-sm font-bold text-gray-700">Assurance (selon valeur déclarée)</span>
                </label>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Remarques</label>
                <textarea
                  name="remarques"
                  value={formData.remarques}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 resize-none"
                  placeholder="Instructions spéciales, consignes..."
                ></textarea>
              </div>
            </div>

            {/* Affichage du tarif calculé */}
            <div className="mt-6 p-6 bg-nijma-orange/10 border-2 border-nijma-orange rounded-2xl">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">Tarif Calculé:</span>
                <span className="text-3xl font-black text-nijma-dark">
                  {calculerTarif().toLocaleString()} FCFA
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Étape 3: Confirmation */}
        {etape === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="text-green-600" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Récapitulatif de l'Envoi</h2>
              <p className="text-gray-500">Vérifiez les informations avant validation</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Expéditeur */}
              <div className="p-6 bg-blue-50 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <User size={18} className="text-blue-600" />
                  Expéditeur
                </h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-bold">Nom:</span> {formData.expediteurPrenom} {formData.expediteurNom}</p>
                  <p><span className="font-bold">Tél:</span> {formData.expediteurTel}</p>
                  {formData.expediteurEmail && <p><span className="font-bold">Email:</span> {formData.expediteurEmail}</p>}
                  {formData.expediteurAdresse && <p><span className="font-bold">Adresse:</span> {formData.expediteurAdresse}</p>}
                </div>
              </div>

              {/* Destinataire */}
              <div className="p-6 bg-green-50 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <User size={18} className="text-green-600" />
                  Destinataire
                </h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-bold">Nom:</span> {formData.destinatairePrenom} {formData.destinataireNom}</p>
                  <p><span className="font-bold">Tél:</span> {formData.destinataireTel}</p>
                  {formData.destinataireEmail && <p><span className="font-bold">Email:</span> {formData.destinataireEmail}</p>}
                  {formData.destinataireAdresse && <p><span className="font-bold">Adresse:</span> {formData.destinataireAdresse}</p>}
                </div>
              </div>

              {/* Détails colis */}
              <div className="md:col-span-2 p-6 bg-orange-50 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Package size={18} className="text-orange-600" />
                  Détails du Colis
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Trajet</p>
                    <p className="font-bold">{formData.villeDepart} → {formData.villeDestination}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Type</p>
                    <p className="font-bold">{formData.typeColisage}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Poids</p>
                    <p className="font-bold">{formData.poids} kg</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Valeur</p>
                    <p className="font-bold">{formData.valeurDeclaree || '—'} F</p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-gray-500 text-xs mb-1">Description</p>
                    <p className="font-bold">{formData.description}</p>
                  </div>
                  {formData.remarques && (
                    <div className="md:col-span-4">
                      <p className="text-gray-500 text-xs mb-1">Remarques</p>
                      <p className="font-bold">{formData.remarques}</p>
                    </div>
                  )}
                </div>
                {(formData.fragile || formData.assurance) && (
                  <div className="mt-4 flex gap-2">
                    {formData.fragile && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">FRAGILE</span>
                    )}
                    {formData.assurance && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">ASSURÉ</span>
                    )}
                  </div>
                )}
              </div>

              {/* Tarif final */}
              <div className="md:col-span-2 p-8 bg-gradient-to-br from-nijma-dark to-nijma-orange rounded-2xl text-white text-center">
                <p className="text-lg mb-2">Montant Total à Payer</p>
                <p className="text-5xl font-black">{calculerTarif().toLocaleString()} FCFA</p>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Boutons Navigation */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <button
          onClick={() => etape > 1 ? setEtape(etape - 1) : navigate('/admin/colis')}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
        >
          {etape === 1 ? 'Annuler' : 'Précédent'}
        </button>

        {etape < 3 ? (
          <button
            onClick={handleSuivant}
            className="px-8 py-3 bg-nijma-dark text-white rounded-xl font-bold hover:bg-nijma-orange transition-colors flex items-center gap-2"
          >
            Suivant
            <ArrowRight size={20} />
          </button>
        ) : (
          <button
            onClick={handleEnregistrer}
            disabled={loading}
            className="px-8 py-3 bg-nijma-orange text-nijma-dark rounded-xl font-bold hover:bg-yellow-300 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span>
                Génération...
              </>
            ) : (
              <>
                <QrCode size={20} />
                Enregistrer & Générer le Coupon
              </>
            )}
          </button>
        )}
      </div>

    </div>
  );
};

export default NouveauColis;
