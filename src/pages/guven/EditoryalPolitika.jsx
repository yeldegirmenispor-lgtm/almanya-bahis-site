import SEOHead from '../../components/SEOHead';

export default function EditoryalPolitika() {
  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead title="Editöryal Politika | Almanya Bahis" description="Almanya Bahis editöryal politikası. İçerik bağımsızlığı, affiliate açıklaması ve tarafsızlık ilkelerimiz." path="/editoryal-politika" />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">Editöryal Politika</h1>
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          Almanya Bahis olarak içerik bağımsızlığına ve okuyucu güvenine büyük önem veriyoruz. Bu sayfa, içerik üretim sürecimizi, affiliate ilişkilerimizi ve tarafsızlık ilkelerimizi açıklamaktadır.
        </p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">İçerik Bağımsızlığı</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
          <li>Tüm içerikler bağımsız araştırmaya dayalıdır</li>
          <li>Hiçbir bahis platformu içerik üzerinde editoryal kontrol sahibi değildir</li>
          <li>Platform puanlama kriterleri reklam ilişkisinden bağımsızdır</li>
          <li>Yazarlarımız kendi uzmanlık alanlarında bağımsız değerlendirme yapar</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Affiliate Açıklaması</h2>
        <p className="text-gray-300 mb-6 leading-relaxed">
          Bu sitede yer alan bazı bağlantılar affiliate (ortaklık) bağlantılarıdır. Bu bağlantılar üzerinden kayıt olmanız durumunda komisyon kazanabiliriz.
          Ancak bu durum, platform değerlendirmelerimizi ve puanlamamızı hiçbir şekilde etkilemez. Affiliate geliri, sitemizin işletme maliyetlerini karşılamak için kullanılmaktadır.
        </p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Değerlendirme Kriterleri</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
          <li>Lisans ve düzenleyici uyumluluk (GGL, MGA, UKGC)</li>
          <li>Ödeme hızı ve güvenliği</li>
          <li>Bonus şartlarının adilliği</li>
          <li>Bahis oranları ve derinliği</li>
          <li>Müşteri desteği kalitesi</li>
          <li>Mobil uygulama deneyimi</li>
          <li>Sorumlu kumar araçları</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Güncelleme Politikası</h2>
        <p className="text-gray-300 leading-relaxed">
          Tüm içerikler düzenli olarak gözden geçirilir ve güncellenir. Her sayfada "Son güncelleme" tarihi görünür.
          Giriş adresleri haftalık, incelemeler aylık ve blog makaleleri çeyreklik olarak güncellenmektedir.
        </p>
      </div>
    </div>
  );
}
