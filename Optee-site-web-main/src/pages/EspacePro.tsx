import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, FileText, Shield, Clock,
  Database, Lock, Zap, CheckCircle2
} from 'lucide-react';

const proFeatures = [
  { icon: Database, title: 'Gestion de parc immobilier', description: 'Centralisez tous vos bâtiments sur une interface unique. Visualisez les performances et priorisez vos investissements.' },
  { icon: BarChart3, title: 'Tableaux de bord avancés', description: 'Accédez à des indicateurs détaillés : consommations, émissions CO2, budgets travaux et retours sur investissement.' },
  { icon: FileText, title: 'Rapports automatisés', description: 'Générez des rapports personnalisés pour vos comités de direction ou reporting réglementaire.' },
  { icon: Shield, title: 'Conformité réglementaire', description: 'Suivez votre conformité au Décret Tertiaire et Décret BACS avec des alertes proactives.' },
  { icon: Clock, title: 'Planification pluriannuelle', description: 'Construisez votre plan de travaux sur 5 à 10 ans avec une vision budgétaire claire.' },
  { icon: Lock, title: 'Sécurité & Confidentialité', description: 'Données hébergées en France, chiffrement de bout en bout et contrôle d\'accès granulaire.' },
];

const included = [
  'Accès illimité à la plateforme',
  'Analyse de parc complète',
  'Export des données et rapports',
  'Support dédié par téléphone',
  'Mises à jour réglementaires',
  'Formation équipe incluse',
  'API disponible',
  'Intégrations métier',
];

export default function EspacePro() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-navy-950">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-300 font-medium">Espace Professionnel</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            L'outil des professionnels de l'immobilier
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl mx-auto mb-8">
            Pilotez la rénovation de votre parc immobilier avec des outils d'analyse et de planification adaptés aux exigences des professionnels.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white text-base font-semibold rounded-lg hover:bg-green-600 transition-all shadow-lg shadow-green-500/25">
            Demander un accès Pro
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Des outils conçus pour les grands parcs
            </h2>
            <p className="text-navy-600 text-lg">
              Fonctionnalités avancées pour la gestion multi-sites et le pilotage stratégique.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 reveal">
            {proFeatures.map((f) => (
              <div key={f.title} className="group">
                <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-navy-100 transition-colors">
                  <f.icon className="w-6 h-6 text-navy-700" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{f.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 sm:p-12 border border-navy-100 shadow-sm reveal">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">Ce qui est inclus</h2>
              <p className="text-navy-600">Tout ce dont vous avez besoin, sans surprises.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {included.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-navy-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all shadow-lg shadow-green-500/25">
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
