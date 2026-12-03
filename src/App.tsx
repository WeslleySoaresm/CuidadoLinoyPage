import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Footer } from './components/Footer'; 
import { WhatsAppButton } from './components/WhatsAppButton';
import { Navbar } from './components/NavBar';
import { CookieNotice } from './components/CookieNotice';
import { SeoManager } from './components/SeoManager';

const Planos = lazy(() => import('./pages/Planos').then(({ Planos }) => ({ default: Planos })));
const SejaCuidadora = lazy(() => import('./pages/SejaCuidadora').then(({ SejaCuidadora }) => ({ default: SejaCuidadora })));
const Metodologia = lazy(() => import('./pages/Metodologia').then(({ Metodologia }) => ({ default: Metodologia })));
const Sobre = lazy(() => import('./pages/Sobre').then(({ Sobre }) => ({ default: Sobre })));
const Servicos = lazy(() => import('./pages/Servicos').then(({ Servicos }) => ({ default: Servicos })));
const ZonasAtendimento = lazy(() => import('./pages/ZonasAtendimento').then(({ ZonasAtendimento }) => ({ default: ZonasAtendimento })));
const PrivacyPage = lazy(() => import('./pages/Legal').then(({ PrivacyPage }) => ({ default: PrivacyPage })));
const CookiesPage = lazy(() => import('./pages/Legal').then(({ CookiesPage }) => ({ default: CookiesPage })));
const TermsPage = lazy(() => import('./pages/Legal').then(({ TermsPage }) => ({ default: TermsPage })));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoManager />
      <div className="min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        
        {/* O padding-top (pt) aqui é crucial porque a Navbar é fixed */}
        <main className="flex-grow">
          <Suspense fallback={<div className="min-h-[40vh]" aria-label="A carregar página" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/metodologia" element={<Metodologia />} />
              <Route path="/quem-somos" element={<Sobre />} />
              <Route path="/servicos" element={<Servicos />} />
              <Route path="/zonas-de-atendimento" element={<ZonasAtendimento />} />
              <Route path="/planos" element={<Planos />} />
              <Route path="/seja-cuidadora" element={<SejaCuidadora />} />
              <Route path="/privacidade" element={<PrivacyPage />} />
              <Route path="/cookies" element={<CookiesPage />} />
              <Route path="/termos" element={<TermsPage />} />
              <Route
                path="*"
                element={
                  <section className="mx-auto max-w-3xl px-5 py-24 text-center">
                    <h1 className="mb-4 text-3xl font-black text-slate-900">Página não encontrada</h1>
                    <p className="text-slate-600">Verifique o endereço ou volte à página inicial.</p>
                  </section>
                }
              />
            </Routes>
          </Suspense>
        </main>
        
        <Footer />
        <WhatsAppButton />
        <CookieNotice />
      </div>
    </BrowserRouter>
  );
}