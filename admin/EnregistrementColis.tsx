import React, { useState, useRef } from 'react';
import {
  Package,
  User,
  Phone,
  MapPin,
  Weight,
  DollarSign,
  FileText,
  Printer,
  Download,
  QrCode,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import { Colis } from './types';

interface EnregistrementColisProps {
  onClose: () => void;
  onSave: (colis: Colis) => void;
}

const EnregistrementColis: React.FC<EnregistrementColisProps> = ({ onClose, onSave }) => {
  const [step, setStep] = useState<'form' | 'preview' | 'success'>('form');
  const [nouveauColis, setNouveauColis] = useState<Partial<Colis>>({
    dateEnvoi: new Date().toISOString().split('T')[0],
    statut: 'En attente',
    typeColisage: 'Petit colis'
  });
  const couponRef = useRef<HTMLDivElement>(null);

  // Générer un numéro de suivi unique
  const genererNumeroSuivi = () => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `SNTV${year}${month}${random}`;
  };

  // Calculer le tarif en fonction du poids et type - DESACTIVE: politique tarifaire en cours de definition
  const calculerTarif = (poids: number, type: string) => {
    // Retourner 0 pour permettre la saisie manuelle
    return 0;
  };

  const handleInputChange = (field: string, value: any) => {
    setNouveauColis(prev => {
      const updated = { ...prev, [field]: value };
      
      // Le tarif doit etre saisi manuellement
      // La logique de calcul automatique est desactivee
      
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const colisComplet: Colis = {
      id: `COL-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      numeroSuivi: genererNumeroSuivi(),
      ...nouveauColis as Colis
    };
    
    setNouveauColis(colisComplet);
    setStep('preview');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    onSave(nouveauColis as Colis);
    setStep('success');
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  // Générer le contenu du QR Code (URL de traçabilité)
  const generateQRContent = () => {
    return `https://nijma.ne/track/${nouveauColis.numeroSuivi}`;
  };

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600" size={48} />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-4">Colis Enregistré !</h2>
          <p className="text-gray-600 mb-2">N° de suivi : <span className="font-mono font-bold text-nijma-dark">{nouveauColis.numeroSuivi}</span></p>
          <p className="text-gray-500 text-sm">Le coupon a été généré avec succès</p>
        </div>
      </div>
    );
  }

  if (step === 'preview') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl max-w-4xl w-full my-8">
          {/* Header - Non imprimé */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between print:hidden">
            <h2 className="text-2xl font-black text-gray-900">Aperçu du Coupon</h2>
            <div className="flex gap-3">
              <button
                onClick={() => setStep('form')}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2 font-bold text-gray-700"
              >
                <ArrowLeft size={20} />
                Modifier
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2 font-bold"
              >
                <Printer size={20} />
                Imprimer
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-nijma-orange hover:bg-yellow-300 text-nijma-dark rounded-lg transition-colors flex items-center gap-2 font-bold"
              >
                <CheckCircle size={20} />
                Enregistrer
              </button>
            </div>
          </div>

          {/* Coupon à imprimer - 2 exemplaires */}
          <div ref={couponRef} className="p-8">
            {[1, 2].map((exemplaire) => (
              <div key={exemplaire} className={`bg-white border-4 border-nijma-dark rounded-xl p-6 mb-8 ${exemplaire === 2 ? 'print:break-before-page' : ''}`}>
                {/* Header du coupon */}
                <div className="border-b-4 border-nijma-orange pb-4 mb-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-nijma-orange rounded-xl flex items-center justify-center">
                        <span className="text-nijma-dark font-black text-3xl">S</span>
                      </div>
                      <div>
                        <h1 className="font-display font-black text-2xl text-nijma-dark">NIJMA</h1>
                        <p className="text-sm text-gray-600 font-bold">Transport & Messagerie</p>
                        <p className="text-xs text-gray-500 mt-1">Tél: +227 20 00 00 00</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-nijma-dark text-white px-4 py-2 rounded-lg mb-2">
                        <p className="text-xs font-bold">Exemplaire {exemplaire === 1 ? 'COLIS' : 'CLIENT'}</p>
                      </div>
                      {/* QR Code - Utilisation d'une API externe pour générer le QR */}
                      <div className="bg-white p-2 border-2 border-gray-200 rounded-lg">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(generateQRContent())}`}
                          alt="QR Code"
                          className="w-24 h-24"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Informations principales */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="bg-gray-50 p-4 rounded-xl mb-4">
                      <p className="text-xs text-gray-500 font-bold uppercase mb-2">N° de Suivi</p>
                      <p className="text-2xl font-black font-mono text-nijma-dark">{nouveauColis.numeroSuivi}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <p className="text-xs text-gray-500 font-bold uppercase mb-2">N° Colis</p>
                      <p className="text-xl font-black font-mono text-gray-900">{nouveauColis.id}</p>
                    </div>
                  </div>
                  <div className="bg-nijma-orange/10 p-4 rounded-xl border-2 border-nijma-orange">
                    <p className="text-xs text-gray-600 font-bold uppercase mb-2">Tarif Total</p>
                    <p className="text-3xl font-black text-nijma-dark">{nouveauColis.tarif?.toLocaleString()} F CFA</p>
                    {nouveauColis.valeurDeclaree && (
                      <p className="text-xs text-gray-600 mt-2">Valeur déclarée: {nouveauColis.valeurDeclaree.toLocaleString()} F</p>
                    )}
                  </div>
                </div>

                {/* Expéditeur et Destinataire */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="border-2 border-blue-200 rounded-xl p-4 bg-blue-50/30">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <User className="text-white" size={16} />
                      </div>
                      <h3 className="font-black text-gray-900 uppercase text-sm">Expéditeur</h3>
                    </div>
                    <div className="space-y-2">
                      <p className="font-bold text-gray-900">{nouveauColis.expediteurNom}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-2">
                        <Phone size={14} />
                        {nouveauColis.expediteurTel}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-2">
                        <MapPin size={14} />
                        {nouveauColis.villeDepart}
                      </p>
                    </div>
                  </div>

                  <div className="border-2 border-green-200 rounded-xl p-4 bg-green-50/30">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <User className="text-white" size={16} />
                      </div>
                      <h3 className="font-black text-gray-900 uppercase text-sm">Destinataire</h3>
                    </div>
                    <div className="space-y-2">
                      <p className="font-bold text-gray-900">{nouveauColis.destinataireNom}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-2">
                        <Phone size={14} />
                        {nouveauColis.destinataireTel}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-2">
                        <MapPin size={14} />
                        {nouveauColis.villeDestination}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Détails du colis */}
                <div className="bg-gray-50 p-4 rounded-xl mb-6">
                  <h3 className="font-black text-gray-900 uppercase text-sm mb-3">Détails du Colis</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Type</p>
                      <p className="font-bold text-gray-900">{nouveauColis.typeColisage}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Poids</p>
                      <p className="font-bold text-gray-900">{nouveauColis.poids} kg</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Date d'envoi</p>
                      <p className="font-bold text-gray-900">{new Date(nouveauColis.dateEnvoi!).toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Description</p>
                    <p className="text-sm font-medium text-gray-900">{nouveauColis.description}</p>
                  </div>
                  {nouveauColis.remarques && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-1">Remarques</p>
                      <p className="text-sm font-medium text-orange-700 bg-orange-50 px-2 py-1 rounded">{nouveauColis.remarques}</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="border-t-2 border-gray-200 pt-4">
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-gray-500 mb-1">Signature Expéditeur</p>
                      <div className="border-b-2 border-gray-300 h-12"></div>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Cachet NIJMA</p>
                      <div className="border-2 border-dashed border-gray-300 h-12 rounded"></div>
                    </div>
                  </div>
                  <p className="text-center text-xs text-gray-400 mt-4">
                    Conservez ce coupon jusqu'à la livraison • Traçage en ligne: nijma.ne/track/{nouveauColis.numeroSuivi}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <style>{`
            @media print {
              body * {
                visibility: hidden;
              }
              .print\\:hidden {
                display: none !important;
              }
              ${couponRef.current ? `
                [ref="couponRef"], [ref="couponRef"] * {
                  visibility: visible;
                }
                [ref="couponRef"] {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                }
              ` : ''}
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-8">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-50 rounded-xl">
              <Package className="text-orange-600" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900">Nouvel Enregistrement de Colis</h2>
              <p className="text-sm text-gray-500">Remplissez les informations du colis</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Expéditeur */}
          <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
              <User size={20} className="text-blue-600" />
              Informations Expéditeur
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={nouveauColis.expediteurNom || ''}
                  onChange={(e) => handleInputChange('expediteurNom', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="Ex: Amadou Ibrahim"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Téléphone *</label>
                <input
                  type="tel"
                  required
                  value={nouveauColis.expediteurTel || ''}
                  onChange={(e) => handleInputChange('expediteurTel', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="+227 90 00 00 00"
                />
              </div>
            </div>
          </div>

          {/* Destinataire */}
          <div className="bg-green-50 p-6 rounded-xl border-2 border-green-200">
            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
              <User size={20} className="text-green-600" />
              Informations Destinataire
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={nouveauColis.destinataireNom || ''}
                  onChange={(e) => handleInputChange('destinataireNom', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="Ex: Fatima Hassan"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Téléphone *</label>
                <input
                  type="tel"
                  required
                  value={nouveauColis.destinataireTel || ''}
                  onChange={(e) => handleInputChange('destinataireTel', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="+227 91 00 00 00"
                />
              </div>
            </div>
          </div>

          {/* Trajet */}
          <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-purple-600" />
              Trajet
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Ville de départ *</label>
                <select
                  required
                  value={nouveauColis.villeDepart || ''}
                  onChange={(e) => handleInputChange('villeDepart', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                >
                  <option value="">Sélectionner...</option>
                  <option value="Niamey">Niamey</option>
                  <option value="Maradi">Maradi</option>
                  <option value="Zinder">Zinder</option>
                  <option value="Tahoua">Tahoua</option>
                  <option value="Agadez">Agadez</option>
                  <option value="Dosso">Dosso</option>
                  <option value="Diffa">Diffa</option>
                  <option value="Tillabéri">Tillabéri</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Ville de destination *</label>
                <select
                  required
                  value={nouveauColis.villeDestination || ''}
                  onChange={(e) => handleInputChange('villeDestination', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                >
                  <option value="">Sélectionner...</option>
                  <option value="Niamey">Niamey</option>
                  <option value="Maradi">Maradi</option>
                  <option value="Zinder">Zinder</option>
                  <option value="Tahoua">Tahoua</option>
                  <option value="Agadez">Agadez</option>
                  <option value="Dosso">Dosso</option>
                  <option value="Diffa">Diffa</option>
                  <option value="Tillabéri">Tillabéri</option>
                </select>
              </div>
            </div>
          </div>

          {/* Détails du colis */}
          <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
              <Package size={20} className="text-gray-600" />
              Détails du Colis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Type de colisage *</label>
                <select
                  required
                  value={nouveauColis.typeColisage || ''}
                  onChange={(e) => handleInputChange('typeColisage', e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                >
                  <option value="Enveloppe">Enveloppe</option>
                  <option value="Petit colis">Petit colis (-5kg)</option>
                  <option value="Moyen colis">Moyen colis (-20kg)</option>
                  <option value="Grand colis">Grand colis (+20kg)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Poids (kg) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={nouveauColis.poids || ''}
                  onChange={(e) => handleInputChange('poids', parseFloat(e.target.value))}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="0.0"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Valeur déclarée (F CFA)</label>
                <input
                  type="number"
                  value={nouveauColis.valeurDeclaree || ''}
                  onChange={(e) => handleInputChange('valeurDeclaree', parseFloat(e.target.value))}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                  placeholder="Optionnel"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-700 mb-2">Description du contenu *</label>
              <input
                type="text"
                required
                value={nouveauColis.description || ''}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50"
                placeholder="Ex: Documents administratifs, vêtements, etc."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Remarques spéciales</label>
              <textarea
                value={nouveauColis.remarques || ''}
                onChange={(e) => handleInputChange('remarques', e.target.value)}
                rows={2}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 resize-none"
                placeholder="Ex: Fragile, À manipuler avec précaution..."
              />
            </div>
          </div>

          {/* Tarif - Saisie manuelle */}
          <div className="bg-yellow-50 border-2 border-nijma-orange p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign size={20} className="text-nijma-dark" />
              <div>
                <p className="text-sm text-gray-700 font-bold">Tarif (FCFA) *</p>
                <p className="text-xs text-gray-500">Politique tarifaire en cours de définition - Saisie manuelle</p>
              </div>
            </div>
            <input
              type="number"
              required
              value={nouveauColis.tarif || ''}
              onChange={(e) => handleInputChange('tarif', parseFloat(e.target.value))}
              className="w-full px-4 py-3 bg-white border-2 border-nijma-orange rounded-xl focus:outline-none focus:ring-2 focus:ring-nijma-orange/50 font-bold text-xl"
              placeholder="Saisir le montant"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors font-bold text-gray-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-nijma-orange hover:bg-yellow-300 text-nijma-dark rounded-xl transition-colors font-bold flex items-center gap-2"
            >
              <FileText size={20} />
              Générer le Coupon
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnregistrementColis;
