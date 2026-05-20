import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Video, Download } from 'lucide-react';

const articles = [
  { category: 'Guide', title: 'Le guide complet du Décret Tertiaire 2026', description: 'Tout comprendre sur les obligations, les échéances et les stratégies pour être conforme.', readTime: '12 min', image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { category: 'Étude de cas', title: 'Comment Gecina a réduit de 40% ses consommations', description: 'Retour d\'expérience sur la rénovation d\'un parc de 120 bâtiments tertiaires.', readTime: '8 min', image: 'https://images.pexels.com/photos/1098460/pexels-photo-1098460.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { category: 'Article', title: 'CEE 2026 : les changements à connaître', description: 'Nouvelles fiches, nouveaux montants et stratégie d\'optimisation des certificats d\'économie d\'énergie.', readTime: '6 min', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { category: 'Guide', title: 'Pompes à chaleur en tertiaire : le guide d\'achat', description: 'Technologies, dimensionnement, coûts et retours sur investissement pour les PAC professionnelles.', readTime: '10 min', image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { category: 'Webinar', title: 'Rénovation BBC Tertiaire : méthodologie et retours', description: 'Replay du webinar avec les experts de l\'ADEME sur les trajectoires bas carbone.', readTime: '45 min', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { category: 'Étude de cas', title: 'Rénovation d\'un campus universitaire de 50 000m²', description: 'Plan pluriannuel, financement mixte et résultats après 2 ans d\'exploitation.', readTime: '7 min', image: 'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

const resourceTypes = [
  { icon: BookOpen, label: 'Articles & Guides', count: '45+' },
  { icon: Video, label: 'Webinars', count: '12' },
  { icon: FileText, label: 'Études de cas', count: '28' },
  { icon: Download, label: 'Outils & Templates', count: '15' },
];

export default function Resources() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-navy-950">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ressources & Expertises
          </h1>
          <p className="text-navy-200 text-lg max-w-2xl mx-auto">
            Guides, études de cas et analyses pour maîtriser la rénovation énergétique des bâtiments professionnels.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-navy-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 reveal">
            {resourceTypes.map((r) => (
              <div key={r.label} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                <r.icon className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{r.count}</p>
                  <p className="text-xs text-navy-500">{r.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {articles.map((article) => (
              <article key={article.title} className="bg-white rounded-2xl overflow-hidden border border-navy-100 hover:shadow-lg transition-shadow group">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{article.category}</span>
                    <span className="text-xs text-navy-400">{article.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2 group-hover:text-green-600 transition-colors">{article.title}</h3>
                  <p className="text-sm text-navy-600 leading-relaxed">{article.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 border-2 border-navy-200 text-navy-800 font-semibold rounded-lg hover:border-navy-400 hover:bg-navy-50 transition-all">
              Voir toutes les ressources
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
