import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import { authors } from '../../data/platforms';

export default function Hakkimizda() {
  const schema = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Almanya Bahis', url: 'https://berlinkaplani.com' };

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead title="Hakkımızda | Almanya Bahis" description="Almanya Bahis ekibini tanıyın. Uzman yazarlarımız, editöryal politikamız ve misyonumuz." path="/hakkimizda" schema={schema} />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">Hakkımızda</h1>
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          Almanya Bahis, Türk oyuncular için Almanya merkezli GGL lisanslı bahis platformlarını kapsamlı şekilde değerlendiren bağımsız bir rehber sitesidir.
          Ekibimiz deneyimli bahis analistleri, iGaming uzmanları ve spor yazarlarından oluşmaktadır.
        </p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Misyonumuz</h2>
        <p className="text-gray-300 mb-8 leading-relaxed">
          Türk bahis severlerine güvenilir, tarafsız ve güncel bilgi sunmak. GGL lisanslı platformları tanıtarak oyuncuların güvenli bahis ortamlarında oynamasını sağlamak.
          Sorumlu kumar ilkelerine bağlı, şeffaf ve doğrulanabilir içerik üretmek.
        </p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-6">Ekibimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {authors.map(author => (
            <Link key={author.id} to={`/yazar/${author.id}`} className="glass rounded-2xl p-6 text-center hover:bg-white/[0.07] transition-colors group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ab-green to-ab-accent flex items-center justify-center text-xl font-bold text-white mx-auto mb-3">
                {author.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-white font-bold group-hover:text-ab-accent">{author.name}</h3>
              <p className="text-ab-accent text-sm">{author.title}</p>
              <p className="text-gray-500 text-xs mt-1">{author.city} &bull; {author.experience} &bull; {author.articleCount} makale</p>
            </Link>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">İletişim</h2>
        <p className="text-gray-300 mb-2">E-posta: iletisim@berlinkaplani.com</p>
        <p className="text-gray-400 text-sm">Hata, düzeltme veya iş birliği talepleri için bize ulaşabilirsiniz.</p>
      </div>
    </div>
  );
}
