/**
 * Datos del perfil (Módulo 1: Presentación y biografía).
 *
 * Este archivo también lo usa el backend para darle contexto al chat de IA:
 * lo que se escriba aquí es lo que el asistente sabrá.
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
  quote: 'Cada línea de código es una oportunidad para aprender algo nuevo.',
  role: 'Desarrollador de software en formación',
  tagline: 'Construyo interfaces web modernas con React y JavaScript.',
  description:
    'Estudiante de 7.º semestre de Tecnología en Sistemas de Información en la UNIAJC, con formación en ' +
    'programación, redes, sistemas operativos, bases de datos y atención al cliente. Me oriento a resolver ' +
    'problemas técnicos y busco mi primera experiencia profesional.',
  image: '/images/perfil.svg',
  location: 'Cali, Colombia',

  // Biografía: mínimo tres elementos
  biography: [
    {
      title: 'Formación',
      text: 'Tecnología en Sistemas de Información en la Institución Universitaria Antonio José Camacho (UNIAJC), 7.º semestre. Bachiller Técnico de la I. E. Leonor Lourido de Velasco, Yumbo (2022).',
    },
    {
      title: 'Desarrollo web',
      text: 'Aprendo desarrollo web construyendo proyectos con HTML, CSS, JavaScript, React y Node.js, como este portafolio.',
    },
    {
      title: 'Inteligencia artificial',
      text: 'Uso herramientas como ChatGPT y Claude para investigar, depurar y documentar código.',
    },
    {
      title: 'Objetivo profesional',
      text: 'Conseguir mi primera experiencia, en prácticas o empleo, en soporte técnico, análisis de sistemas o desarrollo de software.',
    },
  ],

  // Redes sociales: mínimo dos. Los íconos están en public/icons/
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/Layoverv', icon: '/icons/github.svg' },
    { name: 'Mis enlaces', url: 'https://nwn.gg/th.lv', icon: '/icons/link.svg' },
  ],
};
