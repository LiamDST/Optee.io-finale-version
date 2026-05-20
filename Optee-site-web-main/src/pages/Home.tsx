import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, BarChart3, FileText, Users,
  TrendingUp, Shield, CheckCircle2, ChevronRight, Star, Play,
  Send, Mail, MessageSquare, Search, MapPin, Lightbulb,
  Thermometer, Zap, Home as HomeIcon, Euro, Target, Download
} from 'lucide-react';
import { AiLoader } from '../components/ui/ai-loader';

const benefits = [
  { icon: Building2, title: 'Analyse automatique', description: 'Renseignez une adresse et obtenez instantanément un diagnostic complet du bâtiment.' },
  { icon: BarChart3, title: 'Travaux prioritaires', description: 'Identifiez les opérations les plus rentables grâce à notre moteur d\'analyse.' },
  { icon: TrendingUp, title: 'Aides & économies', description: 'Estimez précisément les aides financières et les économies d\'énergie réalisables.' },
  { icon: FileText, title: 'Briefs techniques', description: 'Générez automatiquement des cahiers des charges prêts à envoyer.' },
  { icon: Users, title: 'Appels d\'offres simplifiés', description: 'Lancez vos consultations auprès d\'entreprises qualifiées en quelques clics.' },
  { icon: Shield, title: 'Données fiables', description: 'Des données bâtimentaires certifiées et mises à jour en temps réel.' },
];

const steps = [
  { step: '01', title: 'Ciblez vos prospects', description: 'Definissez vos preferences clients par IA ou manuellement avec nos filtres pour cibler precisement les batiments, entreprises et decideurs que vous souhaitez prospecter.' },
  { step: '02', title: 'L\'IA analyse et contacte', description: 'Notre IA identifie les meilleures opportunites, redige des messages personnalises et demarche vos prospects de maniere proactive.' },
  { step: '03', title: 'Convertissez sans effort', description: 'Recevez des leads qualifies, suivez les conversations en temps reel et concluez vos projets plus rapidement.' },
];

const testimonials = [
  { name: 'Marie Dupont', role: 'Directrice Asset Management', company: 'Nexity', text: 'Optee nous a permis de diviser par 4 le temps d\'analyse de notre parc. Les recommandations sont précises et actionnables immédiatement.' },
  { name: 'Thomas Laurent', role: 'Responsable Développement Durable', company: 'Gecina', text: 'La plateforme est d\'une simplicité remarquable. En quelques clics, nous avons une vision claire des priorités de rénovation.' },
  { name: 'Sophie Martin', role: 'Bureau d\'études thermiques', company: 'BET Énergie+', text: 'Les briefs techniques générés automatiquement sont d\'une qualité professionnelle. Un gain de temps considérable pour nos équipes.' },
];

const testimonials2 = [
  { name: 'Pierre Delmas', role: 'Directeur Technique', company: 'Nexity', text: "En 30 minutes de démo, on a identifié plus de 180 000€ d'aides mobilisables. On a signé dans la semaine." },
  { name: 'Sophie Laurent', role: 'Asset Manager', company: 'Icade', text: "Ce qui nous prenait 3 semaines d'audit se fait en 30 secondes. Optee a transformé notre façon de travailler." },
  { name: 'Marc Arnaud', role: 'Responsable Patrimoine', company: 'Vinci', text: "120 chantiers structurés simultanément. Le tableau de bord est un vrai game changer pour notre équipe." },
  { name: 'Julie Renaud', role: 'Directrice Patrimoine', company: 'Sogeprom', text: "98 000€ de CEE sur un seul immeuble de bureaux. Le ROI a été atteint en 18 mois. Résultat inespéré." },
];

const stats = [
  { value: '3 500+', label: 'Projets lancés' },
  { value: '850M€', label: 'Travaux identifiés' },
  { value: '45%', label: 'Économies moyennes' },
  { value: '2 min', label: 'Temps d\'analyse' },
];

