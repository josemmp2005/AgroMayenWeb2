
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Loader from './components/Loader';

// Lazy load pages for performance (Code Splitting)
const importers = {
  home: () => import('./pages/Home'),
  privacy: () => import('./pages/Privacy'),
  cookies: () => import('./pages/Cookies'),
  legal: () => import('./pages/LegalNotice'),
  sheets: () => import('./pages/TechnicalSheets'),
  notFound: () => import('./pages/NotFound'),
};

const Home = lazy(importers.home);
const Privacy = lazy(importers.privacy);
const Cookies = lazy(importers.cookies);
const LegalNotice = lazy(importers.legal);
const TechnicalSheets = lazy(importers.sheets);
const NotFound = lazy(importers.notFound);

// Código de la página por la que entra el visitante: se descarga durante el
// loader para que, al retirarse, la página ya esté pintada debajo
const importerForPath = (pathname: string) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  switch (path) {
    case '/': return importers.home;
    case '/privacidad': return importers.privacy;
    case '/cookies': return importers.cookies;
    case '/aviso-legal': return importers.legal;
    case '/fichas-seguridad': return importers.sheets;
    default: return importers.notFound;
  }
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let videoLoaded = false;
    let criticalImagesLoaded = false;
    let minTimeElapsed = false;
    let pageLoaded = false;

    importerForPath(window.location.pathname)()
      .catch(() => undefined) // si falla, Suspense lo gestionará al renderizar
      .then(() => {
        pageLoaded = true;
        checkAllLoaded();
      });

    // Tiempo mínimo para mostrar el loader (1s)
    const minTimer = setTimeout(() => {
      minTimeElapsed = true;
      checkAllLoaded();
    }, 1000);

    // Timeout de seguridad (5s máximo)
    const safetyTimer = setTimeout(() => {
      console.warn('Timeout de seguridad: cargando página de todos modos');
      setLoading(false);
    }, 5000);

    // Precargar video (solo metadata)
    const video = document.createElement('video');
    video.src = '/videos/pc_video.mp4';
    video.preload = 'metadata';

    video.addEventListener('loadedmetadata', () => {
      videoLoaded = true;
      checkAllLoaded();
    });

    video.addEventListener('error', () => {
      videoLoaded = true; // Continuar aunque falle
      checkAllLoaded();
    });

    // Precargar solo imágenes críticas (las que se ven inmediatamente)
    const criticalImages = [
      '/imgs/agro_logo.webp',
      '/imgs/naranjas.webp'
    ];

    let loadedCount = 0;
    criticalImages.forEach(src => {
      const img = new Image();
      img.src = src;
      img.onload = img.onerror = () => {
        loadedCount++;
        if (loadedCount === criticalImages.length) {
          criticalImagesLoaded = true;
          checkAllLoaded();
        }
      };
    });

    function checkAllLoaded() {
      if (videoLoaded && criticalImagesLoaded && minTimeElapsed && pageLoaded) {
        setTimeout(() => {
          setLoading(false);
        }, 200);
      }
    }

    return () => {
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  // Con la web ya visible, descarga en segundo plano el resto de páginas para
  // que la navegación sea inmediata (si alguna no ha llegado, sale el loader)
  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      Object.values(importers).forEach((load) => load().catch(() => undefined));
    }, 1500);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && (
        <Router>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/privacidad" element={<Privacy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/aviso-legal" element={<LegalNotice />} />
              <Route path="/fichas-seguridad" element={<TechnicalSheets />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Router>
      )}
    </>
  );
};

export default App;
