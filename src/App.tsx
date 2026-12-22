import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import './styles/animations.css';

// Infra / providers / always-mounted UI — kept eager (tiny, needed on every route)
import { AuthProvider } from './context/AuthContext';
import { BlogProvider } from './context/BlogContext';
import { LanguageProvider } from './context/LanguageContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { WatchlistProvider } from './context/WatchlistContext';
import DefaultSEO from './Components/DefaultSEO';
import AdminGate from './Components/AdminGate';
import BackToTop from './Components/BackToTop';
import ScrollProgress from './Components/ScrollProgress';
import { Analytics } from '@vercel/analytics/react';
import useAdSenseControl from './Components/AdSenseControl';
import FloatingAIChat from './Components/FloatingAIChat';
import NewsletterModal from './Components/NewsletterModal';
import InstallAppBanner from './Components/InstallAppBanner';
import StickyToolCta from './Components/StickyToolCta';

// Route components — lazy loaded so each page ships in its own chunk
const LandingPage = lazy(() => import('./pages/Landing'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AllNews = lazy(() => import('./Components/Exnews'));
const PresNews = lazy(() => import('./Components/PressNews'));
const Exn = lazy(() => import('./Components/Exn'));
const Advertise = lazy(() => import('./Components/advertise'));
const Trend = lazy(() => import('./Components/Trend'));
const MainDashboard = lazy(() => import('./pages/MainAdminDash'));
const Watchlist = lazy(() => import('./Components/Watchlist'));
const SearchPage = lazy(() => import('./Components/SearchPage'));
const NewsDetail = lazy(() => import('./Components/NewsDetail'));
const BlogHome = lazy(() => import('./Components/BlogHome'));
const BlogPostDetail = lazy(() => import('./Components/BlogPostDetail'));
const Learn = lazy(() => import('./Components/Learn'));
const InDepthNewsPage = lazy(() => import('./pages/InDepthNewsPage'));
const EventRadar = lazy(() => import('./Components/EventRadar'));
const Listing = lazy(() => import('./Components/Listings'));
const CoinDetail = lazy(() => import('./Components/CoinDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AllAINews = lazy(() => import('./pages/AllAINews'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const FAQ = lazy(() => import('./pages/FAQ'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const ArbitrageChecker = lazy(() => import('./Components/ArbitrageChecker'));
const CryptoTools = lazy(() => import('./Components/CryptoTools'));
const ArbitrageDashboard = lazy(() => import('./pages/ArbitrageDashboard'));
const AirdropDetail = lazy(() => import('./pages/AirdropDetail'));
const FearGreedPage = lazy(() => import('./pages/tools/FearGreed'));
const GasTrackerPage = lazy(() => import('./pages/tools/GasTracker'));
const ScamCheckPage = lazy(() => import('./pages/tools/ScamCheck'));
const CompareCoinsPage = lazy(() => import('./pages/tools/CompareCoins'));
const TokenUnlocksPage = lazy(() => import('./pages/tools/TokenUnlocks'));
const FundingPage = lazy(() => import('./pages/tools/Funding'));
const P2PPage = lazy(() => import('./pages/tools/P2P'));
const LiquidationsPage = lazy(() => import('./pages/tools/Liquidations'));
const AlertsPage = lazy(() => import('./pages/Alerts'));
const PortfolioPage = lazy(() => import('./pages/Portfolio'));
const DailyDigestArchive = lazy(() => import('./pages/DailyDigest'));
const TrendingDeskArchive = lazy(() => import('./pages/TrendingDesk'));
const AiPapersPage = lazy(() => import('./pages/AiPapers'));
const PredictionsHub = lazy(() => import('./pages/Predictions'));
const PredictionDetail = lazy(() => import('./pages/PredictionDetail'));
const LiveHub = lazy(() => import('./pages/Live'));
const LiveDetail = lazy(() => import('./pages/LiveDetail'));
const AuthorPage = lazy(() => import('./pages/AuthorPage'));
const AuthorIndex = lazy(() =>
  import('./pages/AuthorPage').then((m) => ({ default: m.AuthorIndex }))
);
const CoinpediaPartnerPage = lazy(() => import('./pages/CoinpediaPartnerPage'));
const CoinNewsHub = lazy(() => import('./pages/CoinNewsHub'));
const WhyCoinToday = lazy(() => import('./pages/WhyCoinToday'));
const EventKindHub = lazy(() => import('./pages/EventKindHub'));
const MarketMoversPage = lazy(() => import('./pages/MarketMoversPage'));
const PricePage = lazy(() => import('./pages/PricePage'));
const IndiaHub = lazy(() => import('./pages/IndiaDesk'));
const IndiaGuidePage = lazy(() =>
  import('./pages/IndiaDesk').then((m) => ({ default: m.IndiaGuidePage })),
);
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));
const EtfFlowsPage = lazy(() => import('./pages/EtfFlows'));
const EmbedFearGreed = lazy(() => import('./pages/embed/EmbedFearGreed'));
const EmbedArb = lazy(() => import('./pages/embed/EmbedArb'));
const TikTokHub = lazy(() => import('./pages/TikTokHub'));
const TikTokPlaybook = lazy(() => import('./pages/TikTokPlaybook'));


const ScrollToTop: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
};

/** Site-wide dark market canvas — every route, not just landing/news */
const SiteTheme: React.FC = () => {
  useEffect(() => {
    const apply = (theme: 'light' | 'dark') => {
      const html = document.documentElement;
      const root = document.getElementById('root');
      html.setAttribute('data-theme', theme);
      html.setAttribute('data-bs-theme', theme);
      document.body.setAttribute('data-theme', theme);
      document.body.setAttribute('data-bs-theme', theme);
      const dark = theme !== 'light';
      html.classList.toggle('ns-dark', dark);
      html.classList.toggle('landing-cc-active', dark);
      document.body.classList.toggle('ns-dark', dark);
      document.body.classList.toggle('landing-cc-active', dark);
      const bg = dark ? '#0b1220' : '';
      html.style.backgroundColor = bg;
      document.body.style.backgroundColor = bg;
      if (root) root.style.backgroundColor = bg;
    };

    // One-time migrate: old default was light — site is dark market UI now
    if (!localStorage.getItem('cc-theme-v2')) {
      localStorage.setItem('cc-theme', 'dark');
      localStorage.setItem('cc-theme-v2', '1');
    }
    const saved = (localStorage.getItem('cc-theme') as 'light' | 'dark' | null) || 'dark';
    apply(saved);

    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === 'light' || detail === 'dark') apply(detail);
    };
    window.addEventListener('cc-theme-change', onChange);
    return () => window.removeEventListener('cc-theme-change', onChange);
  }, []);
  return null;
};

