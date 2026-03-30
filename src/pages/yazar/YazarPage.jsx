import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import { authors } from '../../data/platforms';

export default function YazarPage() {
  const { id } = useParams();
  const author = authors.find(a => a.id === id);

  if (!author) {
    return (
      <div className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Yazar Bulunamadı</h1>
        <Link to="/" className="text-ab-accent mt-4 inline-block">Ana Sayfaya Dön</Link>
      </div>
    );
  }

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: author.name,
      jobTitle: author.title,
      description: author.bio,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: { '@type': 'Person', name: author.name },
    },
  ];

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={`${author.name} — ${author.title} | Almanya Bahis`}
        description={author.bio}
        path={`/yazar/${id}`}
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-gray-400">Yazar</span>
          <span>/</span>
          <span className="text-gray-400">{author.name}</span>
        </nav>

        {/* Profile Header */}
        <div className="glass rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-ab-green to-ab-accent flex items-center justify-center text-3xl font-bold text-white shrink-0">
              {author.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white">{author.name}</h1>
              <p className="text-ab-accent text-lg">{author.title}</p>
              <p className="text-gray-400 mt-2">{author.city} &bull; {author.experience} Deneyim &bull; {author.articleCount} Makale</p>

              <h2 className="text-xl font-bold text-white mt-6 mb-2">Hakkımda</h2>
              <p className="text-gray-300 leading-relaxed">{author.bio}</p>

              <div className="flex flex-wrap gap-3 mt-4 text-sm">
                <span className="text-gray-500">🎓 {author.education}</span>
                {author.certifications.map(cert => (
                  <span key={cert} className="text-gray-500">✅ {cert}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details Table */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Detaylar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Eğitim', value: author.education },
              { label: 'Şehir', value: author.city },
              { label: 'Deneyim', value: `${author.experience} bahis & iGaming içerik` },
              { label: 'Uzmanlık', value: author.expertise.join(', ') },
              { label: 'İletişim', value: `💙 ${author.twitter}` },
            ].map(item => (
              <div key={item.label} className="glass rounded-xl p-4">
                <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                <div className="text-white text-sm">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Expertise */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Uzmanlık Alanları</h2>
          <div className="flex flex-wrap gap-3">
            {author.expertise.map(exp => (
              <span key={exp} className="px-4 py-2 rounded-lg bg-ab-green/20 text-ab-accent font-medium">{exp}</span>
            ))}
          </div>
        </div>

        {/* Editorial Policy */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Editöryal Politika & Tarafsızlık Beyanı</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>• {author.name} tarafından yazılan tüm içerikler bağımsız araştırmaya dayalıdır.</li>
            <li>• Hiçbir platform bu yazara doğrudan ödeme yaparak içerik üretemez.</li>
            <li>• Affiliate komisyonları kazanılsa da platform puanlama kriterleri değişmez.</li>
            <li>• Tüm veriler Sofascore, Betexplorer ve resmi GGL kaynaklarından doğrulanmıştır.</li>
            <li>• Okuyucular hata veya eksiklik için iletisim@berlinkaplani.com adresine yazabilir.</li>
          </ul>
        </div>

        {/* Articles */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Bu Yazara Ait Makaleler</h2>
          <div className="space-y-3">
            {author.articles.map(article => (
              <Link
                key={article.slug}
                to={article.slug}
                className="flex items-center gap-3 glass rounded-xl p-4 hover:bg-white/[0.07] transition-colors"
              >
                <span className="text-ab-accent">→</span>
                <span className="text-white hover:text-ab-accent">{article.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
