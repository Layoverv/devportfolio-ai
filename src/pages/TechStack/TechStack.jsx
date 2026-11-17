import SectionTitle from '../../components/Common/SectionTitle.jsx';
import TechCard from './components/TechCard.jsx';
import Timeline from './components/Timeline.jsx';
import { techStack, aiTools } from '../../data/techStack.js';
import { experiences } from '../../data/experiences.js';
import './TechStack.css';

/**
 * MÓDULO 3 — Stack tecnológico y estudios (Estudiante 1).
 * Las tarjetas se generan con .map() a partir de src/data/techStack.js.
 */
export default function TechStack() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="stack tecnológico"
            title="Tecnologías que utilizo"
            subtitle="Lenguajes, frameworks y herramientas con los que construyo aplicaciones web."
          />

          {techStack.map((group) => (
            <div key={group.category} className="stack__group">
              <h3 className="stack__category">{group.category}</h3>
              <div className="stack__grid">
                {group.items.map((tech) => (
                  <TechCard key={tech.name} {...tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="inteligencia artificial"
            title="Herramientas de IA"
            subtitle="Asistentes que uso para aprender, programar y documentar más rápido."
          />
          <div className="stack__grid">
            {aiTools.map((tool) => (
              <TechCard key={tool.name} {...tool} level="IA" />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="trayectoria"
            title="Experiencia y estudios"
            subtitle="Recorrido profesional y académico."
          />
          <Timeline items={experiences} />
        </div>
      </section>
    </>
  );
}
