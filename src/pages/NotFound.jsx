import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontSize: '4rem' }}>404</h1>
        <p>La página que buscas no existe.</p>
        <Link to="/" className="btn btn--primary">Volver al inicio</Link>
      </div>
    </section>
  );
}
