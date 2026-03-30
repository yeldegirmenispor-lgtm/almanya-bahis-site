import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PlatformCard from '../../components/PlatformCard';
import { platforms, karsilastirmaPages } from '../../data/platforms';

const pageContent = {
  'en-iyi-almanya-bahis': {
    h1: 'En İyi Almanya Bahis Siteleri 2025',
    intro: 'GGL ve MGA lisanslı, Bundesliga oranlarında lider, güvenilir Almanya bahis platformlarının kapsamlı karşılaştırması.',
    filterFn: () => true,
  },
  'guvenilir-almanya-bahis': {
    h1: 'Güvenilir Almanya Bahis Siteleri 2025',
    intro: 'Güvenilirlik kriterleri ile değerlendirilen Almanya bahis siteleri. GGL lisansı, fon ayrımı ve bağımsız denetim ile test edilmiş platformlar.',
    filterFn: (p) => p.rating >= 8.5,
  },
  'ggl-lisansli-bahis': {
    h1: 'GGL Lisanslı Bahis Siteleri 2025',
    intro: 'Almanya\'nın resmi GGL (Gemeinsame Glücksspielbehörde der Länder) lisansına sahip bahis siteleri listesi ve karşılaştırması.',
    filterFn: (p) => p.license.includes('GGL'),
  },
  'almanya-vs-turkiye-bahis': {
    h1: 'Almanya vs Türkiye Bahis Siteleri Karşılaştırma',
    intro: 'Almanya GGL lisanslı bahis siteleri ile Türkiye merkezli bahis sitelerinin karşılaştırması. Güvenlik, oranlar ve bonus açısından farklar.',
    filterFn: () => true,
  },
  'bundesliga-bahis-siteleri': {
    h1: 'Bundesliga Bahis Siteleri 2025',
    intro: 'Bundesliga maçlarında en iyi oranları sunan bahis siteleri. Canlı bahis, over/under ve BTTS bahisleri için en uygun platformlar.',
    filterFn: () => true,
  },
  'yeni-almanya-bahis': {
    h1: 'Yeni Almanya Bahis Siteleri 2025',
    intro: '2024-2025 yılında GGL lisansı alan yeni Almanya bahis siteleri. Hızla büyüyen platformlar ve avantajları.',
    filterFn: (p) => ['betano-almanya', 'winamax', 'sportradar'].includes(p.slug),
  },
  'bet365-vs-bwin': {
    h1: 'Bet365 vs Bwin Almanya Karşılaştırma 2025',
    intro: 'Almanya\'nın en popüler iki bahis sitesi Bet365 ve Bwin\'in detaylı karşılaştırması. Oranlar, bonus, ödeme ve canlı bahis.',
    filterFn: (p) => ['bet365-almanya', 'bwin-almanya'].includes(p.slug),
  },
  'mobil-almanya-bahis': {
    h1: 'Mobil Almanya Bahis Siteleri 2025',
    intro: 'En iyi mobil uygulamaya sahip Almanya bahis siteleri. iOS ve Android uyumlu, hızlı ve kullanışlı bahis platformları.',
    filterFn: () => true,
  },
};

export default function KarsilastirmaPage() {
  const { slug } = useParams();
  const page = karsilastirmaPages.find(k => k.slug === slug);
  const content = pageContent[slug];

  if (!page || !content) {
    return (
      <div className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Sayfa Bulunamadı</h1>
        <Link to="/" className="text-ab-accent mt-4 inline-block">Ana Sayfaya Dön</Link>
      </div>
    );
  }

  const filteredPlatforms = platforms.filter(content.filterFn);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: page.title,
    itemListElement: filteredPlatforms.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Organization', name: p.name },
    })),
  };

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={`${page.title} | Almanya Bahis Rehberi`}
        description={content.intro}
        path={`/karsilastirma/${slug}`}
        schema={schema}
      />

      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-gray-400">Karşılaştırma</span>
          <span>/</span>
          <span className="text-gray-400">{page.title}</span>
        </nav>

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-black mb-4">
            <span className="bg-gradient-to-r from-ab-green to-ab-gold bg-clip-text text-transparent">
              {content.h1}
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{content.intro}</p>
          <span className="inline-block mt-3 text-xs px-3 py-1 rounded-full bg-ab-green/20 text-ab-accent">
            Aylık Hacim: {page.volume}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPlatforms.map((p, i) => (
            <PlatformCard key={p.id} platform={p} rank={i + 1} />
          ))}
        </div>

        {/* Comparison Table */}
        <div className="glass rounded-2xl p-6 mb-8 overflow-x-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Karşılaştırma Tablosu</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="p-3">Platform</th>
                <th className="p-3">Puan</th>
                <th className="p-3">Lisans</th>
                <th className="p-3">Bonus</th>
                <th className="p-3">Çekim</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredPlatforms.map(p => (
                <tr key={p.id} className="border-t border-white/5">
                  <td className="p-3 text-white font-bold">{p.logo} {p.name}</td>
                  <td className="p-3 text-ab-gold font-bold">{p.rating}</td>
                  <td className="p-3 text-gray-400">{p.license}</td>
                  <td className="p-3 text-gray-300">{p.bonus}</td>
                  <td className="p-3 text-gray-300">{p.withdrawal}</td>
                  <td className="p-3">
                    <Link to={`/giris/${p.slug}`} className="px-3 py-1.5 rounded-lg bg-ab-green/20 text-ab-accent text-xs font-bold hover:bg-ab-green/30">
                      Giriş
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">İlgili Karşılaştırmalar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {karsilastirmaPages.filter(k => k.slug !== slug).slice(0, 6).map(k => (
              <Link key={k.slug} to={`/karsilastirma/${k.slug}`} className="text-gray-300 hover:text-ab-accent text-sm">
                → {k.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
