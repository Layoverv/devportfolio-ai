import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Al cambiar de página sube al inicio.
 * Si la URL trae un #ancla (por ejemplo /chat#contacto), baja hasta esa sección.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Espera a que la página se pinte antes de buscar el elemento
      const timer = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}
