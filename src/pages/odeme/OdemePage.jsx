import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import { odemePages, platforms } from '../../data/platforms';

const odemeContent = {
  'almanya-papara': {
    h1: 'Almanya Bahis Papara ile Yatırım ve Çekim 2025',
    intro: 'Papara, Türk kullanıcılar için en pratik Almanya bahis ödeme yöntemidir. Anında yatırım ve 1-2 iş günü içinde para çekme imkanı sunar.',
    methods: [
      { name: 'Yatırım Süresi', value: 'Anında' },
      { name: 'Çekim Süresi', value: '2-24 saat' },
      { name: 'Minimum Yatırım', value: '10€' },
      { name: 'Komisyon', value: 'Genellikle %0' },
    ],
  },
  'almanya-kripto': {
    h1: 'Almanya Bahis Kripto Ödeme 2025',
    intro: 'Bitcoin, USDT ve diğer kripto paralar ile Almanya bahis sitelerine hızlı ve anonim yatırım yapabilirsiniz. En hızlı ödeme yöntemidir.',
    methods: [
      { name: 'Yatırım Süresi', value: '10-30 dakika' },
      { name: 'Çekim Süresi', value: '1-12 saat' },
      { name: 'Minimum Yatırım', value: '10€ eşdeğeri' },
      { name: 'Komisyon', value: 'Ağ ücreti (düşük)' },
    ],
  },
  'almanya-aninda': {
    h1: 'Almanya Anında Para Çekme 2025',
    intro: 'GGL lisanslı Almanya bahis sitelerinde anında para çekme yöntemleri. Papara ve kripto ile dakikalar içinde paranızı alın.',
    methods: [
      { name: 'Papara', value: '2-24 saat' },
      { name: 'Kripto (BTC/USDT)', value: '1-12 saat' },
      { name: 'Skrill/Neteller', value: '12-48 saat' },
      { name: 'Banka Havalesi', value: '3-5 iş günü' },
    ],
  },
  'almanya-hizli': {
    h1: 'Almanya En Hızlı Ödeme Yapan Bahis Siteleri 2025',
    intro: 'Hızlı ödeme yapan Almanya bahis siteleri rehberi. GGL lisansı gereği siteler makul sürede ödeme yapmak zorundadır.',
    methods: [
      { name: 'Bet365', value: 'Papara: 24 saat, Kripto: 12 saat' },
      { name: 'Tipico', value: 'Papara: 12 saat, Banka: 2-3 gün' },
      { name: 'Bwin', value: 'Papara: 24 saat, Kripto: 24 saat' },
      { name: 'Interwetten', value: 'Skrill: 24 saat, Banka: 3 gün' },
    ],
  },
};

const defaultOdeme = {
  methods: [
    { name: 'Papara', value: '2-24 saat' },
    { name: 'Kripto', value: '1-12 saat' },
    { name: 'Banka Havalesi', value: '3-5 iş günü' },
    { name: 'E-Cüzdan', value: '12-48 saat' },
  ],
};

export default function OdemePage() {
  const { slug } = useParams();
  const odeme = odemePages.find(o => o.slug === slug);

  if (!odeme) {
    return (
      <div className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Ödeme Sayfası Bulunamadı</h1>
        <Link to="/" className="text-ab-accent mt-4 inline-block">Ana Sayfaya Dön</Link>
      </div>
    );
  }

  const content = odemeContent[slug] || {
    h1: odeme.title + ' 2025',
    intro: `${odeme.title} hakkında detaylı bilgi. GGL lisanslı Almanya bahis sitelerinde ödeme yöntemleri ve süreleri.`,
    ...defaultOdeme,
  };

  const isParaCekme = odeme.type === 'para-cekme';
  const basePath = isParaCekme ? 'para-cekme' : 'odeme';

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={`${odeme.title} | Almanya Bahis Rehberi`}
        description={`${odeme.title}. Almanya bahis sitelerinde ${isParaCekme ? 'para çekme süreleri ve limitleri' : 'ödeme yöntemleri ve işlem süreleri'}.`}
        path={`/${basePath}/${slug}`}
      />

      <div className="max-w-4xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-gray-400">{isParaCekme ? 'Para Çekme' : 'Ödeme'}</span>
          <span>/</span>
          <span className="text-gray-400">{odeme.title}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-black text-white mb-4">{content.h1}</h1>
        <div className="flex items-center gap-3 mb-6">
          <span className={`text-xs px-3 py-1 rounded-full ${
            odeme.priority === 'kritik' ? 'bg-red-500/20 text-red-400' :
            odeme.priority === 'yuksek' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-green-500/20 text-green-400'
          }`}>
            Aylık Hacim: {odeme.volume}
          </span>
          <span className="text-xs text-gray-500">📅 Mart 2025</span>
        </div>

        <p className="text-gray-300 text-lg mb-8 leading-relaxed">{content.intro}</p>

        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">{isParaCekme ? 'Çekim Süreleri' : 'İşlem Bilgileri'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.methods.map((m, i) => (
              <div key={i} className="glass rounded-xl p-4">
                <div className="text-gray-500 text-xs mb-1">{m.name}</div>
                <div className="text-white font-bold">{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Bu Yöntemi Destekleyen Platformlar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {platforms.slice(0, 6).map(p => (
              <Link key={p.id} to={`/giris/${p.slug}`} className="flex items-center gap-3 glass rounded-xl p-4 hover:bg-white/[0.07] transition-colors">
                <span className="text-2xl">{p.logo}</span>
                <div>
                  <div className="text-white font-bold text-sm">{p.name}</div>
                  <div className="text-gray-500 text-xs">{p.withdrawal} çekim</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Dikkat Edilmesi Gerekenler</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-8">
          <li>KYC (müşteri tanıma) doğrulaması tamamlanmadan büyük çekim yapılamaz</li>
          <li>Bonus çevrim şartı tamamlanmadan para çekimi mümkün değildir</li>
          <li>GGL lisanslı siteler makul sürede ödeme yapmak zorundadır</li>
          <li>Sorun yaşarsanız GGL'ye (gluecksspiel.de) şikayet bildirebilirsiniz</li>
        </ul>

        <div className="mt-8 glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">İlgili Sayfalar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link to="/blog/almanya-bahis-para-cekme" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Bahis Para Çekme Rehberi</Link>
            <Link to="/blog/almanya-bahis-siteleri" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Bahis Siteleri</Link>
            <Link to="/odeme/almanya-papara" className="text-gray-300 hover:text-ab-accent text-sm">→ Papara ile Yatırım</Link>
            <Link to="/odeme/almanya-kripto" className="text-gray-300 hover:text-ab-accent text-sm">→ Kripto ile Ödeme</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
