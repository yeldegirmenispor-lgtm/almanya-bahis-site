import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import PlatformCard from '../components/PlatformCard';
import { platforms, bonusPages } from '../data/platforms';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';

const homeSchema = [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Almanya Bahis Siteleri', url: 'https://berlinkaplani.com' },
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Almanya Bahis', url: 'https://berlinkaplani.com' },
];

const homeFAQ = [
  { q: 'Almanya bahis siteleri Türkçe destekliyor mu?', a: 'Bazı siteler (Bet365, Bwin) Türkçe dil desteği sunuyor. GGL lisanslı Tipico Almanca ağırlıklı ama mobil uygulaması Türkçe mevcut.' },
  { q: 'Almanya bahis sitelerine para yatırmak güvenli mi?', a: 'GGL ve MGA lisanslı sitelerde fon ayrımı zorunlu. Paranız ayrı hesaplarda tutuluyor. Lisanssız sitelerden kesinlikle uzak durun.' },
  { q: 'En iyi Bundesliga bahis oranlarını kim veriyor?', a: 'Tipico Almanya piyasasında en yüksek Bundesliga oranlarını sunuyor. Bet365 ise canlı bahis derinliği ile öne çıkıyor.' },
  { q: 'GGL lisansı nedir?', a: 'GGL (Gemeinsame Glücksspielbehörde der Länder), Almanya\'nın tüm kumarhane ve bahis faaliyetlerini düzenleyen devlet kurumudur. 2021 yılında kurulan bu otorite, online bahisi yasal zemine taşımıştır.' },
  { q: 'Türkiye\'den Almanya bahis sitelerine nasıl erişilir?', a: 'VPN kullanımı en yaygın yöntemdir. Papara ile yatırım yapılabilir, kripto para ile sorunsuz işlem mümkündür. Çoğu sitenin mobil uygulaması mevcuttur.' },
];

