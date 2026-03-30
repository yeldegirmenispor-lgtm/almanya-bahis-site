import ArticleLayout from '../../components/ArticleLayout';

export default function BlogSorumluluk() {
  const seo = {
    title: 'Sorumlu Bahis: Almanya Sisteminden Öğrenilen Kumar Güvenlik Önlemleri',
    description:
      'Sorumlu bahis rehberi. GGL oyuncu koruma araçları, kendi kendine limit koyma yöntemleri, LUGAS sistemi ve yardım kaynakları.',
    path: '/blog/almanya-bahis-sorumluluk',
    authorName: 'selin-arslan',
    faqs: [
      {
        q: 'Kumar bağımlılığı belirtileri nelerdir?',
        a: 'Kumar bağımlılığının başlıca belirtileri şunlardır: bahis miktarını sürekli artırma ihtiyacı, kaybettiğinizde kaybı telafi etmek için daha fazla bahis yapma dürtüsü, bahis yapmadığınızda huzursuzluk ve irritabilite, ailenize veya çevrenize bahis alışkanlıklarınızı saklama, borç alarak bahis yapma, iş veya sosyal hayatınızın olumsuz etkilenmesi. Bu belirtilerden bir veya birkaçını yaşıyorsanız profesyonel yardım almanızı öneriyoruz.',
      },
      {
        q: 'Kendimi bahis sitelerinden nasıl dışlarım?',
        a: 'GGL lisanslı Almanya bahis sitelerinde LUGAS (Länderübergreifendes Sperrsystem) sistemi üzerinden kendinizi tüm lisanslı sitelerden aynı anda dışlayabilirsiniz. Bu işlem en az 3 ay sürelidir ve geri alınamaz. Alternatif olarak tek bir sitede hesap dondurma veya kalıcı hesap kapatma talep edebilirsiniz. BGT (182) veya AMATEM (444 8 032) hatlarından da destek alabilirsiniz.',
      },
    ],
  };

  return (
    <ArticleLayout
      seo={seo}
      authorId="selin-arslan"
      date="Mart 2025"
      breadcrumb={[{ label: 'Blog' }, { label: 'Sorumlu Bahis' }]}
      relatedLinks={[
        { label: 'Almanya Bahis Siteleri', path: '/blog/almanya-bahis-siteleri' },
        { label: 'GGL Lisansı', path: '/blog/ggl-lisansi' },
        { label: 'Almanya Bahis Güvenilir mi?', path: '/blog/almanya-bahis-guvenilir-mi' },
        { label: 'Sorumlu Kumar', path: '/sorumlu-kumar' },
      ]}
    >
      <h1 className="text-3xl md:text-4xl font-black text-white mb-6">
        Sorumlu Bahis: Almanya Sisteminden Öğrenilen Kumar Güvenlik Önlemleri
      </h1>

      <p className="text-gray-300 text-lg mb-8 leading-relaxed">
        Bahis eğlenceli bir aktivite olabilir ancak kontrolsüz bahis alışkanlıkları ciddi
        finansal ve psikolojik sorunlara yol açabilir. Almanya, GGL düzenlemeleriyle
        Avrupa&apos;nın en kapsamlı oyuncu koruma sistemlerinden birini kurmuştur. Bu
        rehberde GGL&apos;nin zorunlu koruma araçlarını, kendi kendinize nasıl limit
        koyabileceğinizi ve ihtiyaç duyduğunuzda hangi yardım kaynaklarına
        başvurabileceğinizi açıklıyoruz.
      </p>

      <h2 className="text-2xl font-bold text-white mt-10 mb-4">
        GGL&apos;nin Zorunlu Oyuncu Koruma Araçları
      </h2>
      <p className="text-gray-300 mb-4 leading-relaxed">
        GGL lisanslı tüm bahis siteleri aşağıdaki oyuncu koruma araçlarını sunmak
        zorundadır:
      </p>
      <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
        <li>
          <strong className="text-white">1.000€ Aylık Yatırım Limiti:</strong> GGL
          düzenlemeleri gereği tüm lisanslı sitelerde aylık maksimum yatırım limiti
          1.000€ olarak belirlenmiştir. Bu limit tüm GGL lisanslı siteler genelinde
          geçerlidir, yani farklı sitelerdeki yatırımlarınız toplamda bu limiti aşamaz.
        </li>
        <li>
          <strong className="text-white">LUGAS Sistemi:</strong> LUGAS (Länderübergreifendes
          Sperrsystem) Almanya&apos;nın merkezi oyuncu dışlama sistemidir. Kendinizi
          tüm GGL lisanslı sitelerden aynı anda dışlayabilirsiniz. Bu sistem, bağımlılık
          riski taşıyan oyuncular için hayati bir koruma mekanizmasıdır.
        </li>
        <li>
          <strong className="text-white">Soğuma Süresi:</strong> Büyük bir kayıptan sonra
          veya uzun bir bahis oturumunun ardından zorunlu soğuma süresi uygulanır.
          Bu süre zarfında bahis yapamazsınız ve bu sayede dürtüsel kararlar almanız
          engellenir.
        </li>
        <li>
          <strong className="text-white">Gerçeklik Kontrolü:</strong> Belirli aralıklarla
          (genellikle her 60 dakikada bir) ekranda bir bildirim gösterilir. Bu bildirim
          ne kadar süredir bahis yaptığınızı ve ne kadar kazanıp kaybettiğinizi
          gösterir. Bu özellik bahis sürenizi kontrol altında tutmanıza yardımcı olur.
        </li>
        <li>
          <strong className="text-white">18+ Zorunluluğu:</strong> GGL lisanslı tüm
          siteler kimlik doğrulaması ile 18 yaş kontrolü yapmak zorundadır. Reşit
          olmayan kişilerin bahis yapması kesinlikle yasaktır ve bu kural KYC
          süreciyle sıkı bir şekilde uygulanır.
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-white mt-10 mb-4">
        Kendi Kendine Limit Koyma
      </h2>
      <p className="text-gray-300 mb-4 leading-relaxed">
        GGL zorunlu limitlerine ek olarak, kendi bahis alışkanlıklarınızı kontrol
        altına almak için aşağıdaki araçları kullanabilirsiniz:
      </p>
      <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
        <li>
          <strong className="text-white">Günlük/Haftalık/Aylık Limit:</strong> Hesap
          ayarlarından günlük, haftalık veya aylık bahis limitinizi belirleyebilirsiniz.
          Limit düşürmek anında geçerli olur, ancak limit artırmak genellikle 24-72
          saatlik bekleme süresi gerektirir. Bu mekanizma dürtüsel artışları önler.
        </li>
        <li>
          <strong className="text-white">Kayıp Limiti:</strong> Belirli bir dönemde
          maksimum ne kadar kaybedebileceğinizi belirleyebilirsiniz. Bu limite
          ulaştığınızda bahis yapmanız otomatik olarak engellenir. Kayıp limitinizi
          bütçenize uygun şekilde ayarlamanız önerilir.
        </li>
        <li>
          <strong className="text-white">Yatırım Limiti:</strong> GGL&apos;nin zorunlu
          1.000€ aylık limitine ek olarak daha düşük bir yatırım limiti
          belirleyebilirsiniz. Örneğin aylık 200€ yatırım limiti koyarak bütçenizi
          daha sıkı kontrol edebilirsiniz.
        </li>
        <li>
          <strong className="text-white">Oturum Süresi Limiti:</strong> Tek bir
          oturumda ne kadar süre bahis yapabileceğinizi belirleyebilirsiniz. Süre
          dolduğunda otomatik olarak oturumunuz kapatılır. 1, 2 veya 4 saatlik
          oturum limitleri en yaygın seçeneklerdir.
        </li>
        <li>
          <strong className="text-white">Anlık Hesap Dondurma:</strong> İstediğiniz
          zaman hesabınızı geçici olarak dondurabilirsiniz. Dondurma süresi 24 saat
          ile 6 ay arasında seçilebilir. Dondurma süresince yatırım, bahis ve çekim
          işlemleri yapılamaz.
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-white mt-10 mb-4">
        Yardım Kaynakları
      </h2>
      <p className="text-gray-300 mb-4 leading-relaxed">
        Kumar bağımlılığı veya kontrol kaybı yaşadığınızı düşünüyorsanız aşağıdaki
        kaynaklardan profesyonel yardım alabilirsiniz:
      </p>
      <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
        <li>
          <strong className="text-white">BGT — 182:</strong> Türkiye Bağımlılıkla
          Mücadele Hattı. 7/24 ücretsiz olarak arayabilirsiniz. Uzman psikologlar
          ve danışmanlar tarafından destek sağlanır. Anonim olarak başvurabilirsiniz.
        </li>
        <li>
          <strong className="text-white">AMATEM — 444 8 032:</strong> Alkol ve Madde
          Bağımlılığı Tedavi Merkezi. Kumar bağımlılığı için de tedavi ve danışmanlık
          hizmeti sunar. Türkiye genelinde birçok merkezde yüz yüze tedavi imkanı
          mevcuttur.
        </li>
        <li>
          <strong className="text-white">GamCare:</strong> Uluslararası kumar
          bağımlılığı destek kuruluşudur. Online chat, telefon ve e-posta ile
          destek sunar. Web sitesi üzerinden öz değerlendirme testi
          yapabilirsiniz: gamcare.org.uk
        </li>
        <li>
          <strong className="text-white">Gamblers Anonymous:</strong> Kumar
          bağımlıları için anonim destek gruplarıdır. Dünya genelinde toplantılar
          düzenlenir ve online toplantı seçenekleri de mevcuttur. Deneyim paylaşımı
          ve karşılıklı destek esasına dayalı bir programdır.
        </li>
        <li>
          <strong className="text-white">BeGambleAware:</strong> Sorumlu kumar
          konusunda farkındalık yaratan uluslararası kuruluştur. Bilgilendirme
          kaynakları, öz değerlendirme araçları ve profesyonel yardım yönlendirmesi
          sunar: begambleaware.org
        </li>
      </ul>

      <h2 className="text-2xl font-bold text-white mt-10 mb-4">Sık Sorulan Sorular</h2>
      {seo.faqs.map((faq, i) => (
        <div key={i} className="glass rounded-xl p-5 mb-3">
          <h3 className="text-white font-bold mb-2">{faq.q}</h3>
          <p className="text-gray-400">{faq.a}</p>
        </div>
      ))}
    </ArticleLayout>
  );
}
