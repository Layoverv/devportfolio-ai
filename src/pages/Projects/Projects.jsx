import SectionTitle from '../../components/Common/SectionTitle.jsx';

/**
 * MÓDULO DEL ESTUDIANTE 2 (Deyby Alejandro Rodríguez Castillo)
 * Rama de trabajo: feature/estudiante-2
 *
 * Pendiente de desarrollar:
 *  - Listado de proyectos con tarjetas
 *  - Filtros por dos atributos
 *  - Paginación de diez elementos
 *  - Sidebar de detalles
 *
 * Sugerencia: guarda los datos en src/data/projects.js y crea los componentes
 * en src/pages/Projects/components/. Usa las variables de src/styles/global.css.
 */
export default function Projects() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="portafolio"
          title="Proyectos"
          subtitle="Esta sección la desarrolla el Estudiante 2."
        />
        <p className="placeholder">Módulo en construcción</p>
      </div>
    </section>
  );
}