const isEmbedPath = (pathname: string) => pathname.startsWith('/embed');

// AdSense control - disable ads on aggregated content pages
const AdSenseController: React.FC = () => {
  useAdSenseControl();
  return null;
};

/** Hide site chrome (chat, newsletter, progress, telegram FAB) on iframe embeds for partners. */
const SiteChrome: React.FC = () => {
  const { pathname } = useLocation();
  const embed = isEmbedPath(pathname);

  useEffect(() => {
    document.body.classList.toggle('embed-mode', embed);
    const fab = document.querySelector<HTMLElement>('.telegram-fab');
    if (fab) fab.style.display = embed ? 'none' : '';
    return () => {
      document.body.classList.remove('embed-mode');
      if (fab) fab.style.display = '';
    };
  }, [embed]);

  if (embed) return null;
  return (
    <>
      <ScrollProgress />
      <BackToTop />
      <FloatingAIChat />
      <StickyToolCta />
      <NewsletterModal />
      <InstallAppBanner />
    </>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BlogProvider>
          <CurrencyProvider>
            <WatchlistProvider>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <ScrollToTop />
              <SiteTheme />
              <AdSenseController />
              <SiteChrome />
              <div className="App">
                <DefaultSEO />
                <Analytics />
                <Suspense fallback={<div className="route-loading" style={{ minHeight: '60vh' }} />}>
                <Routes>
                  <Route path="/embed/fear-greed" element={<EmbedFearGreed />} />
                  <Route path="/embed/arb" element={<EmbedArb />} />
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/tiktok" element={<TikTokHub />} />
                  <Route path="/tiktok/playbook" element={<TikTokPlaybook />} />
                  <Route path="/daily-digest" element={<DailyDigestArchive />} />
                  <Route path="/trending-desk" element={<TrendingDeskArchive />} />
                  <Route path="/ai-papers" element={<AiPapersPage />} />
                  {/* Old Agents UI → Google Trends desk blog */}
                  <Route path="/ai-agents" element={<Navigate to="/trending-desk" replace />} />
                  <Route path="/predictions" element={<PredictionsHub />} />
                  <Route path="/prediction/:coinId" element={<PredictionDetail />} />
                  <Route path="/live" element={<LiveHub />} />
                  <Route path="/live/:slug" element={<LiveDetail />} />
                  <Route path="/authors" element={<AuthorIndex />} />
                  <Route path="/author/:slug" element={<AuthorPage />} />
                  <Route path="/partners/coinpedia" element={<CoinpediaPartnerPage />} />
                  <Route path="/blog/:id" element={<BlogPostDetail />} />
                  <Route path="/blog" element={<BlogHome />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/login" element={<LoginPage />} />
                  {/* <Route path="/admin" element={<AdminGate><   MainDashboard/></AdminGate>} /> */}
                  <Route path="/All-exclusive-news" element={<AllNews />} /> 
                  <Route path="/press-news" element={<PresNews />} /> 
                  <Route path="/exclusive-news" element={< Exn/ >} /> 
                  <Route path="/advertise" element={<  Advertise />} /> 
                  <Route path="/All-Trending-news" element={<  Trend />} /> 
                  <Route path="/beyond-the-headlines" element={<InDepthNewsPage />} />
                  <Route path="/listings" element={<Listing />} />
                  <Route path="/market-movers" element={<MarketMoversPage />} />
                  <Route path="/market-movers/:week" element={<MarketMoversPage />} />
                  <Route path="/events/:kind" element={<EventKindHub />} />
                  <Route path="/events" element={<EventRadar />} />
                  <Route path="/ai-news" element={<AllAINews />} />
                  <Route path="/news/:id" element={<NewsDetail />} />
                  <Route path="/coin/:coinId/news" element={<CoinNewsHub />} />
                  <Route path="/today/why-is-:coinId-up" element={<WhyCoinToday />} />
                  <Route path="/today/why-is-:coinId-down" element={<WhyCoinToday />} />
                  <Route path="/price/:coinId" element={<PricePage />} />
                  <Route path="/coin/:coinId" element={<CoinDetail />} />
                  <Route path="/in/:slug" element={<IndiaGuidePage />} />
                  <Route path="/in" element={<IndiaHub />} />
                  <Route path="/etf/bitcoin-flows" element={<EtfFlowsPage />} />
                  <Route path="/main-dashboard" element={<AdminGate><   MainDashboard/></AdminGate>} /> 
                  {/* <Route path="/press-release-detail" element={<PressReleaseDetail />} /> */}
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/watchlist" element={<Watchlist />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/disclaimer" element={<Disclaimer />} />
                  <Route path="/arbitrage" element={<ArbitrageChecker />} />
                  <Route path="/arbitrage-scanner" element={<ArbitrageDashboard />} />
                  <Route path="/airdrop/:id" element={<AirdropDetail />} />
                  <Route path="/tools" element={<CryptoTools />} />
                  <Route path="/tools/fear-greed" element={<FearGreedPage />} />
                  <Route path="/tools/gas" element={<GasTrackerPage />} />
                  <Route path="/tools/gas/:chain" element={<GasTrackerPage />} />
                  <Route path="/tools/scam-check" element={<ScamCheckPage />} />
                  <Route path="/tools/scam-check/:chainId/:address" element={<ScamCheckPage />} />
                  <Route path="/tools/unlocks" element={<TokenUnlocksPage />} />
                  <Route path="/tools/funding" element={<FundingPage />} />
                  <Route path="/tools/p2p" element={<P2PPage />} />
                  <Route path="/tools/liquidations" element={<LiquidationsPage />} />
                  <Route path="/tools/:slug" element={<CalculatorPage />} />
                  <Route path="/alerts" element={<AlertsPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/compare" element={<CompareCoinsPage />} />
                  <Route path="/compare/:slug" element={<CompareCoinsPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                </Suspense>
              </div>
            </Router>
            </WatchlistProvider>
          </CurrencyProvider>
        </BlogProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;

