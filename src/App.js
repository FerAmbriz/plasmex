import React, { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from 'react-router-dom';
import './App.css';

import Inicio from './pages/Inicio';
import Servicios from './pages/Servicios';
import Contacto from './pages/Contacto';
import Sobre from './pages/Sobre';
import ScrollToTop from './components/ScrollToTop';
import BrandMark from './components/BrandMark';

const NAV_LINKS = [
  { to: '/', label: 'Inicio', index: '01' },
  { to: '/servicios', label: 'Servicios', index: '02' },
  { to: '/sobre', label: 'Sobre', index: '03' },
  { to: '/contacto', label: 'Contacto', index: '04' },
];

function Arrow({ className = '' }) {
  return (
    <svg
      className={`arrow ${className}`.trim()}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const scrollTop = window.scrollY || 0;
        const scrollable = root.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, scrollTop / scrollable) : 0;
        root.style.setProperty('--page-progress', progress.toFixed(4));
        setScrolled(scrollTop > 18);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!elements.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>

      <div className="scroll-progress" aria-hidden="true" />

      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
        <div className="nav-inner">
          <Link to="/" className="brand">
            <BrandMark className="brand-mark" decorative />
            <span className="brand-type">
              <span className="brand-word">PLASMEX</span>
              <span className="brand-sub">Plasmid Solutions</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span className="nav-index">{link.index}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/contacto" className="nav-cta">
              Iniciar proyecto
              <Arrow />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
          aria-hidden={!menuOpen}
          inert={menuOpen ? undefined : true}
        >
          <nav aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>{link.index}</span>
                {link.label}
                <Arrow />
              </NavLink>
            ))}
          </nav>
          <div className="mobile-menu-foot">
            <span className="mono">CDMX · México</span>
            <Link to="/contacto" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
              Iniciar proyecto
              <Arrow />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <Link to="/" className="brand">
                <BrandMark className="brand-mark brand-mark--lg" decorative />
                <span className="brand-type">
                  <span className="brand-word">PLASMEX</span>
                  <span className="brand-sub">Plasmid Solutions</span>
                </span>
              </Link>
              <p>
                Síntesis, clonación y purificación de ADN de precisión. Del diseño in
                silico al lote listo para transfectar, sin aduanas.
              </p>
              <span className="footer-live">
                <span className="status-dot" />
                Laboratorio operativo · CDMX, México
              </span>
            </div>

            <div className="footer-col">
              <span className="footer-heading">Navegación</span>
              <Link to="/">Inicio</Link>
              <Link to="/servicios">Servicios</Link>
              <Link to="/contacto">Contacto</Link>
            </div>

            <div className="footer-col">
              <span className="footer-heading">Capacidades</span>
              <Link to="/servicios">Diseño molecular</Link>
              <Link to="/servicios">Clonación y ensamble</Link>
              <Link to="/servicios">Producción y purificación</Link>
              <Link to="/servicios">Consultoría</Link>
            </div>

            <div className="footer-col footer-col--cta">
              <span className="footer-heading">¿Un proyecto en mente?</span>
              <p>Cuéntanos qué necesitas y recibe una propuesta técnica en menos de 24 horas.</p>
              <Link to="/contacto" className="footer-cta">
                Solicitar cotización
                <Arrow />
              </Link>
            </div>
          </div>

          <div className="footer-word" aria-hidden="true">
            PLASMEX
          </div>

          <div className="footer-bottom">
            <span>© 2026 Plasmex Biotech S.A. de C.V.</span>
            <span className="mono">Investigación · Síntesis · Escalamiento</span>
            <span>Hecho en México</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}

export default App;
