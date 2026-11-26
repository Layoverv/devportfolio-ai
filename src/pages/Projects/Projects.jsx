import { useEffect, useMemo, useRef, useState } from 'react';
import SectionTitle from '../../components/Common/SectionTitle.jsx';
import { projects, projectCategories } from '../../data/projects.js';
import './Projects.css';

const PAGE_SIZE = 10;

export default function Projects() {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ category: '', search: '' });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const drawerRef = useRef(null);
  const triggerRef = useRef(null);

  const filtered = useMemo(() => projects.filter((item) => {
    const matchesCategory = !filters.category || item.category === filters.category;
    const term = filters.search.trim().toLocaleLowerCase('es');
    const matchesSearch = !term || [item.title, item.summary, item.technologies]
      .some((value) => value.toLocaleLowerCase('es').includes(term));
    return matchesCategory && matchesSearch;
  }), [filters]);

  const pages = Math.ceil(filtered.length / PAGE_SIZE);
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelected(null);
        return;
      }
      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = [...drawerRef.current.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === drawerRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === drawerRef.current)) {
        event.preventDefault();
        first.focus();
      }
    };
    drawerRef.current?.focus();
    document.addEventListener('keydown', onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previous;
      triggerRef.current?.focus();
    };
  }, [selected]);

  const applyFilters = (event) => {
    event.preventDefault();
    setFilters({ category, search });
    setPage(1);
  };

  const clearFilters = () => {
    setCategory('');
    setSearch('');
    setFilters({ category: '', search: '' });
    setPage(1);
  };

  return (
    <section className="section projects-page">
      <div className="container">
        <SectionTitle eyebrow="trabajos seleccionados" title="Proyectos" subtitle="Soluciones digitales pensadas para problemas reales. Explora las ideas, filtra y consulta cada detalle." />
        <div className="projects-page__notice" role="note">Proyectos de ejemplo para demostrar el funcionamiento de la interfaz. No representan trabajos entregados ni resultados comprobados.</div>
        <form className="projects-filters glass" onSubmit={applyFilters}>
          <div className="projects-filters__field">
            <label htmlFor="project-category">Categoría</label>
            <select id="project-category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">Todas las categorías</option>
              {projectCategories.map((value) => <option value={value} key={value}>{value}</option>)}
            </select>
          </div>
          <div className="projects-filters__field projects-filters__search">
            <label htmlFor="project-search">Buscar por nombre, tecnología o descripción</label>
            <input id="project-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Ej. React, inventario..." />
          </div>
          <button className="btn btn--primary" type="submit">Filtrar</button>
          <button className="btn btn--outline" type="button" onClick={clearFilters}>Limpiar filtros</button>
        </form>
        <div className="projects-heading" aria-live="polite">
          <h3>Explora las soluciones <span>({filtered.length})</span></h3>
          <p>{filtered.length ? `Mostrando ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, filtered.length)} de ${filtered.length}` : '0 proyectos encontrados'}</p>
        </div>
        {current.length ? <div className="projects-grid">
          {current.map((project, index) => <article className="project-card glass" key={project.id}>
            <div className="project-card__top"><span className="project-card__index">{String((page - 1) * PAGE_SIZE + index + 1).padStart(2, '0')}</span><span className="project-card__category">{project.category}</span></div>
            <div className="project-card__symbol" aria-hidden="true">{project.title.slice(0, 1)}</div>
            <h3>{project.title}</h3>
            <p className="project-card__summary">{project.summary}</p>
            <div className="project-card__meta"><span>{project.year}</span><span>{project.technologies}</span></div>
            <button className="project-card__details" type="button" onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(project); }} aria-label={`Ver detalles de ${project.title}`} aria-haspopup="dialog">Ver detalles <span aria-hidden="true">↗</span></button>
          </article>)}
        </div> : <div className="projects-empty glass" role="status"><span className="projects-empty__mark" aria-hidden="true">⌕</span><h3>No encontramos proyectos</h3><p>No hay proyectos que coincidan con los filtros actuales. Prueba otra categoría o término de búsqueda.</p><button className="btn btn--outline" type="button" onClick={clearFilters}>Limpiar filtros y ver todos</button></div>}
        <nav aria-label="Paginación de proyectos" className="projects-pagination">
          <span className="projects-pagination__status" aria-live="polite">Página {pages ? page : 0} de {pages} · {filtered.length} proyectos</span>
          {pages > 1 && <div className="projects-pagination__controls">
          <button type="button" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>Anterior</button>
          {Array.from({ length: pages }, (_, i) => <button key={i} type="button" aria-label={`Página ${i + 1}`} aria-current={page === i + 1 ? 'page' : undefined} className={page === i + 1 ? 'is-active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>)}
          <button type="button" disabled={page === pages} onClick={() => setPage((value) => Math.min(pages, value + 1))}>Siguiente</button>
          </div>}
        </nav>
      </div>
      {selected && <div className="project-modal" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <aside ref={drawerRef} className="project-drawer" role="dialog" aria-modal="true" aria-labelledby="project-detail-title" tabIndex={-1}>
          <div className="project-drawer__top"><span>Ficha del proyecto / {selected.id}</span><button type="button" onClick={() => setSelected(null)} aria-label="Cerrar detalles">×</button></div>
          <span className="project-drawer__eyebrow">{selected.category} · {selected.year}</span>
          <h2 id="project-detail-title">{selected.title}</h2>
          <p className="project-drawer__lead">{selected.summary}</p>
          <div className="project-drawer__fields">
            {[['Identificador', selected.id], ['Categoría', selected.category], ['Año', selected.year], ['Tecnologías', selected.technologies], ['Descripción', selected.summary], ['Problema', selected.challenge], ['Solución propuesta', selected.solution], ['Resultado', selected.result]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </div>
          <button className="btn btn--outline project-drawer__close" type="button" onClick={() => setSelected(null)}>Volver a proyectos</button>
        </aside>
      </div>}
    </section>
  );
}
