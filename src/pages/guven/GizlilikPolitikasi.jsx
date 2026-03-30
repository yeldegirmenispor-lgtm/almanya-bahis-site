import SEOHead from '../../components/SEOHead';

export default function GizlilikPolitikasi() {
  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead title="Gizlilik Politikası | Almanya Bahis" description="Almanya Bahis gizlilik politikası. Kişisel verilerin korunması ve çerez politikası." path="/gizlilik-politikasi" />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">Gizlilik Politikası</h1>
        <p className="text-gray-300 mb-8 leading-relaxed">Bu gizlilik politikası, berlinkaplani.com sitesinin kişisel verileri nasıl topladığını, kullandığını ve koruduğunu açıklamaktadır.</p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Toplanan Veriler</h2>
        <p className="text-gray-300 mb-4">Sitemizi ziyaret ettiğinizde aşağıdaki veriler otomatik olarak toplanabilir:</p>
        <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
          <li>IP adresi ve tarayıcı bilgileri</li>
          <li>Ziyaret edilen sayfalar ve süreleri</li>
          <li>Cihaz ve işletim sistemi bilgileri</li>
          <li>Referans kaynağı (hangi siteden geldiniz)</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Çerez Kullanımı</h2>
        <p className="text-gray-300 mb-6">Sitemiz, kullanıcı deneyimini iyileştirmek ve analitik veriler toplamak için çerezler kullanmaktadır. Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz.</p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">Üçüncü Taraf Bağlantılar</h2>
        <p className="text-gray-300 mb-6">Sitemizde yer alan bahis sitelerine yönlendiren bağlantılar üçüncü taraf sitelerine aittir. Bu sitelerin gizlilik politikalarından sorumlu değiliz.</p>

        <h2 className="text-2xl font-bold text-white mt-8 mb-4">İletişim</h2>
        <p className="text-gray-300">Gizlilik politikamız hakkında sorularınız için: iletisim@berlinkaplani.com</p>
      </div>
    </div>
  );
}
