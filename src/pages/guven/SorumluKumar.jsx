import SEOHead from '../../components/SEOHead';

export default function SorumluKumar() {
  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead title="Sorumlu Kumar | Almanya Bahis" description="Sorumlu kumar rehberi. GGL oyuncu koruma araçları, kendi kendine limit koyma ve yardım kaynakları." path="/sorumlu-kumar" />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">Sorumlu Kumar</h1>
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          Bahis eğlenceli olmalıdır, ancak kontrol edilmezse ciddi sorunlara yol açabilir. Bu sayfada GGL'nin zorunlu oyuncu koruma araçlarını, kendi kendinize limit koyma yöntemlerini ve yardım kaynaklarını bulabilirsiniz.
        </p>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">GGL Zorunlu Oyuncu Koruma Araçları</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
          <li>Günlük maksimum 1.000 euro bahis limiti — tüm GGL sitelerinde geçerli</li>
          <li>LUGAS sistemi: Tek kayıt ile tüm GGL sitelerinden kendini dışlama</li>
          <li>Soğuma süresi: 24 saat ile 1 ay arası hesap dondurma</li>
          <li>Gerçeklik kontrolü: Belirli miktarı aşınca bildirim</li>
          <li>18+ zorunlu: Yaş doğrulama olmadan hesap açılamıyor</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Kendi Kendine Limit Koyma</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
          <li>Günlük/haftalık/aylık bahis limiti ayarlayın</li>
          <li>Kayıp limiti belirleyin — aşıldığında oturum kapansın</li>
          <li>Yatırım limiti koyun</li>
          <li>Oturum süresi limiti belirleyin</li>
          <li>Gerektiğinde anlık hesap dondurma kullanın</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-10 mb-4">Yardım Kaynakları</h2>
        <div className="space-y-3 mb-8">
          {[
            { name: 'BGT (Bağımlılık Tele Danışma)', contact: '182', desc: 'Türkiye bağımlılık danışma hattı' },
            { name: 'AMATEM', contact: '444 8 032', desc: 'Bağımlılık Araştırma, Tedavi Merkezi' },
            { name: 'GamCare', contact: 'gamcare.org.uk', desc: 'İngilizce/Türkçe destek' },
            { name: 'BeGambleAware', contact: 'begambleaware.org', desc: 'Online kaynak ve rehber' },
          ].map(item => (
            <div key={item.name} className="glass rounded-xl p-5">
              <h3 className="text-white font-bold">{item.name}</h3>
              <p className="text-ab-accent">{item.contact}</p>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6 border-l-4 border-ab-gold">
          <p className="text-gray-300 font-medium">
            Kumar bağımlılığı ciddi bir sorundur. Kontrolünüzü kaybettiğinizi düşünüyorsanız, lütfen yukarıdaki kaynaklardan yardım alın. Unutmayın: bahis bir eğlencedir, gelir kaynağı değil.
          </p>
        </div>
      </div>
    </div>
  );
}
