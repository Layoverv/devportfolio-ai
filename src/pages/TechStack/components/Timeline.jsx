/** Línea de tiempo de experiencias. Recibe un arreglo por props. */
export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item, index) => (
        <li key={`${item.period}-${index}`} className="timeline__item">
          <span className="timeline__dot" aria-hidden="true" />
          <div className="timeline__card glass">
            <div className="timeline__meta">
              <span className="timeline__period">{item.period}</span>
              <span className="timeline__type">{item.type}</span>
            </div>
            <h3 className="timeline__role">{item.role}</h3>
            <p className="timeline__place">{item.place}</p>
            <p className="timeline__description">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