export default function HomePage() {
  const topPlatforms = platforms.slice(0, 6);

  return (
    <div className="pt-20">
      <SEOHead
        title="Almanya Bahis Siteleri | GGL Lisanslı Platformlar 2025"
        description="Almanya bahis siteleri rehberi. GGL lisanslı platformlar, Bundesliga oranlar, bonus teklifleri. Güvenilir alman bahis sitesi bul."
        path="/"
        schema={homeSchema}
      />

      {/* Hero Section */}
      <section className="relative py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ab-green/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-ab-gold/10 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex justify-center gap-2 mb-6">
            <Badge variant="outline" className="border-ab-accent/50 text-ab-accent bg-ab-accent/10 px-4 py-1.5">
              GGL Lisanslı
            </Badge>
            <Badge variant="outline" className="border-ab-gold/50 text-ab-gold bg-ab-gold/10 px-4 py-1.5">
              2025 Güncel
            </Badge>
            <Badge variant="outline" className="border-white/30 text-white/70 bg-white/5 px-4 py-1.5">
              Güvenilir
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-ab-green via-ab-accent to-ab-gold bg-clip-text text-transparent">
              Almanya Bahis Siteleri
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-medium mb-2">
            En Güvenilir Alman Platformları 2025
          </p>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            GGL lisanslı Almanya bahis siteleri, Bundesliga oranları, hoşgeldin bonusları ve güvenli ödeme yöntemleri. Türk oyuncular için kapsamlı rehber.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button asChild size="lg" className="bg-gradient-to-r from-ab-green to-ab-accent hover:opacity-90 text-white px-8 py-6 text-lg rounded-xl">
              <Link to="/karsilastirma/en-iyi-almanya-bahis">En İyi Siteleri Gör</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg rounded-xl">
              <Link to="/blog/almanya-bahis-siteleri">Tam Rehberi Oku</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: '8', label: 'Bölüm', icon: '📚' },
              { num: '15', label: 'SEO Makalesi', icon: '📝' },
              { num: '10', label: 'Platform', icon: '🏆' },
              { num: '350K+', label: 'Aylık Arama', icon: '🔍' },
            ].map(stat => (
              <Card key={stat.label} className="bg-white/[0.03] border-white/10 hover:border-ab-accent/30 transition-colors">
                <CardContent className="pt-5 pb-4 text-center">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-2xl font-bold text-ab-gold">{stat.num}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* Platform Cards */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <Badge className="bg-ab-green/20 text-ab-accent border-ab-green/30 mb-4">TOP 6 PLATFORM</Badge>
            <h2 className="text-3xl md:text-5xl font-black">
              <span className="bg-gradient-to-r from-ab-green to-ab-gold bg-clip-text text-transparent">
                2025 En İyi Almanya Bahis Siteleri
              </span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              GGL ve MGA lisanslı, Bundesliga oranlarında lider, güvenilir Almanya bahis platformları
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topPlatforms.map((p, i) => (
              <PlatformCard key={p.id} platform={p} rank={i + 1} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild size="lg" className="bg-gradient-to-r from-ab-green to-ab-accent text-white rounded-xl px-8">
              <Link to="/karsilastirma/en-iyi-almanya-bahis">Tüm Platformları Gör →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* Comparison Table */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="bg-ab-gold/20 text-ab-gold border-ab-gold/30 mb-4">KARŞILAŞTIRMA</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-white">Platform Karşılaştırma Tablosu</h2>
          </div>
          <Card className="bg-white/[0.03] border-white/10 overflow-hidden">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead className="text-gray-400">Platform</TableHead>
                    <TableHead className="text-gray-400">Puan</TableHead>
                    <TableHead className="text-gray-400">Lisans</TableHead>
                    <TableHead className="text-gray-400">Bonus</TableHead>
                    <TableHead className="text-gray-400">Çekim</TableHead>
                    <TableHead className="text-gray-400 text-right"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {platforms.slice(0, 8).map(p => (
                    <TableRow key={p.id} className="border-white/5 hover:bg-white/[0.03]">
                      <TableCell className="text-white font-bold">{p.logo} {p.name}</TableCell>
                      <TableCell><Badge className="bg-ab-gold/20 text-ab-gold border-ab-gold/30">{p.rating}</Badge></TableCell>
                      <TableCell className="text-gray-400 text-sm">{p.license}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{p.bonus}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{p.withdrawal}</TableCell>
                      <TableCell className="text-right">
                        <Button asChild size="sm" className="bg-ab-green/20 text-ab-accent hover:bg-ab-green/30 border border-ab-green/30">
                          <Link to={`/giris/${p.slug}`}>Giriş</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* GGL Info Tabs */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="bg-ab-green/20 text-ab-accent border-ab-green/30 mb-4">LİSANS SİSTEMİ</Badge>
            <h2 className="text-3xl md:text-4xl font-black">
              <span className="bg-gradient-to-r from-ab-gold to-ab-green bg-clip-text text-transparent">
                GGL Lisansı Neden Önemli?
              </span>
            </h2>
          </div>
          <Tabs defaultValue="guvenlik" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white/[0.03] border border-white/10 rounded-xl p-1 mb-6">
              <TabsTrigger value="guvenlik" className="data-[state=active]:bg-ab-green/20 data-[state=active]:text-ab-accent rounded-lg">Güvenlik</TabsTrigger>
              <TabsTrigger value="koruma" className="data-[state=active]:bg-ab-green/20 data-[state=active]:text-ab-accent rounded-lg">Oyuncu Koruma</TabsTrigger>
              <TabsTrigger value="karsilastirma" className="data-[state=active]:bg-ab-green/20 data-[state=active]:text-ab-accent rounded-lg">GGL vs MGA</TabsTrigger>
            </TabsList>
            <TabsContent value="guvenlik">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: '🛡️', title: 'Fon Ayrımı Zorunlu', desc: 'Müşterilerin fonları ayrı hesaplarda tutulur — platform iflas etse de paranız güvende.' },
                  { icon: '⚡', title: 'Hızlı Ödeme Garantisi', desc: 'GGL lisanslı siteler maksimum 5 iş günü içinde ödeme yapmak zorunda.' },
                  { icon: '🔒', title: 'Bağımsız Denetim', desc: 'Yıllık üçüncü taraf denetim zorunlu. eCOGRA, iTech Labs veya GLI sertifikalı.' },
                  { icon: '📋', title: 'SSL Şifreleme', desc: 'HTTPS ve güçlü şifrelemeli bağlantı tüm GGL lisanslı sitelerde zorunlu.' },
                ].map(item => (
                  <Card key={item.title} className="bg-white/[0.03] border-white/10 hover:border-ab-accent/30 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <span className="text-3xl">{item.icon}</span>
                      <CardTitle className="text-white text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-400">{item.desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="koruma">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: '🎯', title: 'LUGAS Sistemi', desc: 'Oyuncu kendi kendini tüm GGL sitelerinden dışlama için tek kayıt sistemi.' },
                  { icon: '⏰', title: 'Soğuma Süresi', desc: '24 saat ile 1 ay arası hesap dondurma imkanı.' },
                  { icon: '💰', title: 'Günlük Limit', desc: 'Günlük maksimum 1.000 euro bahis limiti — tüm GGL sitelerinde geçerli.' },
                  { icon: '🔔', title: 'Gerçeklik Kontrolü', desc: 'Belirli miktarı aşınca oyun süresi ve para kaybı bildirim sistemi.' },
                ].map(item => (
                  <Card key={item.title} className="bg-white/[0.03] border-white/10 hover:border-ab-accent/30 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <span className="text-3xl">{item.icon}</span>
                      <CardTitle className="text-white text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-400">{item.desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="karsilastirma">
              <Card className="bg-white/[0.03] border-white/10">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/10 hover:bg-transparent">
                        <TableHead className="text-gray-400">Özellik</TableHead>
                        <TableHead className="text-gray-400">GGL</TableHead>
                        <TableHead className="text-gray-400">MGA</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { feature: 'Kapsam', ggl: 'Almanya özel', mga: 'Avrupa geneli' },
                        { feature: 'Katılık', ggl: 'En katı', mga: 'Daha esnek' },
                        { feature: 'Bahis Limiti', ggl: '1.000€/gün', mga: 'Sınırsız' },
                        { feature: 'Fon Ayrımı', ggl: 'Zorunlu', mga: 'Zorunlu' },
                        { feature: 'Ödeme Süresi', ggl: 'Max 5 iş günü', mga: 'Değişken' },
                        { feature: 'Oyuncu Koruma', ggl: 'LUGAS sistemi', mga: 'Self-exclusion' },
                      ].map(row => (
                        <TableRow key={row.feature} className="border-white/5 hover:bg-white/[0.03]">
                          <TableCell className="text-white font-medium">{row.feature}</TableCell>
                          <TableCell className="text-ab-accent">{row.ggl}</TableCell>
                          <TableCell className="text-gray-400">{row.mga}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="border-ab-accent/50 text-ab-accent hover:bg-ab-accent/10 rounded-xl">
              <Link to="/blog/ggl-lisansi-nedir">GGL Lisansı Hakkında Detaylı Bilgi →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* Access Methods */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="bg-ab-blue/20 text-ab-blue border-ab-blue/30 mb-4">ERİŞİM</Badge>
            <h2 className="text-3xl md:text-4xl font-black">
              <span className="bg-gradient-to-r from-ab-accent to-ab-gold bg-clip-text text-transparent">
                Türkiye'den Erişim Yöntemleri
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '🌐', title: 'VPN', desc: 'Türkiye IP engelini aşmanın en yaygın yöntemi. Güvenilir VPN servisleri ile sorunsuz erişim.', badge: 'En Yaygın' },
              { icon: '💳', title: 'Papara', desc: 'Almanya siteleri genellikle Papara kabul eder. Anında yatırım ve 1-2 iş günü çekim.', badge: 'Hızlı' },
              { icon: '₿', title: 'Kripto', desc: 'Bitcoin, USDT gibi kripto paralar ile sorunsuz ve hızlı işlem yapabilirsiniz.', badge: 'Anonim' },
              { icon: '📱', title: 'Mobil', desc: 'Almanya bahis sitelerinin çoğu Android/iOS uygulaması sunar.', badge: 'Kolay' },
            ].map(item => (
              <Card key={item.title} className="bg-white/[0.03] border-white/10 hover:border-ab-accent/30 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{item.icon}</span>
                    <Badge variant="outline" className="border-ab-accent/30 text-ab-accent text-[10px]">{item.badge}</Badge>
                  </div>
                  <CardTitle className="text-white text-lg group-hover:text-ab-accent transition-colors">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400">{item.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* Bonus Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="bg-ab-red/20 text-red-400 border-ab-red/30 mb-4">BONUSLAR</Badge>
            <h2 className="text-3xl md:text-4xl font-black">
              <span className="bg-gradient-to-r from-ab-gold to-ab-red bg-clip-text text-transparent">
                Almanya Bahis Bonusları
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bonusPages.slice(0, 6).map(bonus => (
              <Link key={bonus.slug} to={`/bonus/${bonus.slug}`}>
                <Card className="bg-white/[0.03] border-white/10 hover:border-ab-gold/30 transition-all duration-300 h-full group">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge className={
                        bonus.priority === 'kritik' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                        bonus.priority === 'yuksek' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-green-500/20 text-green-400 border-green-500/30'
                      }>
                        {bonus.volume}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-lg group-hover:text-ab-gold transition-colors">{bonus.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-500">{bonus.keyword}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* Blog Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="bg-ab-green/20 text-ab-accent border-ab-green/30 mb-4">BLOG</Badge>
            <h2 className="text-3xl md:text-4xl font-black">
              <span className="bg-gradient-to-r from-ab-green to-ab-accent bg-clip-text text-transparent">
                Blog & Rehberler
              </span>
            </h2>
            <p className="text-gray-400 mt-3">E-E-A-T odaklı, uzman yazarlı SEO makaleleri</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { slug: 'almanya-bahis-siteleri', title: 'Almanya Bahis Siteleri: 2025 Tam Rehber', author: 'Murat Demir', volume: '15.000+/ay' },
              { slug: 'bundesliga-bahis-rehberi', title: 'Bundesliga Bahis Rehberi: Oranlar ve Stratejiler', author: 'Murat Demir', volume: '10.000+/ay' },
              { slug: 'ggl-lisansi-nedir', title: 'GGL Lisansı Nedir? Almanya Lisans Sistemi', author: 'Selin Arslan', volume: '4.000+/ay' },
              { slug: 'almanya-bahis-bonusu', title: 'Almanya Bahis Bonusu: Free Bet ve Hoşgeldin', author: 'Selin Arslan', volume: '6.000+/ay' },
              { slug: 'almanya-canli-bahis', title: 'Almanya Canlı Bahis: In-Play Kazanma Rehberi', author: 'Can Yıldız', volume: '5.000+/ay' },
              { slug: 'value-bet-nedir', title: 'Value Bet Nedir? Değer Bahsi Bulma Rehberi', author: 'Can Yıldız', volume: '4.500+/ay' },
            ].map(article => (
              <Link key={article.slug} to={`/blog/${article.slug}`}>
                <Card className="bg-white/[0.03] border-white/10 hover:border-ab-accent/30 transition-all duration-300 h-full group">
                  <CardHeader>
                    <Badge variant="outline" className="border-ab-accent/30 text-ab-accent w-fit text-[10px]">{article.volume}</Badge>
                    <CardTitle className="text-white text-lg group-hover:text-ab-accent transition-colors leading-snug">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-500">✍️ {article.author}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild size="lg" className="bg-gradient-to-r from-ab-green to-ab-accent text-white rounded-xl px-8">
              <Link to="/blog/almanya-bahis-siteleri">Tüm Makaleleri Gör →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator className="bg-white/5" />

      {/* FAQ Accordion */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <Badge className="bg-white/10 text-white/70 border-white/20 mb-4">SSS</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-white">Sık Sorulan Sorular</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {homeFAQ.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="glass rounded-xl border-white/10 px-6 data-[state=open]:border-ab-accent/30">
                <AccordionTrigger className="text-white font-medium hover:text-ab-accent py-5 text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
