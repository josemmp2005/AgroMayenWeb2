import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId: string) => {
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

  const linkClass = 'text-sage hover:text-white transition-colors';

  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <button
              type="button"
              className="flex items-center gap-3 mb-6"
              onClick={() => handleNavClick('inicio')}
              aria-label="AgroMayen, ir al inicio"
            >
              <img
                src="/imgs/agro_logo.webp"
                alt=""
                className="w-11 h-11 object-contain"
              />
              <span className="font-comfortaa font-bold text-2xl text-white">AgroMayen</span>
            </button>
            <p className="text-sage leading-relaxed max-w-sm">
              Especialistas en soluciones fitosanitarias para la agricultura moderna. Protegemos tus cultivos con los mejores productos del mercado.
            </p>
          </div>

          <nav aria-label="Navegación del pie">
            <h4 className="font-display text-white font-bold mb-5 text-lg">Navegación</h4>
            <ul className="space-y-3">
              <li><button type="button" onClick={() => handleNavClick('inicio')} className={linkClass}>Inicio</button></li>
              <li><button type="button" onClick={() => handleNavClick('servicios')} className={linkClass}>Servicios</button></li>
              <li><button type="button" onClick={() => handleNavClick('nosotros')} className={linkClass}>Sobre Nosotros</button></li>
              <li><button type="button" onClick={() => handleNavClick('contacto')} className={linkClass}>Contacto</button></li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h4 className="font-display text-white font-bold mb-5 text-lg">Legal y Ayuda</h4>
            <ul className="space-y-3">
              <li><Link to="/fichas-seguridad" className={linkClass}>Fichas de Seguridad</Link></li>
              <li><Link to="/privacidad" className={linkClass}>Política de Privacidad</Link></li>
              <li><Link to="/cookies" className={linkClass}>Política de Cookies</Link></li>
              <li><Link to="/aviso-legal" className={linkClass}>Aviso Legal</Link></li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/15 pt-8">
          <p className="text-sage/80 text-sm">
            &copy; {new Date().getFullYear()} AgroMayen. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
