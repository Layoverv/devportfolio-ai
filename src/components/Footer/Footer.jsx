import { Link } from 'react-router-dom';
import { profile } from '../../data/profile.js';
import { NAV_LINKS } from '../../data/navigation.js';
import SocialLinks from '../Common/SocialLinks.jsx';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__panel glass">
        <div className="footer__grid">
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="footer__text">{profile.role}</p>
            <p className="footer__text">{profile.location}</p>
          </div>

          <div>
            <p className="footer__title">Secciones</p>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__title">Contacto</p>
            <a className="footer__text" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <SocialLinks size="small" />
          </div>
        </div>

        <p className="footer__copy">
          <span>© {year} DevPortfolio AI</span>
          <span>Grupo 8</span>
          <span>Hecho con React</span>
        </p>
      </div>
    </footer>
  );
}
