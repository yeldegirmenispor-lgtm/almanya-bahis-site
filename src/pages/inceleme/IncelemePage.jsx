import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import { platforms } from '../../data/platforms';

export default function IncelemePage() {
  const { slug } = useParams();
  const platform = platforms.find(p => p.slug === slug);

  if (!platform) {
    return (
      <div className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Platform Bulunamadı</h1>
        <Link to="/" className="text-ab-accent mt-4 inline-block">Ana Sayfaya Dön</Link>
      </div>
    );
  }

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Review',
      itemReviewed: { '@type': 'Organization', name: platform.name },
      reviewRating: { '@type': 'Rating', ratingValue: platform.rating, bestRating: 10 },
      author: { '@type': 'Person', name: 'Selin Arslan' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: `${platform.name} güvenilir mi?`, acceptedAnswer: { '@type': 'Answer', text: `Evet, ${platform.license} lisanslarına sahip ${platform.name} güvenilir bir platformdur.` } },
        { '@type': 'Question', name: `${platform.name} para çekilebilir mi?`, acceptedAnswer: { '@type': 'Answer', text: `Evet, Papara ve kripto ile genellikle 24 saat içinde ödeme yapılmaktadır.` } },
      ],
    },
  ];

  const ratingStars = Array.from({ length: 10 }, (_, i) => i < Math.round(platform.rating));

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={`${platform.name} İnceleme 2025 | Güvenilir mi? Bonus, Oranlar`}
        description={`${platform.name} Almanya inceleme. ${platform.license} lisanslı, ${platform.bonus}, ödeme yöntemleri ve kullanıcı yorumları.`}
        path={`/inceleme/${slug}`}
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-gray-400">İnceleme</span>
          <span>/</span>
          <span className="text-gray-400">{platform.name}</span>
        </nav>

        {/* Hero Card */}
        <div className="glass rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="text-6xl">{platform.logo}</div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                {platform.name} İnceleme 2025
              </h1>
              <p className="text-ab-accent text-lg mb-4">{platform.license} Lisanslı Platform</p>

              {/* Rating Bar */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-0.5">
                  {ratingStars.map((filled, i) => (
                    <span key={i} className={`text-lg ${filled ? 'text-ab-gold' : 'text-gray-600'}`}>★</span>
                  ))}
                </div>
                <span className="text-2xl font-bold text-ab-gold">{platform.rating}/10</span>
              </div>

              <p className="text-gray-300 leading-relaxed">{platform.description}</p>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Bonus', value: platform.bonus, icon: '🎁' },
            { label: 'Min. Yatırım', value: platform.minDeposit, icon: '💰' },
            { label: 'Çekim Süresi', value: platform.withdrawal, icon: '⏱️' },
            { label: 'Lisans', value: platform.license, icon: '🛡️' },
          ].map(stat => (
            <div key={stat.label} className="glass rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-white font-bold text-sm">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold text-green-400 mb-4">Artıları</h2>
            <ul className="space-y-3">
              {platform.pros.map(pro => (
                <li key={pro} className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-400 mt-0.5">✅</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold text-red-400 mb-4">Eksileri</h2>
            <ul className="space-y-3">
              {platform.cons.map(con => (
                <li key={con} className="flex items-start gap-2 text-gray-300">
                  <span className="text-red-400 mt-0.5">❌</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Features */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Platform Özellikleri</h2>
          <div className="flex flex-wrap gap-3">
            {platform.features.map(f => (
              <span key={f} className="px-4 py-2 rounded-lg bg-ab-green/20 text-ab-accent font-medium">{f}</span>
            ))}
          </div>
        </div>

        {/* Ödeme */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Ödeme Yöntemleri</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Papara', time: 'Anında yatırım' },
              { name: 'Kripto (BTC/USDT)', time: 'Hızlı onay' },
              { name: 'VISA/Mastercard', time: '1-3 iş günü' },
              { name: 'Banka Havalesi', time: '3-5 iş günü' },
            ].map(method => (
              <div key={method.name} className="glass rounded-xl p-3 text-center">
                <div className="text-white font-bold text-sm">{method.name}</div>
                <div className="text-gray-500 text-xs mt-1">{method.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Sık Sorulan Sorular</h2>
        <div className="space-y-3 mb-8">
          <div className="glass rounded-xl p-5">
            <h3 className="text-white font-bold mb-2">{platform.name} güvenilir mi?</h3>
            <p className="text-gray-400 text-sm">Evet. {platform.license} lisanslarına sahip {platform.name}, dünyanın en denetlenen bahis platformlarından biridir. Fon ayrımı zorunlu, bağımsız denetim yapılmaktadır.</p>
          </div>
          <div className="glass rounded-xl p-5">
            <h3 className="text-white font-bold mb-2">{platform.name} Almanya'da para çekilebilir mi?</h3>
            <p className="text-gray-400 text-sm">Evet. Papara ve kripto ile genellikle 24 saat içinde ödeme yapılıyor. Banka havalesi 3-5 iş günü sürebilir. KYC doğrulaması tamamlanmış olmalı.</p>
          </div>
          <div className="glass rounded-xl p-5">
            <h3 className="text-white font-bold mb-2">{platform.name} Türkiye'den kullanılabilir mi?</h3>
            <p className="text-gray-400 text-sm">VPN kullanarak Türkiye'den {platform.name}'e erişebilirsiniz. Papara ve kripto ile yatırım/çekim yapılabilir.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-3 mb-8">
          <Link
            to={`/giris/${slug}`}
            className="flex-1 text-center px-6 py-3 rounded-xl bg-gradient-to-r from-ab-green to-ab-accent text-white font-bold text-lg hover:scale-[1.02] transition-transform"
          >
            {platform.name} Giriş Yap
          </Link>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">İlgili İçerikler</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link to={`/giris/${slug}`} className="text-gray-300 hover:text-ab-accent text-sm">→ {platform.name} Giriş Adresi</Link>
            <Link to="/karsilastirma/en-iyi-almanya-bahis" className="text-gray-300 hover:text-ab-accent text-sm">→ En İyi Almanya Bahis Siteleri</Link>
            <Link to="/blog/almanya-bahis-siteleri" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Bahis Siteleri Rehberi</Link>
            <Link to="/blog/ggl-lisansi-nedir" className="text-gray-300 hover:text-ab-accent text-sm">→ GGL Lisansı Nedir?</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
