/**
 * Datos del Módulo 3: Stack tecnológico.
 *
 * JOSÉ LUIS: deja solo las tecnologías que realmente sabes usar
 * y ajusta las descripciones. Las imágenes están en public/icons/.
 */
export const techStack = [
  {
    category: 'Frontend',
    items: [
      {
        name: 'HTML5',
        image: '/icons/html.svg',
        level: 'Intermedio',
        description: 'Estructura semántica de páginas web, formularios y accesibilidad básica.',
      },
      {
        name: 'CSS3',
        image: '/icons/css.svg',
        level: 'Intermedio',
        description: 'Diseño de interfaces con Flexbox, Grid, variables y media queries para diseño responsive.',
      },
      {
        name: 'JavaScript',
        image: '/icons/javascript.svg',
        level: 'Intermedio',
        description: 'Lógica del lado del cliente, manipulación del DOM, Promesas y async/await.',
      },
      {
        name: 'React',
        image: '/icons/react.svg',
        level: 'Intermedio',
        description: 'Componentes reutilizables, hooks (useState, useEffect, useContext) y React Router.',
      },
    ],
  },
  {
    category: 'Backend',
    items: [
      {
        name: 'Node.js',
        image: '/icons/nodejs.svg',
        level: 'Básico',
        description: 'Servidores con Express, APIs REST y consumo de servicios externos.',
      },
      {
        name: 'PHP',
        image: '/icons/php.svg',
        level: 'Básico',
        description: 'Aplicaciones web del lado del servidor y conexión con bases de datos.',
      },
    ],
  },
  {
    category: 'Bases de datos',
    items: [
      {
        name: 'MySQL',
        image: '/icons/mysql.svg',
        level: 'Básico',
        description: 'Diseño de tablas, relaciones y consultas SQL (SELECT, JOIN, INSERT, UPDATE).',
      },
    ],
  },
];

// Mínimo dos herramientas de inteligencia artificial
export const aiTools = [
  {
    name: 'ChatGPT',
    image: '/icons/chatgpt.svg',
    description: 'Apoyo para resolver dudas de programación, generar ideas y explicar conceptos.',
  },
  {
    name: 'Claude',
    image: '/icons/claude.svg',
    description: 'Asistente para revisar código, redactar documentación y planear la estructura de proyectos.',
  },
  {
    name: 'Google Gemini',
    image: '/icons/gemini.svg',
    description: 'Modelo de IA integrado en el chat de este portafolio mediante su API.',
  },
];
