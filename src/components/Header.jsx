import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const blogLinks = [
  { path: '/blog/almanya-bahis-siteleri', label: 'Almanya Bahis Siteleri' },
  { path: '/blog/bundesliga-bahis-rehberi', label: 'Bundesliga Bahis Rehberi' },
  { path: '/blog/ggl-lisansi-nedir', label: 'GGL Lisansı Nedir?' },
  { path: '/blog/almanya-bahis-bonusu', label: 'Almanya Bahis Bonusu' },
  { path: '/blog/almanya-canli-bahis', label: 'Almanya Canlı Bahis' },
  { path: '/blog/value-bet-nedir', label: 'Value Bet Nedir?' },
  { path: '/blog/almanya-bahis-tahminleri', label: 'Bahis Tahminleri' },
  { path: '/blog/almanya-bahis-guvenilir-mi', label: 'Güvenilir mi?' },
];

export default function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);

  const navItems = [
    { path: '/', label: '🏠 Ana Sayfa' },
    { path: '/karsilastirma/en-iyi-almanya-bahis', label: '🏆 En İyi Siteler' },
    { path: '/bonus/almanya-deneme-bonusu', label: '🎁 Bonuslar' },
    { path: '/odeme/almanya-papara', label: '💳 Ödeme' },
    { path: '/inceleme/bet365-almanya', label: '📋 İncelemeler' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="text-2xl">🇩🇪</span>
            <span className="bg-gradient-to-r from-ab-green to-ab-accent bg-clip-text text-transparent">
              Almanya Bahis
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-ab-green/20 text-ab-accent'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative"
              onMouseEnter={() => setBlogOpen(true)}
              onMouseLeave={() => setBlogOpen(false)}
            >
              <button className="px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-1">
                <span>📝</span> Blog
                <svg className={`w-4 h-4 transition-transform ${blogOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {blogOpen && (
                <div className="absolute top-full right-0 mt-1 w-72 glass rounded-xl overflow-hidden shadow-2xl">
                  {blogLinks.map(article => (
                    <Link
                      key={article.path}
                      to={article.path}
                      className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {article.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <button
            className="lg:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden glass border-t border-white/10">
          <div className="px-4 py-3 space-y-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive(item.path) ? 'bg-ab-green/20 text-ab-accent' : 'text-gray-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-2 mt-2">
              <p className="px-3 py-1 text-xs text-gray-500 uppercase">Blog Makaleleri</p>
              {blogLinks.map(article => (
                <Link
                  key={article.path}
                  to={article.path}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 text-sm text-gray-300"
                >
                  {article.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
