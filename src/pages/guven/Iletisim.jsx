import SEOHead from '../../components/SEOHead';

export default function Iletisim() {
  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead title="İletişim | Almanya Bahis" description="Almanya Bahis iletişim bilgileri. Hata bildirimi, düzeltme talebi ve iş birliği için bize ulaşın." path="/iletisim" />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6">İletişim</h1>
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          Almanya Bahis ekibine ulaşmak için aşağıdaki kanalları kullanabilirsiniz. Hata bildirimleri, düzeltme talepleri, iş birliği teklifleri ve genel sorularınız için yanıtınızı en kısa sürede vereceğiz.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[
            { icon: '📧', title: 'E-posta', value: 'iletisim@berlinkaplani.com', desc: 'Genel sorular ve iş birliği' },
            { icon: '🐛', title: 'Hata Bildirimi', value: 'duzeltme@berlinkaplani.com', desc: 'İçerik hataları ve düzeltmeler' },
            { icon: '📱', title: 'Telegram', value: '@almanyabahis', desc: 'Güncel haberler ve iletişim' },
            { icon: '🐦', title: 'Twitter', value: '@almanyabahis', desc: 'Sosyal medya takip' },
          ].map(item => (
            <div key={item.title} className="glass rounded-2xl p-6">
              <span className="text-3xl">{item.icon}</span>
              <h3 className="text-white font-bold mt-2">{item.title}</h3>
              <p className="text-ab-accent">{item.value}</p>
              <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Yanıt Süresi</h2>
          <p className="text-gray-300">E-posta yanıtlarımız genellikle 24-48 saat içinde verilmektedir. Acil durumlar için Telegram kanalımızı tercih edebilirsiniz.</p>
        </div>
      </div>
    </div>
  );
}
