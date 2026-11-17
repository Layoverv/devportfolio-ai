import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile.js';
import { NAV_LINKS } from '../../data/navigation.js';
import './Navbar.css';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Cierra el menú móvil cada vez que cambia la ruta
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="navbar">
      <nav className="navbar__inner container" aria-label="Navegación principal">
        <Link to="/" className="navbar__brand" aria-label="Ir al inicio">
          <span className="navbar__logo">{profile.logo}</span>
          <span className="navbar__name">{profile.shortName}</span>
        </Link>

        <button
          type="button"
          className={`navbar__toggle ${isOpen ? 'is-open' : ''}`}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          aria-controls="menu-principal"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id="menu-principal" className={`navbar__links ${isOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
