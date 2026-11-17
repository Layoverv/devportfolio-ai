/** Tarjeta de una tecnología: imagen, nombre, nivel y descripción (recibe props). */
export default function TechCard({ name, image, level, description }) {
  return (
    <article className="tech-card glass">
      <img src={image} alt={`Logo de ${name}`} className="tech-card__image" width="64" height="64" />
      <div>
        <div className="tech-card__header">
          <h4 className="tech-card__name">{name}</h4>
          {level && <span className="tech-card__level">{level}</span>}
        </div>
        <p className="tech-card__description">{description}</p>
      </div>
    </article>
  );
}
