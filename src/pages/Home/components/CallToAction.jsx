import { Link } from 'react-router-dom';

/** Llamado a la acción con botones hacia las demás secciones. */
export default function CallToAction() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="cta glass">
          <h2>
            <span>conoce más de</span>
            mi trabajo
          </h2>
          <p>
            Revisa mis proyectos, conversa con mi asistente de inteligencia artificial o
            escríbeme directamente.
          </p>
          <div className="cta__actions">
            <Link to="/proyectos" className="btn btn--primary">
              Ver proyectos
            </Link>
            <Link to="/chat" className="btn btn--outline">
              Hablar con el asistente IA
            </Link>
            <Link to="/chat#contacto" className="btn btn--outline">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
