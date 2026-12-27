import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Info, X } from 'lucide-react';
import { STORE_INFO } from './data/storeData';
import Opening3DIntro from './components/Opening3DIntro';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LicencePage from './pages/LicencePage';
import PharmacistPage from './pages/PharmacistPage';
import StockPage from './pages/StockPage';
import CounterQRPage from './pages/CounterQRPage';
import ContactPage from './pages/ContactPage';

const ScrollBackdrop3D = lazy(() => import('./components/ScrollBackdrop3D'));

function RouteScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(id);
  }, [pathname]);

  return null;
}

export default function App() {
  const [showBanner, setShowBanner] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  return (
    <BrowserRouter>
      <RouteScrollManager />

      <div className="relative min-h-screen w-full text-slate-900">
        {/* Cinematic 3D Opening Intro */}
        {!introDone && <Opening3DIntro onComplete={() => setIntroDone(true)} />}

        {/* Lenis inertial smooth scrolling synced to GSAP ScrollTrigger */}
        <SmoothScroll enabled={introDone} />

        {/* GSAP Scrubbed Scroll Progress Rail */}
        <ScrollProgressBar />

        {/* Ambient Scroll-Linked 3D Background Layer */}
        <Suspense fallback={null}>
          <ScrollBackdrop3D />
        </Suspense>

        <div className="relative z-10 flex min-h-screen flex-col">
          {/* Demo Banner matching PDF mockup */}
          {showBanner && (
            <div className="border-b border-amber-300/70 bg-amberBanner-100/95 px-4 py-2 text-amberBanner-800 no-print">
              <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-medium sm:text-[13px]">
                  <Info className="h-4 w-4 shrink-0 text-amber-700" />
                  <span>{STORE_INFO.demoBannerText}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBanner(false)}
                  aria-label="Dismiss demo banner"
                  className="rounded-md p-1 text-amber-800/75 transition hover:bg-amber-200/60 hover:text-amber-950"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/licence" element={<LicencePage />} />
              <Route path="/pharmacist" element={<PharmacistPage />} />
              <Route path="/stock" element={<StockPage />} />
              <Route path="/qr" element={<CounterQRPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Fallback to Home */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}
