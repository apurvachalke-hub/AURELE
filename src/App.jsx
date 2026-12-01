import { Fragment, Suspense, lazy, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { DEMO_LIST, getDemoPath } from './data/demosData';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import AccentTheme from './components/AccentTheme';

// Route-level code splitting: each page ships as its own chunk.
const ProductDemoPage = lazy(() => import('./pages/ProductDemoPage'));
const SpecsPage = lazy(() => import('./pages/SpecsPage'));
const JournalPage = lazy(() => import('./pages/JournalPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <MotionConfig reducedMotion="user">
            <ScrollManager />
            <AccentTheme />
            <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
              <a href="#main-content" className="skip-link">
                Skip to content
              </a>
              <Navbar />
              <CartDrawer />
              <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
                <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>
                  <Routes>
                    {DEMO_LIST.map((demo) => (
                      <Fragment key={demo.id}>
                        <Route path={demo.slug} element={<ProductDemoPage demoKey={demo.id} />} />
                        <Route path={getDemoPath(demo, 'specs')} element={<SpecsPage demoKey={demo.id} />} />
                        <Route
                          path={getDemoPath(demo, 'journal')}
                          element={<JournalPage demoKey={demo.id} />}
                        />
                        <Route
                          path={getDemoPath(demo, 'journal/:slug')}
                          element={<ArticlePage demoKey={demo.id} />}
                        />
                      </Fragment>
                    ))}
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
              <BackToTop />
            </div>
          </MotionConfig>
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
}
