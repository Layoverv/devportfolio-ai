import { Link } from 'react-router-dom';
import { profile } from '../../../data/profile.js';

/** Banner principal estilo editorial: nombre gigante, palabras en cursiva y tarjeta de vidrio. */
export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container">
        <div className="hero__top">
          <span>Portafolio profesional</span>
          <span className="hero__top-accent">DevPortfolio AI</span>
          <span className="hero__top-right">{profile.location}</span>
        </div>

        <h1 className="hero__name" aria-label={profile.name}>
          <span className="hero__line hero__line--1">
            <span className="hero__script hero__script--1 script">{profile.heroScript1}</span>
            {profile.heroLine1}
          </span>
          <span className="hero__line hero__line--2">
            <span className="hero__script hero__script--2 script">{profile.heroScript2}</span>
            {profile.heroLine2}
          </span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__card glass">
            <img
              src={profile.image}
              alt={`Foto de ${profile.name}`}
              className="hero__image"
              width="96"
              height="96"
            />
            <div>
              <p className="hero__role">{profile.role}</p>
              <p className="hero__quote">{profile.quote}</p>
            </div>
          </div>

          <div className="hero__side">
            <p className="hero__tagline">{profile.tagline}</p>
            <div className="hero__actions">
              <Link to="/proyectos" className="btn btn--primary">
                Ver proyectos
              </Link>
              <Link to="/chat#contacto" className="btn btn--outline">
                Contáctame
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
