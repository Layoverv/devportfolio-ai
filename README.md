
https://ersinkoc.github.io/phonebox/pair/#v=1&pc=DESKTOP-E9K07CF&fp=3ec3152736429844336680553d3768d4dc9811061e6274f60a3d948475c6893d&port=8766&h=192.168.110.165&c=sQd7KQzbeIV2Rliln-PwbA


# DevPortfolio AI

Portafolio profesional desarrollado en **React** que incluye un **asistente virtual conectado a un modelo de inteligencia artificial (Google Gemini)**, un listado de proyectos, la presentación del stack tecnológico y un formulario de contacto validado.

Proyecto final de *Desarrollo de Apps asistido con IA* — Institución Universitaria Antonio José Camacho (UNIAJC) — **Grupo 8**: José Luis Oviedo Camacho y Deyby Alejandro Rodríguez Castillo.

Presentación: [docs/presentacion-proyecto-final.pdf](docs/presentacion-proyecto-final.pdf)

![Vista de inicio](docs/capturas/inicio.png)

**Contenido:** [Vistas y requerimientos](#8-vistas-del-proyecto-y-sus-requerimientos) · [Partes del sistema](#9-características-de-las-partes-del-sistema) · [Puesta en funcionamiento](#4-instalación-y-puesta-en-funcionamiento) · [Despliegue en Vercel](#13-despliegue-en-vercel) · [Cambios recientes](#14-cambios-de-la-última-semana)

---

## 1. Objetivos

**General:** construir una aplicación web de portafolio profesional en React, organizada en componentes, adaptable a dispositivos móviles e integrada con una API de inteligencia artificial.

**Específicos:**

- Presentar el perfil, la biografía y las redes sociales del desarrollador.
- Mostrar el stack tecnológico, las herramientas de IA y la trayectoria en un timeline.
- Implementar un chat funcional con IA usando Promesas y operaciones asíncronas.
- Validar y enviar un formulario de contacto.
- Mostrar los proyectos con filtros, paginación y detalle (Estudiante 2).
- Trabajar de forma colaborativa con Git, ramas y Pull Requests.

## 2. Tecnologías utilizadas

| Capa | Tecnología |
| --- | --- |
| Frontend | React 19, React Router, JavaScript, HTML5, CSS3 |
| Herramienta de build | Vite |
| Backend | Node.js + Express |
| Inteligencia artificial | API de Google Gemini (`gemini-3.5-flash-lite`) |
| Control de versiones | Git y GitHub |
| Despliegue | Vercel (sitio estático + función serverless) |

## 3. Requisitos

- [Node.js](https://nodejs.org/) **20 o superior** (incluye npm).
- [Git](https://git-scm.com/).
- Una clave gratuita de la API de Gemini: <https://aistudio.google.com/apikey>.

## 4. Instalación y puesta en funcionamiento

```bash
# 1. Clonar el repositorio
git clone https://github.com/Layoverv/devportfolio-ai.git
cd devportfolio-ai

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
#    Windows (PowerShell):  copy .env.example .env
#    Linux / macOS:         cp .env.example .env
# Luego abrir .env y pegar la clave en GEMINI_API_KEY

# 4. Iniciar frontend y backend
npm run dev
# Abrir http://localhost:5173
```

## 5. Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia **frontend (http://localhost:5173)** y **backend (http://localhost:3001)** al mismo tiempo. |
| `npm run dev:web` | Solo el frontend (Vite). |
| `npm run dev:api` | Solo el backend (Express). |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm start` | Inicia el backend y sirve el build de React en http://localhost:3001. |

> Para usar la aplicación abre **http://localhost:5173** después de `npm run dev`.

## 6. Variables de entorno

Archivo `.env` (no se sube a GitHub; se usa `.env.example` como plantilla):

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `GEMINI_API_KEY` | Clave de la API de Google Gemini. **Obligatoria para el chat.** | `AIza...` |
| `GEMINI_MODEL` | Modelo a utilizar. | `gemini-3.5-flash-lite` |
| `PORT` | Puerto del backend (solo local). | `3001` |
| `CONTACT_FORM_ENDPOINT` | URL que recibe el formulario de contacto. Opcional en local (sin ella se guarda en `server/data/contacts.json`); **necesaria en Vercel**. | `https://formspree.io/f/...` |

## 7. Estructura de carpetas

```text
devportfolio-ai/
├── public/
│   ├── images/              # Foto de perfil y otras imágenes
│   └── icons/               # Íconos de tecnologías y redes sociales
├── api/
│   └── index.js             # Entrada serverless para Vercel
├── docs/                    # Presentación en PDF y capturas
├── server/
│   ├── app.js               # Backend Express: /api/chat, /api/contact, /api/health
│   └── index.js             # Servidor local
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar/          # Barra de navegación (responsive)
│   │   ├── Footer/          # Pie de página
│   │   └── Common/          # SectionTitle, SocialLinks, ScrollToTop
│   ├── pages/
│   │   ├── Home/            # Módulo 1 – Presentación y biografía   (Estudiante 1)
│   │   ├── TechStack/       # Módulo 3 – Stack tecnológico y estudios (Estudiante 1)
│   │   ├── Chat/            # Módulo 2 – Chat con IA y contacto     (Estudiante 1)
│   │   ├── Projects/        # Proyectos                             (Estudiante 2)
│   │   └── ValueProposal/   # Propuesta de valor                    (Estudiante 2)
│   ├── context/             # ChatContext (estado global del chat)
│   ├── hooks/               # useContactForm
│   ├── services/            # aiService, contactService (llamadas al backend)
│   ├── data/                # profile, techStack, experiences, projects, navigation
│   ├── utils/               # validators (compartido con el backend)
│   ├── styles/              # global.css (variables de diseño)
│   ├── App.jsx              # Rutas de la aplicación
│   └── main.jsx             # Punto de entrada
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json              # Configuración del despliegue
├── vite.config.js
└── README.md
```

## 8. Vistas del proyecto y sus requerimientos

Todas las vistas comparten el navbar (con menú móvil) y el footer con el resumen del perfil, las secciones y las redes.

### 8.1 Presentación y biografía — `/` (Estudiante 1)

Página de entrada: banner con el nombre, rol e imagen, biografía, redes sociales y llamados a la acción. Los datos se editan en `src/data/profile.js`.

| Requerimiento | Implementación |
| --- | --- |
| Banner con imagen y descripción del perfil | `Hero.jsx` |
| Navbar hacia las demás secciones | `Navbar.jsx` + `data/navigation.js` |
| Biografía con mínimo 3 elementos | 4 tarjetas en `AboutMe.jsx` |
| Mínimo 2 redes sociales | GitHub y página de enlaces en `SocialMedia.jsx` |
| 2 botones de call to action | *Ver proyectos* y *Contáctame* |
| Footer con información de resumen | `Footer.jsx` |

### 8.2 Proyectos — `/proyectos` (Estudiante 2)

Catálogo con filtros, paginación y panel de detalle. Contiene 23 **proyectos de ejemplo** (la página lo indica) definidos en `src/data/projects.js`.

| Requerimiento | Implementación |
| --- | --- |
| 10 elementos por página | `PAGE_SIZE = 10`, botones *Anterior*, número y *Siguiente* |
| Tarjeta con 5 atributos | Título, descripción, categoría, año y tecnologías |
| Botón *Ver detalles* en un sidebar con 8 atributos | Identificador, categoría, año, tecnologías, descripción, problema, solución y resultado |
| Filtro por 2 atributos, uno con selector | Selector de categoría y búsqueda por texto |
| Botones *Filtrar* y *Limpiar filtros* | Formulario superior |

![Detalle de un proyecto](docs/capturas/proyecto-detalle.png)

### 8.3 Stack tecnológico y estudios — `/stack` (Estudiante 1)

Tecnologías agrupadas, herramientas de IA y línea de tiempo. Datos en `src/data/techStack.js` y `src/data/experiences.js`.

| Requerimiento | Implementación |
| --- | --- |
| Mínimo 3 tarjetas de stack con imagen | 7 tarjetas: frontend, backend y bases de datos |
| Mínimo 2 herramientas de IA | ChatGPT, Claude y Google Gemini |
| Timeline con mínimo 3 experiencias | 4 registros, cada uno con su tipo (académico, actividad práctica o trabajo informal) |

### 8.4 Chat con IA y contacto — `/chat` (Estudiante 1)

Conversación con el asistente y formulario de contacto (`/chat#contacto`).

| Requerimiento | Implementación |
| --- | --- |
| Conexión por API con un modelo de IA | `/api/chat` → Google Gemini |
| Enviar y recibir mensajes | `ChatWindow.jsx`, con indicador de carga, sugerencias y reintento |
| Almacenar el historial | `localStorage` mediante `ChatContext` |
| Nombre y apellidos | Solo letras, máximo 20 caracteres |
| Correo | Formato de email válido |
| Teléfono | Solo números (7 a 15 dígitos) |
| Descripción | Obligatoria, máximo 500 caracteres |
| Todos los campos obligatorios y mensaje de confirmación | Validación en React y de nuevo en el servidor |

### 8.5 Propuesta de valor — `/propuesta` (Estudiante 2; carrusel: Estudiante 1)

| Requerimiento | Implementación |
| --- | --- |
| Sección principal con carrusel de información | `Carousel.jsx`: avance automático, flechas, puntos y pausa |
| Sección secundaria | Pilares de trabajo y metodología en cuatro pasos |
| Footer | Compartido con las demás vistas |

![Carrusel](docs/capturas/carrusel.png)

Cualquier otra ruta muestra una página 404 con enlace al inicio.

## 9. Características de las partes del sistema

| Parte | Características |
| --- | --- |
| **Frontend** (`src/`) | Aplicación React de una sola página, con componentes reutilizables, rutas con React Router y diseño adaptable a móvil. |
| **Estado global** (`src/context/`) | `ChatContext` conserva la conversación al cambiar de vista y al recargar. |
| **Servicios** (`src/services/`) | Concentran las llamadas `fetch` al backend y convierten los errores en mensajes claros. |
| **Datos** (`src/data/`) | Arreglos y objetos de JavaScript que alimentan las vistas y el contexto del asistente. |
| **Validaciones** (`src/utils/validators.js`) | Las mismas reglas se usan en el navegador y en el servidor. |
| **Backend** (`server/app.js`) | API en Express que protege la clave de Gemini. Rutas: `POST /api/chat`, `POST /api/contact` y `GET /api/health`. |
| **Serverless** (`api/index.js`) | Ejecuta el mismo backend en Vercel, sin duplicar código. |

## 10. Conexión con la inteligencia artificial

```text
[React: ChatWindow] --useChat()--> [ChatContext] --fetch /api/chat--> [Express] --HTTPS--> [Google Gemini]
                                                                    (usa GEMINI_API_KEY del .env)
```

1. El usuario escribe un mensaje; `ChatContext` lo agrega al historial con `useState`.
2. `aiService.sendChatMessage()` hace un `fetch` (Promesa) a `/api/chat` usando `async/await`.
3. En local, Vite redirige `/api` al backend (`vite.config.js` → `proxy`); en Vercel lo hace `vercel.json`.
4. El backend arma un **prompt de sistema** con los datos de `profile.js`, `techStack.js` y `experiences.js`, y envía la conversación a Gemini.
5. La respuesta vuelve a React y se agrega al historial; `useEffect` la guarda en `localStorage`.

**Seguridad:** la clave solo existe en el servidor (archivo `.env` en local, variables de entorno en Vercel). React nunca la conoce y Vite no la expone porque no empieza por `VITE_`.

**Optimización de tokens:**
- Solo se envían los últimos **10 mensajes** del historial.
- Cada mensaje se recorta a **500 caracteres**.
- La respuesta se limita a **600 tokens** y el prompt pide respuestas de máximo 120 palabras.
- El mensaje de bienvenida no se envía a la API.
- Se usa `gemini-3.5-flash-lite`, un modelo económico cuyo razonamiento interno es mínimo por defecto.

**Gestión de errores:** sin conexión con el backend, clave faltante o inválida, límite de solicitudes (429), tiempo de espera (25 s) y respuesta vacía. Todos muestran un mensaje claro en el chat con opción de reintentar.

## 11. Hooks de React utilizados

| Hook | Dónde | Para qué |
| --- | --- | --- |
| `useState` | ChatContext, ChatInput, Navbar, useContactForm, Projects, Carousel | Mensajes, carga, errores, menú móvil, formulario, filtros, página y diapositiva actual. |
| `useEffect` | ChatContext, ChatWindow, Navbar, ScrollToTop, Projects, Carousel | Guardar historial, bajar al último mensaje, cerrar menú al navegar, ir a `#contacto`, teclado del sidebar, temporizador del carrusel. |
| `useContext` | `useChat()` | Compartir el estado del chat en toda la aplicación. |
| `useRef` | ChatWindow, Projects | Final de la lista de mensajes; foco del sidebar. |
| `useMemo` | Projects | Recalcular la lista solo cuando cambian los filtros. |
| Hook propio | `useContactForm` | Encapsula estado y validación del formulario. |

## 12. Trabajo colaborativo en GitHub

| Rama | Responsable | Función |
| --- | --- | --- |
| `main` | Ambos | Versión estable y final. |
| `develop` | Estudiante 1 | Rama de integración. |
| `feature/estudiante-1` | Estudiante 1 | Desarrollo de sus módulos. |
| `feature/estudiante-2` | Estudiante 2 | Desarrollo de sus módulos. |

**Flujo de trabajo de cada integrante:**

```bash
git checkout develop
git pull origin develop                 # 1. Actualizar
git checkout feature/estudiante-2       # 2. Cambiar a la rama propia
git merge develop                       #    traer lo último de develop
# 3-4. Hacer y guardar cambios
git add .
git commit -m "feat: crear listado de proyectos"   # 5. Commit descriptivo
git push origin feature/estudiante-2    # 6. Subir
# 7. En GitHub: Pull Request de feature/estudiante-2 → develop
# 8. Esperar revisión e integración
```

Convención de commits: `feat:` nueva funcionalidad, `fix:` corrección, `style:` diseño, `docs:` documentación, `refactor:` reorganización de código.

**Reglas:** nadie trabaja directamente en `main`; cada uno trabaja en su rama; los componentes compartidos (`components/`, `styles/global.css`, `App.jsx`, `data/navigation.js`) se acuerdan entre ambos; se prueba antes de abrir el Pull Request.

## 13. Despliegue en Vercel

1. En <https://vercel.com/new>, importar el repositorio `devportfolio-ai`. Vercel lee `vercel.json`, así que no hay que cambiar la configuración de build.
2. En **Environment Variables**, agregar:
   - `GEMINI_API_KEY`: clave de Google AI Studio.
   - `CONTACT_FORM_ENDPOINT`: URL de un formulario de [Formspree](https://formspree.io) u otro servicio que acepte JSON por POST.
   - `GEMINI_MODEL` (opcional).
3. Pulsar **Deploy**. La rama de producción es `main`.
4. Abrir `/api/health` en el sitio publicado: debe responder `"apiKeyConfigured": true`.

Si se cambia una variable después, hay que volver a desplegar. En Vercel no hay disco permanente: sin `CONTACT_FORM_ENDPOINT`, el formulario muestra un error en lugar de confirmar un mensaje que se perdería.

## 14. Cambios de la última semana

- Preparación para Vercel: `vercel.json`, función `api/index.js` y separación de `server/app.js` y `server/index.js`.
- Formulario de contacto: reenvío a un servicio externo con `CONTACT_FORM_ENDPOINT`.
- Carrusel de información en la propuesta de valor.
- Perfil, biografía, redes y timeline con información real.
- Corrección de los íconos de redes sociales, que no se mostraban.
- Cambio a `gemini-3.5-flash-lite`, porque Google retiró `gemini-2.5-flash` el 1 de diciembre de 2026.
- README ampliado y presentación final en PDF.

## 15. Integrantes y responsabilidades

| Integrante | Rol | Responsabilidades |
| --- | --- | --- |
| José Luis Oviedo Camacho | Estudiante 1 | Repositorio y estructura, presentación y biografía, chat con IA, formulario de contacto, stack tecnológico, carrusel, integración y despliegue. |
| Deyby Alejandro Rodríguez Castillo | Estudiante 2 | Vista y listado de proyectos, filtros, paginación, sidebar de detalles, propuesta de valor. |
