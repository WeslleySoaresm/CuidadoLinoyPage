import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Planos } from './pages/Planos';
import { SejaCuidadora } from './pages/SejaCuidadora';
import { Footer } from './components/Footer'; 
import { WhatsAppButton } from './components/WhatsAppButton';
import { Metodologia } from './pages/Metodologia';
import { Navbar } from './components/NavBar';
import { CookieNotice } from './components/CookieNotice';
import { CookiesPage, PrivacyPage, TermsPage } from './pages/Legal';
import { SeoManager } from './components/SeoManager';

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
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/metodologia" element={<Metodologia />} />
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
        </main>
        
        <Footer />
        <WhatsAppButton />
        <CookieNotice />
      </div>
    </BrowserRouter>
  );
}