const partnerLogos = [
  <svg key="nexity" height="28" viewBox="0 0 130 40" fill="none" className="h-8 max-w-full"><rect width="6" height="40" rx="3" fill="#E30613" /><text x="14" y="29" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="22" fill="currentColor" letterSpacing="-0.5">NEXITY</text></svg>,
  <svg key="bouygues" height="36" viewBox="0 0 210 44" fill="none" className="h-10 max-w-full"><circle cx="16" cy="22" r="14" fill="#009fe3" /><circle cx="16" cy="22" r="8" fill="#fff" /><circle cx="16" cy="22" r="4" fill="#009fe3" /><text x="38" y="18" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="13" fill="currentColor">BOUYGUES</text><text x="38" y="34" fontFamily="Arial,sans-serif" fontWeight="400" fontSize="11" fill="currentColor" letterSpacing="1">IMMOBILIER</text></svg>,
  <svg key="vinci" height="36" viewBox="0 0 180 44" fill="none" className="h-10 max-w-full"><polygon points="0,42 16,2 32,42" fill="#ffcc00" /><text x="40" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="20" fill="currentColor">VINCI</text><text x="40" y="42" fontFamily="Arial,sans-serif" fontWeight="400" fontSize="11" fill="currentColor" letterSpacing="1">IMMOBILIER</text></svg>,
  <svg key="icade" height="28" viewBox="0 0 110 40" fill="none" className="h-8 max-w-full"><rect x="0" y="8" width="5" height="24" rx="2.5" fill="#00a651" /><rect x="8" y="0" width="5" height="40" rx="2.5" fill="#00a651" /><text x="20" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="22" fill="currentColor">ICADE</text></svg>,
  <svg key="sogeprom" height="36" viewBox="0 0 210 44" fill="none" className="h-10 max-w-full"><rect width="38" height="38" rx="8" fill="#e2001a" y="3" /><text x="9" y="29" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="17" fill="#fff">SG</text><text x="46" y="27" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="19" fill="currentColor">SOGEPROM</text></svg>,
  <svg key="kaufman" height="36" viewBox="0 0 200 44" fill="none" className="h-10 max-w-full"><rect width="38" height="38" rx="5" fill="#003087" y="3" /><text x="7" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="16" fill="#fff">K&B</text><text x="46" y="20" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="13" fill="currentColor">KAUFMAN</text><text x="46" y="35" fontFamily="Arial,sans-serif" fontWeight="400" fontSize="11" fill="currentColor">&amp; BROAD</text></svg>,
  <svg key="altarea" height="28" viewBox="0 0 150 40" fill="none" className="h-8 max-w-full"><polygon points="20,2 38,40 2,40" fill="#e63c21" /><text x="46" y="28" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="20" fill="currentColor">ALTAREA</text></svg>,
  <svg key="gecina" height="28" viewBox="0 0 130 40" fill="none" className="h-8 max-w-full"><circle cx="16" cy="20" r="15" fill="#1b3a6b" /><text x="7" y="25" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="13" fill="#fff">G</text><text x="36" y="27" fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="19" fill="currentColor">GECINA</text></svg>,
];

