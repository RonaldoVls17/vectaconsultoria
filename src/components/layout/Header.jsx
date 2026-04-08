import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import VectaLogo from '../vecta/VectaLogo';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Soluções', path: '/solucoes' },
  { label: 'Contato', path: '/contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-vecta-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" aria-label="VECTA Home">
              <VectaLogo size={28} />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors py-1 group ${
                    scrolled ? 'text-vecta-text hover:text-vecta-dark' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-vecta-red transition-all duration-300 ${
                      location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}
            </nav>

            <div className="hidden md:block">
              <Link
                to="/contato"
                className="shimmer-btn inline-flex items-center gap-2 bg-vecta-red text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-vecta-red/90 transition-colors"
              >
                Diagnóstico gratuito
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className={`md:hidden p-2 transition-colors ${scrolled ? 'text-vecta-dark' : 'text-white'}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 shadow-2xl md:hidden"
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-10">
                  <VectaLogo size={24} />
                  <button onClick={() => setMobileOpen(false)} aria-label="Fechar menu">
                    <X className="w-6 h-6 text-vecta-dark" />
                  </button>
                </div>
                <nav className="flex flex-col gap-1 flex-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`text-base font-medium px-4 py-3 rounded-lg transition-colors ${
                        location.pathname === link.path
                          ? 'bg-vecta-bg text-vecta-dark'
                          : 'text-vecta-text hover:bg-vecta-bg'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <Link
                  to="/contato"
                  className="shimmer-btn flex items-center justify-center gap-2 bg-vecta-red text-white font-semibold px-5 py-3 rounded-lg mt-6"
                >
                  Diagnóstico gratuito
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
