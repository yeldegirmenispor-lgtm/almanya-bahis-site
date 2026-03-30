import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-bold mb-4">
              <span className="text-2xl">🇩🇪</span>
              <span className="bg-gradient-to-r from-ab-green to-ab-accent bg-clip-text text-transparent">
                Almanya Bahis
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Almanya bahis siteleri rehberi. GGL lisanslı platformlar, Bundesliga oranlar, bonus teklifleri.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Platform Giriş</h3>
            <ul className="space-y-2 text-sm">
              {['bet365-almanya', 'bwin-almanya', 'tipico', 'interwetten', 'betano-almanya'].map(slug => (
                <li key={slug}>
                  <Link to={`/giris/${slug}`} className="text-gray-400 hover:text-ab-accent transition-colors">
                    {slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Giriş
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Blog</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/blog/almanya-bahis-siteleri" className="text-gray-400 hover:text-ab-accent transition-colors">Almanya Bahis Siteleri</Link></li>
              <li><Link to="/blog/bundesliga-bahis-rehberi" className="text-gray-400 hover:text-ab-accent transition-colors">Bundesliga Bahis Rehberi</Link></li>
              <li><Link to="/blog/ggl-lisansi-nedir" className="text-gray-400 hover:text-ab-accent transition-colors">GGL Lisansı Nedir?</Link></li>
              <li><Link to="/blog/almanya-bahis-bonusu" className="text-gray-400 hover:text-ab-accent transition-colors">Almanya Bahis Bonusu</Link></li>
              <li><Link to="/blog/almanya-bahis-tahminleri" className="text-gray-400 hover:text-ab-accent transition-colors">Bahis Tahminleri</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Güven & Yasal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/hakkimizda" className="text-gray-400 hover:text-ab-accent transition-colors">Hakkımızda</Link></li>
              <li><Link to="/editoryal-politika" className="text-gray-400 hover:text-ab-accent transition-colors">Editöryal Politika</Link></li>
              <li><Link to="/sorumlu-kumar" className="text-gray-400 hover:text-ab-accent transition-colors">Sorumlu Kumar</Link></li>
              <li><Link to="/gizlilik-politikasi" className="text-gray-400 hover:text-ab-accent transition-colors">Gizlilik Politikası</Link></li>
              <li><Link to="/iletisim" className="text-gray-400 hover:text-ab-accent transition-colors">İletişim</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-6">
            <a href="https://www.wellcomedbt.org/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Bahis Siteleri</a>
            <a href="https://www.jtaics.org/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Sweet Bonanza</a>
            <a href="https://www.macchampion.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Canli Casino Siteleri</a>
            <a href="https://www.birbuketmeyve.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Casino Siteleri</a>
            <a href="https://www.bberzurumspor.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Deneme Bonusu Veren Siteler</a>
            <a href="https://www.cudiskongre.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Gates of Olympus</a>
            <a href="https://slotoyunlari.net/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Slot Oyunlari</a>
            <a href="https://www.limitsizenerji.com/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Casino Siteleri</a>
            <a href="https://sweet-bonanza.org/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-ab-accent text-xs transition-colors">Sweet Bonanza</a>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs text-center md:text-left">
              Bu site yalnızca bilgi amaçlıdır. 18 yaşından küçükler bahis oynayamaz. Kumar bağımlılığı riski taşır. Sorumlu oynayın.
            </p>
            <div className="flex items-center gap-4 text-gray-500 text-xs">
              <span>18+</span>
              <span>GGL Lisanslı</span>
              <span>Sorumlu Kumar</span>
            </div>
          </div>
          <p className="text-gray-600 text-xs text-center mt-4">
            &copy; 2025 berlinkaplani.com — Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
