/**
 * Datos del perfil (Módulo 1: Presentación y biografía).
 *
 * JOSÉ LUIS: reemplaza todo lo marcado con "COMPLETAR" por tu información real.
 * Este archivo también lo usa el backend para darle contexto al chat de IA,
 * así que lo que escribas aquí es lo que el asistente sabrá de ti.
 */
export const profile = {
  name: 'José Luis Oviedo Camacho',
  shortName: 'José Luis',
  logo: 'JL',
  // Texto grande del banner (estilo editorial)
  heroLine1: 'JOSE LUIS',
  heroLine2: 'OVIEDO C.',
  heroScript1: 'hola, soy', // palabra en letra cursiva sobre la primera línea
  heroScript2: 'developer', // palabra en letra cursiva sobre la segunda línea
  quote: 'Cada línea de código es una oportunidad para aprender algo nuevo.', // COMPLETAR: tu frase
  role: 'Desarrollador Frontend en formación', // COMPLETAR: tu rol o título
  tagline: 'Construyo interfaces web modernas con React y JavaScript.',
  description:
    'Estudiante de Tecnología en Sistemas de Información apasionado por el desarrollo web. ' + // COMPLETAR
    'Me gusta crear aplicaciones claras, funcionales y adaptables a cualquier dispositivo, ' +
    'y aprovecho herramientas de inteligencia artificial para aprender y trabajar mejor.',
  image: '/images/perfil.svg', // COMPLETAR: pon tu foto en public/images/ y cambia la ruta
  location: 'Cali, Colombia', // COMPLETAR
  email: 'correo@ejemplo.com', // COMPLETAR: tu correo de contacto

  // Biografía: mínimo tres elementos
  biography: [
    {
      title: 'Formación',
      text: 'Estudiante de Tecnología en Sistemas de Información. (COMPLETAR: institución y semestre)',
    },
    {
      title: 'Desarrollo web',
      text: 'Experiencia construyendo interfaces con HTML, CSS, JavaScript y React. (COMPLETAR)',
    },
    {
      title: 'Inteligencia artificial',
      text: 'Uso herramientas como ChatGPT y Claude para investigar, depurar y documentar código.',
    },
    {
      title: 'Objetivo profesional',
      text: 'Crecer como desarrollador y aportar soluciones de software útiles. (COMPLETAR)',
    },
  ],

  // Redes sociales: mínimo dos
  socialLinks: [
    {
      name: 'GitHub',
      url: 'https://github.com/', // COMPLETAR: https://github.com/tu-usuario
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/', // COMPLETAR: tu perfil de LinkedIn
    },
    {
      name: 'Correo',
      url: 'mailto:correo@ejemplo.com', // COMPLETAR
    },
  ],
};
