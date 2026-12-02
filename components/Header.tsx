import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Fuera de la home no hay vídeo detrás: la cabecera va siempre sólida
  const solid = scrolled || location.pathname !== '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Inicio', id: 'inicio' },
    { label: 'Servicios', id: 'servicios' },
    { label: 'Nosotros', id: 'nosotros' },
    { label: 'Contacto', id: 'contacto' }
  ];

  const linkTone = solid
    ? 'text-ink/80 hover:text-ink'
    : 'text-white/85 hover:text-white';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ease-out-expo ${
          solid
            ? 'bg-white/95 shadow-[0_1px_0_#d9ddd0] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-6">
          <button
            type="button"
            className="flex items-center gap-2.5"
            onClick={() => handleNavClick('inicio')}
            aria-label="AgroMayen, ir al inicio"
          >
            <img
              src="/imgs/agro_logo.webp"
              alt=""
              className="h-9 w-9 object-contain"
            />
            <span className={`font-comfortaa font-bold text-xl transition-colors duration-300 ${solid ? 'text-ink' : 'text-white'}`}>
              AgroMayen
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 ${linkTone}`}
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/fichas-seguridad"
              className={`px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 ${linkTone}`}
            >
              Fichas de Seguridad
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => handleNavClick('contacto')}
            className={`hidden lg:inline-flex px-5 py-2.5 rounded-md font-semibold text-[15px] transition-colors duration-200 ${
              solid
                ? 'bg-ink text-white hover:bg-brand-forest'
                : 'bg-brand-lime text-ink hover:bg-white'
            }`}
          >
            Contactar
          </button>

          <button
            type="button"
            className={`lg:hidden -mr-2 p-2 transition-colors ${solid ? 'text-ink' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink flex flex-col"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
          >
            <div className="flex justify-between items-center px-6 py-5">
              <span className="font-comfortaa font-bold text-xl text-white">AgroMayen</span>
              <button
                type="button"
                className="-mr-2 p-2 text-white hover:text-brand-lime transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
              >
                <X size={28} />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-6 gap-1" aria-label="Móvil">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="text-left font-display text-4xl font-bold text-white py-3 border-b border-white/10 hover:text-brand-lime transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <Link
                to="/fichas-seguridad"
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-4xl font-bold text-white py-3 border-b border-white/10 hover:text-brand-lime transition-colors"
              >
                Fichas de Seguridad
              </Link>
            </nav>

            <div className="px-6 pb-10">
              <button
                type="button"
                onClick={() => handleNavClick('contacto')}
                className="w-full bg-brand-lime text-ink py-4 rounded-md font-semibold text-lg"
              >
                Contactar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
