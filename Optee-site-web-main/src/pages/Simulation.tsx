import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Home, Building2, Factory, Construction, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const buildingTypes = [
  { id: 'bureau', label: 'Bureaux', icon: Building2 },
  { id: 'logement', label: 'Logement collectif', icon: Home },
  { id: 'commerce', label: 'Commerce', icon: Factory },
  { id: 'autre', label: 'Autre', icon: Construction },
];

const projectReasons = [
  { id: 'isolation', label: 'Isolation (murs, toiture, plancher)' },
  { id: 'chauffage', label: 'Remplacement du Chauffage/CVC' },
  { id: 'gtb', label: 'Installation GTB' },
  { id: 'global', label: 'Rénovation globale' },
  { id: 'audit', label: 'Audit énergétique complet' },
];

export default function Simulation() {
  const [step, setStep] = useState(1);
  const [progressWidth, setProgressWidth] = useState(0);
  
  // States to keep answers
  const [buildingType, setBuildingType] = useState('');
  const [surface, setSurface] = useState('');
  const [dpe, setDpe] = useState('');
  const [projectReason, setProjectReason] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);

  // Contact capture states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Update progress bar smoothly when step changes
  useEffect(() => {
    // Small delay so the transition triggers after initial render
    const timer = setTimeout(() => {
      setProgressWidth((step / 4) * 100);
    }, 50);
    return () => clearTimeout(timer);
  }, [step]);

  const handleSimulationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const templateNotif = import.meta.env.VITE_EMAILJS_TEMPLATE_NOTIF;
    const templateClient = import.meta.env.VITE_EMAILJS_TEMPLATE_CLIENT;

    const templateParams = {
      user_firstname: 'Prospect',
      user_lastname: name,
      user_email: email,
      user_company: buildingType,
      contact_reason: 'Simulation de projet',
      message: `Nouvelle simulation en ligne :\n- Bâtiment: ${buildingType}\n- Surface: ${surface} m²\n- DPE: ${dpe}\n- Projet: ${projectReason}\n- Téléphone prospect: ${phone}`
    };

    Promise.all([
      emailjs.send(serviceId, templateClient, templateParams, { publicKey }),
      emailjs.send(serviceId, templateNotif, templateParams, { publicKey })
    ]).then(
      () => {
        setSubmitted(true);
        setIsSubmitting(false);
      },
      (err) => {
        console.error('FAILED...', err);
        setError(true);
        setIsSubmitting(false);
      }
    );
  };

  // Step 1: Building type
  const renderStep1 = () => (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">Quel est le type de votre bâtiment ?</h2>
      <p className="text-navy-600 mb-8">Cette information nous permet de cibler les aides spécifiques à votre secteur.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {buildingTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => { setBuildingType(type.label); setStep(2); }}
            className={`flex flex-col items-center justify-center p-6 border-2 rounded-2xl transition-all duration-200 hover:border-green-500 hover:bg-green-50/50 ${buildingType === type.label ? 'border-green-500 bg-green-50/50' : 'border-navy-100 bg-white'}`}
          >
            <type.icon className="w-10 h-10 text-navy-500 mb-3" />
            <span className="font-semibold text-navy-800">{type.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  // Step 2: Surface & DPE
  const renderStep2 = () => (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">Quelques détails sur votre bâtiment</h2>
      <p className="text-navy-600 mb-8">Plus nous avons d'informations, plus notre simulation d'aides sera précise.</p>
      
      <div className="space-y-6 max-w-lg mx-auto text-left">
        <div>
          <label className="block text-sm font-medium text-navy-700 mb-1.5">Surface approximative (en m²)</label>
          <input 
            type="number" 
            value={surface}
            onChange={(e) => setSurface(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-green-500 outline-none" 
            placeholder="Ex: 500" 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-navy-700 mb-1.5">DPE actuel</label>
          <select 
            value={dpe}
            onChange={(e) => setDpe(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-green-500 outline-none"
          >
            <option value="">Sélectionnez le DPE</option>
            {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Je ne sais pas'].map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <button 
          disabled={!surface || !dpe}
          onClick={() => setStep(3)}
          className="w-full inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continuer
          <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );

  // Step 3: Project needs
  const handleStep3Click = (reasonLabel: string) => {
    setProjectReason(reasonLabel);
    setIsCalculating(true);
    // Simulation d'un temps de calcul pour l'animation
    setTimeout(() => {
      setIsCalculating(false);
      setStep(4);
    }, 2000);
  };

  const renderStep3 = () => (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">Quel est votre projet principal ?</h2>
      <div className="grid gap-3 max-w-lg mx-auto">
        {projectReasons.map((reason) => (
          <button
            key={reason.id}
            onClick={() => handleStep3Click(reason.label)}
            className="flex items-center justify-between p-4 border-2 border-navy-100 rounded-xl hover:border-green-500 hover:bg-green-50/50 transition-all w-full text-left"
          >
            <span className="font-semibold text-navy-800">{reason.label}</span>
            <ArrowRight className="w-5 h-5 text-navy-400" />
          </button>
        ))}
      </div>
    </div>
  );

  // Step 4: Redirection / Contact page
  const renderStep4 = () => {
    // Faux calcul pour le visuel flou en arrière-plan
    const savings = parseInt(surface || '0') * 15;
    const aides = parseInt(surface || '0') * 20;

    return (
      <div className="animate-fade-in text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-6">Aperçu de vos résultats</h2>
        
        {/* Résultat partiel visible */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-12 max-w-2xl mx-auto shadow-sm">
           <h3 className="text-lg font-semibold text-green-800 mb-2">Bonne nouvelle ! 🎉</h3>
           <p className="text-green-700">Votre bâtiment de <strong>{surface} m²</strong> est éligible à plusieurs subventions ciblées pour votre projet de <strong>{projectReason?.toLowerCase()}</strong>.</p>
        </div>

        <div className="relative max-w-2xl mx-auto h-[400px]">
          
          {/* Arrière-plan flou (Fake dashboard) */}
          <div className="absolute inset-0 select-none pointer-events-none filter blur-[6px] opacity-60 space-y-6 pt-4 transition-all">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-white border border-green-200 rounded-2xl shadow-sm">
                <p className="text-sm font-medium text-navy-600 mb-2">Montant des aides</p>
                <p className="text-4xl font-bold text-green-500">~{aides.toLocaleString('fr-FR')} €</p>
              </div>
              <div className="p-6 bg-white border border-blue-200 rounded-2xl shadow-sm">
                <p className="text-sm font-medium text-navy-600 mb-2">Économies sur facture</p>
                <p className="text-4xl font-bold text-blue-500">~{savings.toLocaleString('fr-FR')} € / an</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-navy-100 text-left shadow-sm">
               <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
               <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
               <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>

          {/* Modal de Lead Gen en premier plan */}
          <div className="absolute inset-x-0 -top-8 flex items-start justify-center z-10 px-4">
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-navy-100 w-full max-w-md animate-slide-up">
              {submitted ? (
                <div className="py-6">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-navy-900 mb-2">Demande envoyée !</h3>
                  <p className="text-navy-600 text-sm">Un expert va analyser vos données et vous recontactera très rapidement avec votre étude complète sur votre téléphone.</p>
                  <Link to="/" className="mt-8 inline-flex items-center text-green-500 font-medium hover:text-green-600">
                    Retour à l'accueil
                  </Link>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-navy-900 mb-2">Afficher l'intégralité de vos résultats</h3>
                  <p className="text-navy-500 text-sm mb-6">Laissez vos coordonnées pour qu'un expert vous transmette votre étude chiffrée gratuite.</p>
                  
                  <form onSubmit={handleSimulationSubmit} className="space-y-4 text-left">
                    {error && (
                      <div className="p-3 bg-red-50 text-red-600 rounded-xl border border-red-100 text-xs">
                        Une erreur est survenue. L'envoi EmailJS a échoué.
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-medium text-navy-700 mb-1">Nom ou Entreprise</label>
                      <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-green-500 outline-none text-sm bg-gray-50 focus:bg-white transition-colors" placeholder="Jean Dupont" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-navy-700 mb-1">Email</label>
                        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-green-500 outline-none text-sm bg-gray-50 focus:bg-white transition-colors" placeholder="email@ext.com" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-navy-700 mb-1">Téléphone</label>
                        <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-green-500 outline-none text-sm bg-gray-50 focus:bg-white transition-colors" placeholder="06 12 34 56 78" />
                      </div>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="w-full inline-flex items-center justify-center px-6 py-3.5 mt-2 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all shadow-lg shadow-green-500/25 disabled:opacity-75 disabled:cursor-not-allowed">
                      {isSubmitting ? 'Génération...' : 'Voir mes résultats détaillés'}
                      {!isSubmitting && <ArrowRight className="w-4 h-4 ml-2" />}
                    </button>
                    <p className="text-[10px] text-center text-navy-400 mt-3 flex justify-center items-center gap-1">
                      🔒 Données sécurisées, aucun spam.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getProgress = () => {
    return progressWidth;
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-2">
            {step > 1 ? (
              <button 
                onClick={() => setStep(step - 1)}
                className="text-sm font-medium text-navy-500 hover:text-navy-900 inline-flex items-center"
              >
                ← Retour
              </button>
            ) : (
              <Link 
                to="/"
                className="text-sm font-medium text-navy-500 hover:text-navy-900 inline-flex items-center"
              >
                ← Retour à l'accueil
              </Link>
            )}
            <span className="text-sm font-medium text-navy-400">Étape {step} sur 4</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all duration-500 ease-out" 
              style={{ width: `${getProgress()}%` }} 
            />
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="text-center">
          {isCalculating ? (
            <div key="loader" className="py-20 animate-fade-in flex flex-col items-center justify-center">
              <div className="w-16 h-16 border-4 border-green-200 border-t-green-500 rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-bold text-navy-900 mb-2">Analyse de vos données...</h2>
              <p className="text-navy-500">Recherche des aides disponibles pour votre bâtiment.</p>
            </div>
          ) : (
            <div key={step}>
              {step === 1 && renderStep1()}
              {step === 2 && renderStep2()}
              {step === 3 && renderStep3()}
              {step === 4 && renderStep4()}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}