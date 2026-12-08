import { Link } from 'react-router-dom';
import SectionTitle from '../../components/Common/SectionTitle.jsx';
import Carousel from './components/Carousel.jsx';
import './ValueProposal.css';

const strengths = [
  { number: '01', title: 'Soluciones útiles', text: 'Primero entendemos el problema; después proponemos una interfaz clara que facilite las tareas del día a día.' },
  { number: '02', title: 'Diseño con propósito', text: 'Experiencias adaptables, accesibles y organizadas para que las personas encuentren lo que necesitan.' },
  { number: '03', title: 'Mejora continua', text: 'Prototipos que pueden probarse, ajustarse y ampliarse conforme evolucionan los requisitos.' },
];

// Carrusel: cómo trabajo
const slides = [
  { title: 'Aprendo rápido', text: 'Me adapto a entornos dinámicos y a herramientas nuevas sin miedo a empezar desde cero.' },
  { title: 'Comunicación efectiva', text: 'Explico los problemas técnicos en un lenguaje claro para quien no es del área.' },
  { title: 'Trabajo en equipo', text: 'Prefiero preguntar a tiempo y compartir lo que aprendo con el grupo.' },
  { title: 'Proactividad', text: 'Si veo algo que se puede mejorar, lo propongo y ayudo a hacerlo.' },
];

const steps = [
  { label: 'Descubrir', description: 'Escuchar la necesidad y definir el alcance.' },
  { label: 'Diseñar', description: 'Organizar contenido, pantallas e interacción.' },
  { label: 'Construir', description: 'Crear componentes funcionales y reutilizables.' },
  { label: 'Validar', description: 'Comprobar resultados y corregir oportunidades de mejora.' },
];

export default function ValueProposal() {
  return <section className="section value-page">
    <div className="container">
      <SectionTitle eyebrow="cómo aporto valor" title="Propuesta de valor" subtitle="Tecnología comprensible, experiencias cuidadas y soluciones enfocadas en necesidades concretas." />
      <div className="value-hero glass">
        <div className="value-hero__copy"><span className="value-eyebrow">DESARROLLO WEB · REACT · EXPERIENCIAS DIGITALES</span><h3>Diseñar para las personas. <em>Construir para mejorar.</em></h3><p>Mi enfoque une desarrollo web, organización de la información y aprendizaje constante para convertir retos cotidianos en herramientas digitales sencillas de utilizar.</p><div className="value-hero__links"><Link to="/proyectos" className="btn btn--primary">Explorar proyectos</Link><Link to="/chat#contacto" className="btn btn--outline">Hablemos de tu idea</Link></div></div>
        <div className="value-hero__graphic" aria-hidden="true"><span>IDEA</span><strong>→</strong><span>IMPACTO</span></div>
      </div>
      <Carousel slides={slides} label="Cómo trabajo" />
      <section className="value-content-section" aria-labelledby="value-pillars-title">
        <div className="value-section-heading"><span>01 / LO QUE APORTO</span><h3 id="value-pillars-title">Mis pilares de trabajo</h3></div>
        <div className="value-cards">{strengths.map((item) => <article className="value-card glass" key={item.number}><span>{item.number}</span><h4>{item.title}</h4><p>{item.text}</p></article>)}</div>
      </section>
      <section className="value-content-section" aria-labelledby="value-process-title">
        <div className="value-section-heading"><span>02 / MI METODOLOGÍA</span><h3 id="value-process-title">De la necesidad a la solución</h3></div>
        <div className="value-steps">{steps.map((step, index) => <article className="value-step" key={step.label}><div className="value-step__number">{String(index + 1).padStart(2, '0')}</div><h4>{step.label}</h4><p>{step.description}</p></article>)}</div>
      </section>
      <div className="value-cta glass"><div><span className="value-eyebrow">SIGUIENTE PASO</span><h3>¿Tienes un proyecto en mente?</h3><p>Conversemos sobre cómo transformar una idea en una experiencia digital funcional.</p></div><Link to="/chat#contacto" className="btn btn--primary">Contactar ↗</Link></div>
    </div>
  </section>;
}
