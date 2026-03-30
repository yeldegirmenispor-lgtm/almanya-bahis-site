import { useParams, Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import { bonusPages, platforms } from '../../data/platforms';

const bonusContent = {
  'almanya-deneme-bonusu': {
    h1: 'Almanya Bahis Deneme Bonusu 2025',
    intro: 'Almanya bahis siteleri, yeni üyelere deneme bonusu sunarak risk almadan platformu tanıma fırsatı veriyor. GGL lisanslı sitelerde deneme bonusu şartları oldukça adil.',
    sections: [
      { title: 'Deneme Bonusu Nedir?', content: 'Deneme bonusu, yeni üyelere para yatırmadan verilen bahis hakkıdır. Almanya GGL lisanslı sitelerde bu bonus genellikle 10-50 euro arasında olup, çevrim şartı maksimum 5x ile sınırlıdır.' },
      { title: 'En İyi Deneme Bonusu Veren Siteler', content: 'Bet365 (20€ free bet), Bwin (10€ risk-free), Interwetten (100€ risk-free bet), Betano (20€ deneme) ve Tipico (10€ free bet) en popüler deneme bonusları sunan platformlardır.' },
      { title: 'Deneme Bonusu Şartları', content: 'GGL kuralları gereği çevrim şartı maksimum 5x, minimum oran 1.50, geçerlilik süresi 30 gün. Bonus kazancından yalnızca kâr kısmı çekilebilir.' },
    ],
  },
  'almanya-hosgeldin': {
    h1: 'Almanya Hoşgeldin Bonusu 2025',
    intro: 'Almanya bahis sitelerinin hoşgeldin bonusları, ilk yatırımın %100-200\'ü oranında sunuluyor. GGL lisanslı platformlarda çevrim şartları oldukça adil.',
    sections: [
      { title: 'Hoşgeldin Bonusu Nasıl Çalışır?', content: 'İlk yatırımınızın belirli bir yüzdesi kadar bonus hesabınıza eklenir. Örneğin %100 hoşgeldin bonusu ile 100€ yatırırsanız, 100€ bonus alırsınız.' },
      { title: 'En İyi Hoşgeldin Bonusları', content: 'Bwin (100€, %100), Tipico (100€, %100 ilk yatırım), Betano (80€), Interwetten (100€ risk-free). GGL lisanslı tüm sitelerde çevrim şartı makul.' },
      { title: 'Çevrim Şartları', content: '100€ bonus + 5x çevrim = 500€ bahis yapmanız gerekir. 1-3x çok avantajlı, 5-10x orta, 20x+ genellikle ulaşımı zor.' },
    ],
  },
  'almanya-free-bet': {
    h1: 'Almanya Free Bet Bonusu 2025',
    intro: 'Free bet, para yatırmadan verilen bahis hakkıdır. Almanya bahis sitelerinde en çok aranan bonus türüdür.',
    sections: [
      { title: 'Free Bet Nedir?', content: 'Free bet ile kendi paranızı riske atmadan bahis yaparsınız. Kazanırsanız yalnızca kâr kısmını çekebilirsiniz.' },
      { title: 'En İyi Free Bet Teklifleri', content: 'Bet365 (20€ free bet), Betway (100€ free bet), Unibet (50€ free bet), Interwetten (risk-free bet). Tüm teklifler GGL uyumlu.' },
      { title: 'Free Bet Kullanım Taktikleri', content: 'Yüksek oranlarla kullanın — free bet\'te kayıp riskiniz yok. Minimum oran şartını kontrol edin (genellikle 1.50+). Geçerlilik süresini aşmayın.' },
    ],
  },
};

const defaultContent = {
  sections: [
    { title: 'Bu Bonus Hakkında', content: 'Almanya GGL lisanslı bahis sitelerinde sunulan bu bonus türü, oyuncuların avantajlı şekilde bahis yapmasını sağlar. Çevrim şartları GGL kuralları gereği makul düzeydedir.' },
    { title: 'Nasıl Alınır?', content: 'Platforma kayıt olun, ilk yatırımınızı yapın ve bonus otomatik olarak hesabınıza tanımlanır. Bazı bonuslar için bonus kodu gerekebilir.' },
    { title: 'Dikkat Edilmesi Gerekenler', content: 'Çevrim şartını okuyun, minimum oran şartına dikkat edin, geçerlilik süresini kontrol edin. GGL lisanslı sitelerde çevrim maksimum 5x.' },
  ],
};

export default function BonusPage() {
  const { slug } = useParams();
  const bonus = bonusPages.find(b => b.slug === slug);

  if (!bonus) {
    return (
      <div className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Bonus Sayfası Bulunamadı</h1>
        <Link to="/" className="text-ab-accent mt-4 inline-block">Ana Sayfaya Dön</Link>
      </div>
    );
  }

  const content = bonusContent[slug] || { h1: bonus.title + ' 2025', intro: `${bonus.title} hakkında detaylı bilgi. GGL lisanslı Almanya bahis sitelerinde en güncel bonus teklifleri.`, ...defaultContent };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: bonus.title,
    description: `${bonus.title}. GGL lisanslı Almanya bahis sitelerinde bonus rehberi.`,
    dateModified: '2025-03-15',
  };

  const faqs = [
    { q: `${bonus.title} nasıl alınır?`, a: 'Platforma kayıt olup ilk yatırımınızı yaptıktan sonra bonus otomatik olarak tanımlanır. Bazı siteler bonus kodu isteyebilir.' },
    { q: 'Çevrim şartı nedir?', a: 'Bonus tutarının belirli bir katı kadar bahis yapmanız gerekir. GGL lisanslı sitelerde bu oran maksimum 5x ile sınırlıdır — diğer ülkelere göre çok daha adil.' },
    { q: 'Bonus kazancı çekilebilir mi?', a: 'Çevrim şartını tamamladıktan sonra bonus kazancınızı çekebilirsiniz. Free bet türü bonuslarda yalnızca kâr kısmı çekilebilir.' },
  ];

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={`${bonus.title} | Almanya Bahis Rehberi`}
        description={`${bonus.title}. GGL lisanslı Almanya bahis sitelerinde en güncel bonus teklifleri ve çevrim şartları.`}
        path={`/bonus/${slug}`}
        schema={schema}
      />

      <div className="max-w-4xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
          <span>/</span>
          <span className="text-gray-400">Bonus</span>
          <span>/</span>
          <span className="text-gray-400">{bonus.title}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-black text-white mb-4">{content.h1}</h1>
        <div className="flex items-center gap-3 mb-6">
          <span className={`text-xs px-3 py-1 rounded-full ${
            bonus.priority === 'kritik' ? 'bg-red-500/20 text-red-400' :
            bonus.priority === 'yuksek' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-green-500/20 text-green-400'
          }`}>
            Aylık Hacim: {bonus.volume}
          </span>
          <span className="text-xs text-gray-500">📅 Son güncelleme: Mart 2025</span>
        </div>

        <p className="text-gray-300 text-lg mb-8 leading-relaxed">{content.intro}</p>

        {content.sections.map((section, i) => (
          <div key={i} className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
            <p className="text-gray-300 leading-relaxed">{section.content}</p>
          </div>
        ))}

        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Bu Bonusu Sunan Platformlar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {platforms.slice(0, 6).map(p => (
              <Link key={p.id} to={`/giris/${p.slug}`} className="flex items-center gap-3 glass rounded-xl p-4 hover:bg-white/[0.07] transition-colors">
                <span className="text-2xl">{p.logo}</span>
                <div>
                  <div className="text-white font-bold text-sm">{p.name}</div>
                  <div className="text-gray-500 text-xs">{p.bonus}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Sık Sorulan Sorular</h2>
        {faqs.map((faq, i) => (
          <div key={i} className="glass rounded-xl p-5 mb-3">
            <h3 className="text-white font-bold mb-2">{faq.q}</h3>
            <p className="text-gray-400 text-sm">{faq.a}</p>
          </div>
        ))}

        <div className="mt-8 glass rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">İlgili Sayfalar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link to="/blog/almanya-bahis-bonusu" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Bahis Bonusu Rehberi</Link>
            <Link to="/blog/almanya-bahis-siteleri" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Bahis Siteleri</Link>
            <Link to="/bonus/almanya-free-bet" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Free Bet</Link>
            <Link to="/bonus/almanya-hosgeldin" className="text-gray-300 hover:text-ab-accent text-sm">→ Almanya Hoşgeldin Bonusu</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
