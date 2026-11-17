import Hero from './components/Hero.jsx';
import AboutMe from './components/AboutMe.jsx';
import SocialMedia from './components/SocialMedia.jsx';
import CallToAction from './components/CallToAction.jsx';
import './Home.css';

/**
 * MÓDULO 1 — Presentación y biografía (Estudiante 1).
 * La página se arma con componentes pequeños, uno por cada sección.
 * Toda la información viene de src/data/profile.js.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <AboutMe />
      <SocialMedia />
      <CallToAction />
    </>
  );
}
