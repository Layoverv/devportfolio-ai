/** Catálogo demostrativo: reemplazar por proyectos y resultados verificables del autor. */
const examples = [
  ['Panel de inventario TI', 'Soporte TI', 'React · JavaScript', 'Control centralizado de activos y disponibilidad.', 'Información distribuida entre archivos.', 'Panel con búsqueda y estados por dispositivo.'],
  ['Mesa de ayuda digital', 'Soporte TI', 'React · CSS', 'Registro y seguimiento de solicitudes internas.', 'Peticiones de soporte sin trazabilidad.', 'Bandeja de casos con prioridades y estados.'],
  ['Portafolio interactivo', 'Desarrollo web', 'React · Vite', 'Presentación de habilidades y soluciones.', 'Mostrar proyectos de forma ordenada.', 'Catálogo filtrable con fichas de detalle.'],
  ['Gestor de clientes', 'Desarrollo web', 'JavaScript · CSS', 'Organización de contactos y consultas.', 'Datos de clientes difíciles de consultar.', 'Formulario y lista consultable por nombre.'],
  ['Monitor de equipos', 'Soporte TI', 'React · JavaScript', 'Vista general del estado de estaciones de trabajo.', 'Seguimiento manual de incidencias.', 'Tablero de estado por categoría.'],
  ['Agenda de citas', 'Desarrollo web', 'React · CSS', 'Programación visual de turnos.', 'Cruces frecuentes al organizar citas.', 'Agenda con validación de horarios.'],
  ['Catálogo tecnológico', 'Desarrollo web', 'React · Vite', 'Exploración de productos tecnológicos.', 'Búsqueda lenta entre múltiples opciones.', 'Tarjetas con categorías y filtros.'],
  ['Guía de seguridad digital', 'Ciberseguridad', 'HTML · CSS', 'Recomendaciones básicas de protección digital.', 'Poca claridad en hábitos digitales seguros.', 'Guía temática para usuarios.'],
  ['Registro de mantenimientos', 'Soporte TI', 'JavaScript · CSS', 'Historial ordenado de labores preventivas.', 'Falta de seguimiento del mantenimiento.', 'Fichas con fechas y observaciones.'],
  ['Tablero de tareas', 'Productividad', 'React · JavaScript', 'Seguimiento de actividades por avance.', 'Dificultad para visualizar pendientes.', 'Columnas de tareas por estado.'],
  ['Sistema de turnos', 'Productividad', 'React · CSS', 'Organización de atención por orden.', 'Tiempos de atención sin coordinación.', 'Lista ordenada de turnos.'],
  ['Centro de recursos', 'Educación', 'React · Vite', 'Acceso a recursos de aprendizaje.', 'Material disperso entre plataformas.', 'Biblioteca por temas y formatos.'],
  ['Control de préstamos', 'Soporte TI', 'JavaScript · CSS', 'Registro de equipos prestados.', 'Pérdida de visibilidad de los responsables.', 'Registro de entregas y devoluciones.'],
  ['Gestor de proveedores', 'Productividad', 'React · JavaScript', 'Consulta organizada de proveedores.', 'Información de contacto duplicada.', 'Directorio con categorías.'],
  ['Calculadora de redes', 'Educación', 'JavaScript · CSS', 'Apoyo visual para ejercicios de redes.', 'Errores al organizar cálculos de subredes.', 'Interfaz de campos y resultados.'],
  ['Lista de verificación TI', 'Soporte TI', 'React · CSS', 'Control de tareas rutinarias de soporte.', 'Pasos omitidos en revisiones frecuentes.', 'Checklist digital reutilizable.'],
  ['Panel de incidencias', 'Soporte TI', 'React · Vite', 'Vista resumida de fallas reportadas.', 'Poca visibilidad de incidencias recurrentes.', 'Indicadores y agrupación por tipo.'],
  ['Biblioteca de componentes', 'Desarrollo web', 'React · CSS', 'Componentes visuales reutilizables.', 'Duplicación de estilos y controles.', 'Colección de botones y tarjetas.'],
  ['Planificador semanal', 'Productividad', 'JavaScript · CSS', 'Distribución simple de compromisos.', 'Dificultad para priorizar actividades.', 'Calendario semanal de pendientes.'],
  ['Centro de preguntas frecuentes', 'Educación', 'React · Vite', 'Respuestas a dudas técnicas habituales.', 'Consultas repetitivas de usuarios.', 'Preguntas agrupadas por temática.'],
  ['Evaluador de contraseñas', 'Ciberseguridad', 'JavaScript · CSS', 'Orientación sobre fortaleza de contraseñas.', 'Uso de claves fáciles de adivinar.', 'Indicaciones visuales sin almacenar claves.'],
  ['Tablero de métricas', 'Productividad', 'React · JavaScript', 'Resumen visual de indicadores básicos.', 'Reportes manuales difíciles de comparar.', 'Tarjetas con métricas organizadas.'],
  ['Guía de respaldo de datos', 'Ciberseguridad', 'HTML · CSS', 'Recursos para buenas prácticas de respaldo.', 'Riesgo de pérdida de información.', 'Pasos educativos para proteger archivos.'],
];

export const projects = examples.map(([title, category, technologies, summary, challenge, solution], index) => ({
  id: `PR-${String(index + 1).padStart(3, '0')}`,
  title,
  category,
  year: 2026 - (index % 3),
  technologies,
  summary,
  challenge,
  solution,
  result: 'Prototipo de demostración; sin métricas reales reportadas.',
}));

export const projectCategories = [...new Set(projects.map((item) => item.category))].sort();
