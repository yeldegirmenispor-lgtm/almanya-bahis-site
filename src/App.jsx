import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
import GirisPage from './pages/giris/GirisPage';
import BonusPage from './pages/bonus/BonusPage';
import OdemePage from './pages/odeme/OdemePage';
import IncelemePage from './pages/inceleme/IncelemePage';
import KarsilastirmaPage from './pages/karsilastirma/KarsilastirmaPage';
import YazarPage from './pages/yazar/YazarPage';

// Blog Articles
import BlogAlmanyaBahisSiteleri from './pages/blog/BlogAlmanyaBahisSiteleri';
import BlogBundesligaBahis from './pages/blog/BlogBundesligaBahis';
import BlogGGLLisansi from './pages/blog/BlogGGLLisansi';
import BlogAlmanyaBahisBonusu from './pages/blog/BlogAlmanyaBahisBonusu';
import BlogAlmanyaCanli from './pages/blog/BlogAlmanyaCanli';
import BlogValueBet from './pages/blog/BlogValueBet';
import BlogAlmanyaStrateji from './pages/blog/BlogAlmanyaStrateji';
import BlogBet365Inceleme from './pages/blog/BlogBet365Inceleme';
import BlogAlmanyaOranlar from './pages/blog/BlogAlmanyaOranlar';
import BlogAlmanyaTahminleri from './pages/blog/BlogAlmanyaTahminleri';
import BlogAlmanyaUygulamalar from './pages/blog/BlogAlmanyaUygulamalar';
import BlogAlmanyaParaCekme from './pages/blog/BlogAlmanyaParaCekme';
import BlogGuvenilirMi from './pages/blog/BlogGuvenilirMi';
import BlogBundesliga2 from './pages/blog/BlogBundesliga2';
import BlogSorumluluk from './pages/blog/BlogSorumluluk';

// Trust / E-E-A-T Pages
import Hakkimizda from './pages/guven/Hakkimizda';
import EditoryalPolitika from './pages/guven/EditoryalPolitika';
import SorumluKumar from './pages/guven/SorumluKumar';
import GizlilikPolitikasi from './pages/guven/GizlilikPolitikasi';
import Iletisim from './pages/guven/Iletisim';
import Feragatname from './pages/guven/Feragatname';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              {/* Ana Sayfa */}
              <Route path="/" element={<HomePage />} />

              {/* Blog Makaleleri (15) */}
              <Route path="/blog/almanya-bahis-siteleri" element={<BlogAlmanyaBahisSiteleri />} />
              <Route path="/blog/bundesliga-bahis-rehberi" element={<BlogBundesligaBahis />} />
              <Route path="/blog/ggl-lisansi-nedir" element={<BlogGGLLisansi />} />
              <Route path="/blog/almanya-bahis-bonusu" element={<BlogAlmanyaBahisBonusu />} />
              <Route path="/blog/almanya-canli-bahis" element={<BlogAlmanyaCanli />} />
              <Route path="/blog/value-bet-nedir" element={<BlogValueBet />} />
              <Route path="/blog/almanya-bahis-stratejisi" element={<BlogAlmanyaStrateji />} />
              <Route path="/blog/bet365-almanya-inceleme" element={<BlogBet365Inceleme />} />
              <Route path="/blog/almanya-bahis-oranlar" element={<BlogAlmanyaOranlar />} />
              <Route path="/blog/almanya-bahis-tahminleri" element={<BlogAlmanyaTahminleri />} />
              <Route path="/blog/almanya-bahis-uygulamalari" element={<BlogAlmanyaUygulamalar />} />
              <Route path="/blog/almanya-bahis-para-cekme" element={<BlogAlmanyaParaCekme />} />
              <Route path="/blog/almanya-bahis-guvenilir-mi" element={<BlogGuvenilirMi />} />
              <Route path="/blog/bundesliga-2-bahis" element={<BlogBundesliga2 />} />
              <Route path="/blog/almanya-bahis-sorumluluk" element={<BlogSorumluluk />} />

              {/* Dinamik Sayfalar */}
              <Route path="/giris/:slug" element={<GirisPage />} />
              <Route path="/bonus/:slug" element={<BonusPage />} />
              <Route path="/odeme/:slug" element={<OdemePage />} />
              <Route path="/para-cekme/:slug" element={<OdemePage />} />
              <Route path="/inceleme/:slug" element={<IncelemePage />} />
              <Route path="/karsilastirma/:slug" element={<KarsilastirmaPage />} />
              <Route path="/yazar/:id" element={<YazarPage />} />

              {/* Güven / E-E-A-T Sayfaları */}
              <Route path="/hakkimizda" element={<Hakkimizda />} />
              <Route path="/editoryal-politika" element={<EditoryalPolitika />} />
              <Route path="/sorumlu-kumar" element={<SorumluKumar />} />
              <Route path="/gizlilik-politikasi" element={<GizlilikPolitikasi />} />
              <Route path="/iletisim" element={<Iletisim />} />
              <Route path="/feragatname" element={<Feragatname />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
