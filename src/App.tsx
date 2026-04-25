import React, { ReactNode } from 'react';
import { BrowserRouter as Router, useLocation, useNavigationType, useRoutes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './pages/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import About from './pages/About';
import Contact from './pages/Contact';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import Collection from './pages/Collection';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

function ScrollManager() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const key = `scroll:${pathname}`;

    const restore = () => {
      const raw = sessionStorage.getItem(key);
      const y = raw ? Number(raw) : 0;
      if (!Number.isFinite(y)) return;

      // Single attempt instead of multiple requestAnimationFrame calls
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.min(y, maxY));
    };

    if (navigationType === 'POP') {
      // Use setTimeout instead of double requestAnimationFrame for better performance
      setTimeout(restore, 0);
    } else {
      window.scrollTo(0, 0);
    }

    let rafId = 0;
    let lastScrollY = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const currentY = window.scrollY || 0;
        // Only save if scroll position changed significantly (reduce writes)
        if (Math.abs(currentY - lastScrollY) > 10) {
          sessionStorage.setItem(key, String(currentY));
          lastScrollY = currentY;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [pathname, navigationType]);

  useEffect(() => {
    try {
      window.history.scrollRestoration = 'manual';
    } catch {
      // ignore
    }
  }, []);

  return null;
}

const PageWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: 'easeInOut' }} // Reduced duration
      style={{ willChange: 'opacity' }}
    >
      {children}
    </motion.div>
  );
};

function AnimatedRoutes() {
  const location = useLocation();
  
  const element = useRoutes([
    { path: "/", element: <PageWrapper><Home key={location.pathname} /></PageWrapper> },
    { path: "/products", element: <PageWrapper><Products /></PageWrapper> },
    { path: "/collection", element: <PageWrapper><Collection /></PageWrapper> },
    { path: "/product/:id", element: <PageWrapper><ProductDetail /></PageWrapper> },
    { path: "/checkout", element: <PageWrapper><Checkout /></PageWrapper> },
    { path: "/order-success", element: <PageWrapper><OrderSuccess /></PageWrapper> },
    { path: "/about", element: <PageWrapper><About /></PageWrapper> },
    { path: "/contact", element: <PageWrapper><Contact /></PageWrapper> },
    { path: "/shipping", element: <PageWrapper><Shipping /></PageWrapper> },
    { path: "/returns", element: <PageWrapper><Returns /></PageWrapper> },
  ], location);

  return (
    <AnimatePresence mode="wait">
      {element && React.cloneElement(element as React.ReactElement, { key: location.pathname })}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <ScrollManager />
          <div className="min-h-screen flex flex-col relative overflow-x-hidden">
            <Navbar />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}