export default function Home() {
  const [prospectionMode, setProspectionMode] = useState<'manuel' | 'ia'>('ia');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => observer.observe(el));
    }, 100);
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, []);

  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500 rounded-full filter blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500 rounded-full filter blur-[128px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Performance<br />
                énergétique.<br />
                <span className="text-green-400">Réinventée.</span>
              </h1>
              <p className="text-lg text-navy-200 leading-relaxed mb-8 max-w-lg">
                En 30 secondes, identifiez tous les travaux possibles sur vos bâtiments. Sans audit. Sans engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/estimer-mon-projet" className="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white text-base font-semibold rounded-full hover:bg-green-600 transition-all duration-200 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-0.5">
                  Estimer mon projet
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/solutions" className="inline-flex items-center justify-center gap-2 px-6 py-4 text-white/90 font-medium rounded-full hover:text-white hover:bg-white/10 transition-all duration-200">
                  <Play className="w-5 h-5" />
                  Voir la demo
                </Link>
              </div>
            </div>

            <div className="hidden lg:block animate-slide-up">
              <div className="relative">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="space-y-4">
                    <div className="bg-navy-800/50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-navy-300">Score énergétique</span>
                        <span className="text-green-400 font-semibold text-sm">+45%</span>
                      </div>
                      <div className="w-full h-2 bg-navy-700 rounded-full">
                        <div className="w-3/4 h-2 bg-gradient-to-r from-green-500 to-green-400 rounded-full" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-navy-800/50 rounded-xl p-4">
                        <p className="text-navy-400 text-xs mb-1">ROI estimé</p>
                        <p className="text-white font-bold text-lg">4.2 ans</p>
                      </div>
                      <div className="bg-navy-800/50 rounded-xl p-4">
                        <p className="text-navy-400 text-xs mb-1">Économies/an</p>
                        <p className="text-green-400 font-bold text-lg">38 200€</p>
                      </div>
                    </div>
                    <div className="bg-navy-800/50 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">5 opérations identifiées</p>
                          <p className="text-navy-400 text-xs">3 aides disponibles</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-green-500 rounded-xl px-4 py-2 shadow-lg animate-float">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-white" />
                    <span className="text-sm font-semibold text-white">Analyse complète</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="bg-navy-50 py-20 lg:py-24 border-b border-navy-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-200 rounded-full filter blur-[150px] transform translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative reveal">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 font-semibold text-sm rounded-full mb-4">
              Produit
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
              Voyez Optee en action.
            </h2>
            <p className="text-lg text-navy-600 max-w-2xl mx-auto">
              30 secondes pour analyser un bâtiment. Une vidéo parle plus que des mots.
            </p>
          </div>
          
          <div className="relative mx-auto rounded-xl animate-slide-up shadow-2xl overflow-hidden bg-navy-900 w-full" style={{ paddingBottom: 'calc(59.90566037735849% + 41px)' }}>
            {/* macOS Chrome Header */}
            <div className="absolute top-0 left-0 right-0 h-[41px] bg-[#2d3748] flex items-center px-4 border-b border-white/10 z-10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="mx-auto bg-black/20 text-white/70 text-xs px-4 py-1 rounded-md max-w-xs w-full text-center truncate">
                app.optee.io — Démo interactive
              </div>
              <div className="w-[52px]" /> {/* Spacer to balance dots */}
            </div>
            
            {/* Arcade Iframe */}
            <iframe 
              className="absolute top-[41px] left-0 w-full h-[calc(100%-41px)]"
              src="https://demo.arcade.software/pcTKpp7ovPp3XSo2QZLc?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=false" 
              allowFullScreen 
              allow="clipboard-write"
              frameBorder="0" 
              loading="lazy" 
              title="Optee interactive demo">
            </iframe>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-navy-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 reveal">
          <p className="text-center text-navy-500 text-sm font-medium mb-8">
            Plus de 3 500 projets lances avec Optee
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-navy-900">{stat.value}</p>
                <p className="text-sm text-navy-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Logos Clients - ProjetA style */}
      <div className="bg-white border-b border-navy-100 py-12 overflow-hidden">
        <p className="text-center text-navy-500 text-sm font-medium mb-8">Ils nous font déjà confiance</p>
        <div className="relative w-full">
          <div className="flex animate-marquee gap-16 px-8 w-fit">
            {[...partnerLogos, ...partnerLogos].map((logo, idx) => (
              <div key={`logo-top-${idx}`} className="flex-shrink-0 grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-110 cursor-pointer">
                {logo}
              </div>
            ))}
          </div>
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </div>

      <section className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-navy-950 via-[#0a1628] to-navy-950 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full filter blur-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* Toggle Manuel / IA */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-1 shadow-lg">
              <button
                onClick={() => setProspectionMode('manuel')}
                className={`relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  prospectionMode === 'manuel'
                    ? 'bg-green-500 text-navy-950 shadow-lg shadow-green-500/30'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Search className="w-4 h-4 inline mr-2 -mt-0.5" />
                Mode Manuel
              </button>
              <button
                onClick={() => setProspectionMode('ia')}
                className={`relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  prospectionMode === 'ia'
                    ? 'bg-green-500 text-navy-950 shadow-lg shadow-green-500/30'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Send className="w-4 h-4 inline mr-2 -mt-0.5" />
                Mode IA
              </button>
            </div>
          </div>

          {prospectionMode === 'manuel' ? (
            /* ========== MODE MANUEL ========== */
            <div className="animate-fade-in">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                  Prospectez par{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-300">filtres intelligents.</span>
                </h2>
                <p className="text-lg text-navy-300 leading-relaxed max-w-2xl mx-auto">
                  Sélectionnez manuellement vos critères pour identifier les meilleurs prospects et générer des plans de travaux sur mesure avec estimations des subventions et ROI.
                </p>
              </div>

              <div className="grid lg:grid-cols-5 gap-8">
                {/* Left - Filters Panel */}
                <div className="lg:col-span-2 space-y-5">
                  <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-2xl p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-green-400" />
                      Localisation
                    </h3>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                      <input
                        type="text"
                        placeholder="Adresse du bâtiment, code postal, ville..."
                        className="w-full bg-white/10 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder:text-navy-400 focus:outline-none focus:border-green-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-2xl p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Target className="w-4 h-4 text-green-400" />
                      Types de travaux
                    </h3>
                    <div className="space-y-3">
                      {[
                        { icon: Thermometer, label: 'Chauffage (CVC)', sub: 'Chaudière, PAC, climatisation' },
                        { icon: Lightbulb, label: 'Éclairage', sub: 'LED, détecteurs, bornes' },
                        { icon: HomeIcon, label: 'Isolation', sub: 'Toiture, murs, planchers' },
                        { icon: Zap, label: 'Audit énergétique', sub: 'DPE, diagnostic global' },
                        { icon: FileText, label: 'GTB', sub: 'Gestion technique bâtiment' },
                      ].map((item) => (
                        <label key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-green-500/30 cursor-pointer transition-all group">
                          <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/10 text-green-500 focus:ring-green-500/30" />
                          <div>
                            <p className="text-white text-sm font-medium group-hover:text-green-400 transition-colors">{item.label}</p>
                            <p className="text-navy-400 text-xs">{item.sub}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/[0.05] backdrop-blur-md border border-white/10 rounded-2xl p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Euro className="w-4 h-4 text-green-400" />
                      Estimation &amp; Envoi
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                        <p className="text-green-400 text-sm font-medium">Subventions estimées</p>
                        <p className="text-white text-2xl font-bold mt-1">42 000€</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs bg-white/10 text-navy-300 px-2 py-1 rounded-full">CEE : 18 400€</span>
                          <span className="text-xs bg-white/10 text-navy-300 px-2 py-1 rounded-full">MaPrimeRénov' : 14 200€</span>
                          <span className="text-xs bg-white/10 text-navy-300 px-2 py-1 rounded-full">Aides locales : 9 400€</span>
                        </div>
                      </div>
                      <div className="bg-white/10 border border-white/10 rounded-xl p-4">
                        <p className="text-navy-300 text-sm">ROI estimé du projet <span className="text-green-400 font-bold">3.2 ans</span></p>
                      </div>
                      <button className="w-full inline-flex items-center justify-center gap-2 bg-green-500 text-navy-950 font-semibold rounded-xl px-5 py-3 hover:bg-green-400 transition-all shadow-lg shadow-green-500/20">
                        <Download className="w-4 h-4" />
                        Générer le plan de travaux
                      </button>
                      <button className="w-full inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold rounded-xl px-5 py-3 hover:bg-white/20 border border-white/10 transition-all">
                        <Mail className="w-4 h-4" />
                        Envoyer au prospect qualifié
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right - Results Preview */}
                <div className="lg:col-span-3">
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 h-full">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-white font-semibold">Prospects qualifiés</h3>
                      <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full font-medium">3 résultats</span>
                    </div>

                    <div className="space-y-4">
                      {[
                        { name: 'Nexity - Paris 8e', addr: '12 Rue de la Paix, 75002 Paris', score: 94, subventions: '18 400€', roi: '2.8 ans', type: 'Chauffage, Isolation' },
                        { name: 'Gecina - La Défense', addr: '1 Place des Saisons, 92400', score: 87, subventions: '32 500€', roi: '3.1 ans', type: 'Éclairage, GTB' },
                        { name: 'Vinci - Levallois', addr: '8 Rue d\'Alsace, 92300 Levallois', score: 76, subventions: '12 800€', roi: '4.0 ans', type: 'Audit, Isolation' },
                      ].map((prospect, i) => (
                        <div key={i} className="bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 rounded-xl p-4 transition-all cursor-pointer group">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="text-white font-medium text-sm group-hover:text-green-400 transition-colors">{prospect.name}</p>
                              <p className="text-navy-400 text-xs mt-0.5">{prospect.addr}</p>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                              prospect.score >= 90 ? 'bg-green-500/20 text-green-400' :
                              prospect.score >= 80 ? 'bg-blue-500/20 text-blue-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>{prospect.score}%</span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full">{prospect.type}</span>
                            <span className="text-xs bg-white/10 text-navy-300 px-2 py-0.5 rounded-full">{prospect.subventions} subv.</span>
                            <span className="text-xs bg-white/10 text-navy-300 px-2 py-0.5 rounded-full">ROI {prospect.roi}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ========== MODE IA ========== */
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                    L'IA qui prospecte{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-300">a votre place.</span>
                  </h2>

                  <p className="text-lg text-navy-300 leading-relaxed mb-8 max-w-lg">
                    Notre IA apprend votre entreprise, vos preferences clients, vos cibles ideales. Elle identifie les leads les plus pertinents, analyse leur contexte et redige des emails sur-mesure pour demarcher a votre place.
                  </p>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Send className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium mb-1">Demarchage proactif</p>
                        <p className="text-navy-400 text-sm leading-relaxed">L'IA contacte automatiquement les prospects que nous identifions, au bon moment, avec le bon message.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Mail className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium mb-1">Emails ultra-personnalises</p>
                        <p className="text-navy-400 text-sm leading-relaxed">Chaque message est calibre selon le profil du prospect, son batiment et les opportunites detectees.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MessageSquare className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium mb-1">Conversations intelligentes</p>
                        <p className="text-navy-400 text-sm leading-relaxed">L'IA engage et maintient le dialogue avec vos leads jusqu'a la prise de rendez-vous qualifie.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="relative flex items-center gap-6">
                    <div className="relative w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-500/15 to-cyan-500/10 rounded-full filter blur-[60px]" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <AiLoader size={160} text="Prospecting" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="opacity-0 animate-cardReveal1">
                        <div className="bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-xl px-3 py-2.5 flex items-center gap-2.5 shadow-lg">
                          <div className="w-7 h-7 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                            <Building2 className="w-3.5 h-3.5 text-green-400" />
                          </div>
                          <div>
                            <p className="text-white text-[11px] font-medium leading-tight">Nexity - Paris 8e</p>
                            <p className="text-green-400 text-[10px]">Score 94%</p>
                          </div>
                        </div>
                      </div>

                      <div className="opacity-0 animate-cardReveal2">
                        <div className="bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-xl px-3 py-2.5 flex items-center gap-2.5 shadow-lg">
                          <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                            <Mail className="w-3.5 h-3.5 text-blue-400" />
                          </div>
                          <div>
                            <p className="text-white text-[11px] font-medium leading-tight">Email envoye</p>
                            <p className="text-blue-400 text-[10px]">Ouvert il y a 2min</p>
                          </div>
                        </div>
                      </div>

                      <div className="opacity-0 animate-cardReveal3">
                        <div className="bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-xl px-3 py-2.5 flex items-center gap-2.5 shadow-lg">
                          <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                            <Users className="w-3.5 h-3.5 text-cyan-400" />
                          </div>
                          <div>
                            <p className="text-white text-[11px] font-medium leading-tight">Gecina - La Defense</p>
                            <p className="text-cyan-400 text-[10px]">RDV confirme</p>
                          </div>
                        </div>
                      </div>

                      <div className="opacity-0 animate-cardReveal4">
                        <div className="bg-white/[0.07] backdrop-blur-md border border-white/10 rounded-xl px-3 py-2.5 flex items-center gap-2.5 shadow-lg">
                          <div className="w-7 h-7 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                            <MessageSquare className="w-3.5 h-3.5 text-green-400" />
                          </div>
                          <div>
                            <p className="text-white text-[11px] font-medium leading-tight">BET Energie+</p>
                            <p className="text-green-400 text-[10px]">Reponse recue</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ======== SPLITS: Diagnostic DPE, Financement, Marketplace (ProjetA) ======== */}
      <section className="bg-white">
        {/* Split 1 — DPE Diagnostic */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal-left">
              <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 font-semibold text-sm rounded-full mb-4">
                Diagnostic
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6">
                Votre DPE, optimisé automatiquement.
              </h2>
              <p className="text-navy-600 text-lg leading-relaxed mb-6">
                Optee croise 150+ données officielles pour simuler votre DPE actuel et calculer le scénario de rénovation optimal selon votre budget.
              </p>
              <Link to="/solutions" className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors">
                Tester gratuitement
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="reveal-right">
              <div className="bg-navy-50 rounded-2xl p-6 sm:p-8 border border-navy-100">
                <p className="text-navy-500 text-sm font-semibold mb-6">Simulation DPE</p>
                <div className="space-y-3">
                  {[
                    { letter: 'G', color: '#ef4444', width: '100%', value: '450+' },
                    { letter: 'F', color: '#f97316', width: '82%', value: '331' },
                    { letter: 'E', color: '#eab308', width: '64%', value: '251' },
                    { letter: 'D', color: '#84cc16', width: '46%', value: '181' },
                    { letter: 'C', color: '#22c55e', width: '30%', value: '91' },
                  ].map((item) => (
                    <div key={item.letter} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ background: item.color }}>{item.letter}</div>
                      <div className="flex-1 h-3 bg-navy-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: item.width, background: item.color }} />
                      </div>
                      <span className="text-navy-600 text-sm font-medium w-12 text-right">{item.value}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ background: '#1aab6d', boxShadow: '0 0 14px rgba(26,171,109,.5)' }}>B</div>
                    <div className="flex-1 h-3 bg-navy-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: '16%', background: '#1aab6d' }} />
                    </div>
                    <span className="text-green-600 text-sm font-bold w-12 text-right">↑ Cible</span>
                  </div>
                </div>
                <p className="text-navy-500 text-sm mt-4">
                  Classé <strong>E</strong> actuellement. Cible atteinte : classe <strong style={{ color: '#1aab6d' }}>B</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Split 2 — Financement */}
        <div className="bg-navy-50 border-y border-navy-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="reveal-right lg:order-2">
                <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 font-semibold text-sm rounded-full mb-4">
                  Financement
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6">
                  Jusqu'à 70% des travaux financés.
                </h2>
                <p className="text-navy-600 text-lg leading-relaxed mb-6">
                  CEE, MaPrimeRénov', aides locales… Optee identifie et cumule toutes les subventions mobilisables pour votre projet. En temps réel.
                </p>
                <Link to="/operations" className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors">
                  Voir les offres
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="reveal-left lg:order-1">
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy-100 shadow-lg">
                  <div className="mb-6">
                    <span className="text-4xl sm:text-5xl font-bold text-green-600" id="subsidyCounter">42 000€</span>
                    <p className="text-navy-500 text-sm mt-1">de subventions mobilisables estimées</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { icon: '💰', label: 'CEE Isolation', value: '+18 400€' },
                      { icon: '🏠', label: "MaPrimeRénov'", value: '+14 200€' },
                      { icon: '🌿', label: 'Aide Île-de-France', value: '+5 800€' },
                      { icon: '⚡', label: 'CEE Chauffage', value: '+3 600€' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-2 border-b border-navy-100 last:border-0">
                        <span className="text-navy-700 font-medium">
                          <span className="mr-2">{item.icon}</span>{item.label}
                        </span>
                        <span className="text-green-600 font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Split 3 — Marketplace */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal-left">
              <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 font-semibold text-sm rounded-full mb-4">
                Marketplace
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6">
                Lancez vos travaux en 4 étapes.
              </h2>
              <p className="text-navy-600 text-lg leading-relaxed mb-6">
                De l'analyse au chantier, Optee structure chaque étape. Brief technique, appel d'offres, entreprises RGE, suivi travaux.
              </p>
              <Link to="/marketplace" className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors">
                Voir la démo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="reveal-right">
              <div className="bg-navy-50 rounded-2xl p-6 sm:p-8 border border-navy-100 space-y-5">
                {[
                  { n: '1', title: 'Analyse automatique', sub: '150+ données en 10 secondes' },
                  { n: '2', title: 'Brief technique généré', sub: 'Document complet prêt à soumettre' },
                  { n: '3', title: "Appel d'offres marketplace", sub: '500+ entreprises RGE certifiées' },
                  { n: '4', title: 'Réception & suivi travaux', sub: 'Tableau de bord temps réel' },
                ].map((step) => (
                  <div key={step.n} className="flex items-center gap-4 bg-white rounded-xl p-4 border border-navy-100 shadow-sm hover:shadow-md hover:border-green-200 transition-all">
                    <div className="w-12 h-12 bg-navy-900 rounded-xl flex items-center justify-center text-green-400 font-bold text-lg flex-shrink-0">
                      {step.n}
                    </div>
                    <div>
                      <p className="text-navy-900 font-semibold">{step.title}</p>
                      <p className="text-navy-500 text-sm">{step.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Tout ce dont vous avez besoin pour rénover efficacement
            </h2>
            <p className="text-navy-600 text-lg">
              Une plateforme unique qui centralise l'analyse, la planification et l'exécution de vos projets de rénovation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white rounded-2xl p-6 border border-navy-100 hover:border-green-200 hover:shadow-lg hover:shadow-green-500/5 transition-all duration-300 group">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
                  <benefit.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{benefit.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Trois etapes pour transformer votre patrimoine
            </h2>
            <p className="text-navy-600 text-lg">
              De l'analyse à l'action, Optee vous guide à chaque étape.
            </p>
          </div>
          <div className="relative grid md:grid-cols-3 gap-8 reveal">
            <div className="hidden md:block absolute top-8 left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-px">
              <div className="w-full h-full bg-gradient-to-r from-green-400 via-green-300 to-green-400 opacity-30" />
              <div className="absolute top-1/2 left-0 w-2 h-2 -translate-y-1/2 rounded-full bg-green-400 animate-stepPulse" />
              <div className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400 animate-stepPulse" style={{ animationDelay: '0.7s' }} />
              <div className="absolute top-1/2 right-0 w-2 h-2 -translate-y-1/2 rounded-full bg-green-400 animate-stepPulse" style={{ animationDelay: '1.4s' }} />
            </div>
            {steps.map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-950 rounded-2xl mb-6 border border-navy-800 shadow-lg shadow-navy-950/50">
                  <span className="text-green-400 font-bold text-lg">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-3">{item.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed max-w-xs mx-auto">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/solutions" className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all duration-200 shadow-lg shadow-green-500/25">
              Explorer la plateforme
              <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-navy-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ils accelerent leur renovation avec Optee
            </h2>
            <p className="text-navy-300 text-lg">
              Des centaines de professionnels de l'immobilier nous font confiance.
            </p>
          </div>
        </div>

        <div className="relative flex flex-col gap-6 overflow-x-hidden group">
          <div className="flex animate-marquee gap-6 px-3 w-fit">
            {[...testimonials, ...testimonials, ...testimonials].map((t, idx) => (
              <div key={`t1-${idx}`} className="w-[320px] flex-shrink-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div>
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="text-navy-400 text-xs">{t.role}, {t.company}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex animate-marquee-reverse gap-6 px-3 w-fit">
            {[...testimonials2, ...testimonials2, ...testimonials2].map((t, idx) => (
              <div key={`t2-${idx}`} className="w-[320px] flex-shrink-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div>
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="text-navy-400 text-xs">{t.role}, {t.company}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-navy-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-navy-950 to-transparent z-10 pointer-events-none" />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto reveal">
          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 rounded-full filter blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500 rounded-full filter blur-[80px]" />
            </div>
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Découvrez Optee avec un expert
              </h2>
              <p className="text-navy-200 text-lg mb-8">
                Planifiez une démonstration gratuite et découvrez les opportunités de rénovation de votre parc immobilier.
              </p>
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white text-base font-semibold rounded-lg hover:bg-green-600 transition-all duration-200 shadow-lg shadow-green-500/25">
                Planifier une démo gratuite
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
