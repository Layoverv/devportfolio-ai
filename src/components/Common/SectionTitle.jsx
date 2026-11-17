import './Common.css';

/** Título de sección reutilizable. Úsalo también en los módulos del Estudiante 2. */
export default function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <div className={`section-title section-title--${align}`}>
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <h2 className="section-title__title">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}
