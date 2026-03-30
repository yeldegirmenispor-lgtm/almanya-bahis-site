import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import { platforms } from '../../data/platforms';

export default function GirisPage() {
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

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${platform.name} Almanya Giriş`,
    description: `${platform.name} Almanya giriş adresi. GGL lisanslı ${platform.name} güncel giriş linki, bonus ve kayıt rehberi.`,
    dateModified: '2025-03-15',
  };

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={`${platform.name} Almanya Giriş | Güncel Giriş Adresi 2025`}
        description={`${platform.name} Almanya giriş adresi. ${platform.license} lisanslı ${platform.name} güncel giriş linki, bonus ve kayıt rehberi.`}
        path={`/giris/${slug}`}
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-gray-400">Giriş</span>
          <span>/</span>
          <span className="text-gray-400">{platform.name}</span>
        </nav>

        <div className="glass rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{platform.logo}</span>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white">
                {platform.name} Almanya Giriş
              </h1>
              <p className="text-ab-accent">{platform.license} Lisanslı &bull; Güncel 2025</p>
            </div>
          </div>

          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            {platform.description} {platform.name} Almanya giriş adresi haftalık olarak güncellenmektedir. Aşağıdaki bilgiler ile güvenli şekilde platforma erişebilirsiniz.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-ab-gold">{platform.rating}/10</div>
              <div className="text-xs text-gray-500">Puan</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-white">{platform.bonus}</div>
              <div className="text-xs text-gray-500">Bonus</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-white">{platform.minDeposit}</div>
              <div className="text-xs text-gray-500">Min. Yatırım</div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-white">{platform.withdrawal}</div>
              <div className="text-xs text-gray-500">Çekim Süresi</div>
            </div>
          </div>

          <div className="flex gap-3 mb-8">
            <a
              href="#"
              className="flex-1 text-center px-6 py-3 rounded-xl bg-gradient-to-r from-ab-green to-ab-accent text-white font-bold text-lg hover:scale-[1.02] transition-transform"
            >
              {platform.name} Giriş Yap
            </a>
            <Link
              to={`/inceleme/${slug}`}
              className="px-6 py-3 rounded-xl border border-white/20 text-gray-300 font-bold hover:bg-white/5 transition-colors"
            >
              Detaylı İnceleme
            </Link>
          </div>
        </div>

        <div className="glass rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">{platform.name} Özellikleri</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {platform.features.map(f => (
              <span key={f} className="px-3 py-1.5 rounded-lg bg-ab-green/20 text-ab-accent text-sm">{f}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-bold text-green-400 mb-3">Artıları</h3>
              <ul className="space-y-2">
                {platform.pros.map(pro => (
                  <li key={pro} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-green-400 mt-0.5">✅</span> {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-400 mb-3">Eksileri</h3>
              <ul className="space-y-2">
                {platform.cons.map(con => (
                  <li key={con} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-red-400 mt-0.5">❌</span> {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">{platform.name} Giriş Nasıl Yapılır?</h2>
          <div className="space-y-4">
            {[
              { step: '1', title: 'VPN Bağlantısı', desc: 'Güvenilir bir VPN servisi ile Almanya veya Avrupa sunucusuna bağlanın.' },
              { step: '2', title: 'Siteye Erişim', desc: `${platform.name} güncel giriş adresine yukarıdaki butondan erişin.` },
              { step: '3', title: 'Kayıt Olun', desc: 'E-posta, telefon ve kişisel bilgilerinizle hızlı kayıt yapın.' },
              { step: '4', title: 'KYC Doğrulama', desc: 'Kimlik belgesi yükleyerek hesabınızı doğrulayın.' },
              { step: '5', title: 'Yatırım Yapın', desc: `Papara, kripto veya banka havalesi ile minimum ${platform.minDeposit} yatırım yapın.` },
            ].map(item => (
              <div key={item.step} className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-ab-green to-ab-accent flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-white font-bold">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            <div className="glass rounded-xl p-5">
              <h3 className="text-white font-bold mb-2">{platform.name} Almanya güvenilir mi?</h3>
              <p className="text-gray-400 text-sm">Evet. {platform.license} lisanslarına sahip {platform.name}, dünyanın en denetlenen bahis platformlarından biridir.</p>
            </div>
            <div className="glass rounded-xl p-5">
              <h3 className="text-white font-bold mb-2">{platform.name} Türkiye'den erişilebilir mi?</h3>
              <p className="text-gray-400 text-sm">VPN kullanarak Türkiye'den {platform.name}'e sorunsuz erişebilirsiniz. Papara ve kripto ile yatırım yapılabilir.</p>
            </div>
            <div className="glass rounded-xl p-5">
              <h3 className="text-white font-bold mb-2">{platform.name} bonus veriyor mu?</h3>
              <p className="text-gray-400 text-sm">Evet, {platform.name} yeni üyelere {platform.bonus} sunmaktadır. GGL kuralları gereği çevrim şartı makul düzeydedir.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">İlgili Sayfalar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link to={`/inceleme/${slug}`} className="text-gray-300 hover:text-ab-accent text-sm">→ {platform.name} Detaylı İnceleme</Link>
            <Link to="/blog/almanya-bahis-siteleri" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Bahis Siteleri Rehberi</Link>
            <Link to="/bonus/almanya-hosgeldin" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Hoşgeldin Bonusu</Link>
            <Link to="/blog/ggl-lisansi-nedir" className="text-gray-300 hover:text-ab-accent text-sm">→ GGL Lisansı Nedir?</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
