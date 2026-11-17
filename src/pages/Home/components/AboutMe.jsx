import { profile } from '../../../data/profile.js';
import SectionTitle from '../../../components/Common/SectionTitle.jsx';

/** Biografía: descripción personal y tarjetas de vidrio con mínimo tres elementos. */
export default function AboutMe() {
  return (
    <section className="section section--alt" id="sobre-mi">
      <div className="container">
        <SectionTitle eyebrow="sobre mí" title="Biografía" subtitle={profile.description} />

        <div className="about__grid">
          {profile.biography.map((item, index) => (
            <article key={item.title} className="about__card glass">
              <span className="about__number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
