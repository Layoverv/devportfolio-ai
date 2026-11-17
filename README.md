# DevPortfolio AI

Portafolio profesional desarrollado en **React** que incluye un **asistente virtual conectado a un modelo de inteligencia artificial (Google Gemini)**, un listado de proyectos, la presentación del stack tecnológico y un formulario de contacto validado.

Proyecto del **Grupo 8**.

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
| Inteligencia artificial | API de Google Gemini (`gemini-2.5-flash`) |
| Control de versiones | Git y GitHub |

## 3. Requisitos

- [Node.js](https://nodejs.org/) **20 o superior** (incluye npm).
- [Git](https://git-scm.com/).
- Una clave gratuita de la API de Gemini: <https://aistudio.google.com/apikey>.

## 4. Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/USUARIO/devportfolio-ai.git
cd devportfolio-ai

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
#    Windows (PowerShell):  copy .env.example .env
#    Linux / macOS:         cp .env.example .env
# Luego abrir .env y pegar la clave en GEMINI_API_KEY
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
| `GEMINI_MODEL` | Modelo a utilizar. | `gemini-2.5-flash` |
| `PORT` | Puerto del backend. | `3001` |

## 7. Estructura de carpetas

```text
devportfolio-ai/
├── public/
│   ├── images/              # Foto de perfil y otras imágenes
│   └── icons/               # Íconos de tecnologías y redes sociales
├── server/
│   └── index.js             # Backend Express: /api/chat y /api/contact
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
│   ├── data/                # profile, techStack, experiences, navigation
│   ├── utils/               # validators (compartido con el backend)
│   ├── styles/              # global.css (variables de diseño)
│   ├── App.jsx              # Rutas de la aplicación
│   └── main.jsx             # Punto de entrada
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 8. Descripción de los módulos

### Estudiante 1 — José Luis Oviedo Camacho

**Módulo 1. Presentación y biografía (`/`)**
Hero con nombre, rol, imagen y botones *Ver proyectos* y *Contáctame*; biografía con cuatro tarjetas; redes sociales; llamado a la acción y footer. Toda la información se edita en `src/data/profile.js`.

**Módulo 2. Chat con IA y formulario de contacto (`/chat`)**
- Interfaz de conversación con burbujas, indicador de carga (“escribiendo…”), sugerencias, botón de reintento y botón de nueva conversación.
- El historial se guarda en `localStorage` y se conserva al cambiar de sección o recargar la página.
- Formulario de contacto (`/chat#contacto`) con validación en tiempo real y en el servidor, mensaje de confirmación y gestión de errores.

| Campo | Validación |
| --- | --- |
| Nombre | Solo letras, máximo 20 caracteres. |
| Apellidos | Solo letras, máximo 20 caracteres. |
| Correo | Formato de email válido. |
| Teléfono | Solo números (7 a 15 dígitos). |
| Descripción | Obligatoria (máximo 500 caracteres). |

**Módulo 3. Stack tecnológico y estudios (`/stack`)**
Tarjetas con imagen, nivel y descripción agrupadas en Frontend, Backend y Bases de datos; sección de herramientas de IA (ChatGPT, Claude, Gemini) y timeline con tres experiencias. Datos en `src/data/techStack.js` y `src/data/experiences.js`.

### Estudiante 2 — Deyby Alejandro Rodríguez Castillo

**Proyectos (`/proyectos`):** listado, tarjetas, filtros por dos atributos, paginación de diez elementos y sidebar de detalles.
**Propuesta de valor (`/propuesta`).**

## 9. Conexión con la inteligencia artificial

```text
[React: ChatWindow] --useChat()--> [ChatContext] --fetch /api/chat--> [Express] --HTTPS--> [Google Gemini]
                                                                    (usa GEMINI_API_KEY del .env)
```

1. El usuario escribe un mensaje; `ChatContext` lo agrega al historial con `useState`.
2. `aiService.sendChatMessage()` hace un `fetch` (Promesa) a `/api/chat` usando `async/await`.
3. Vite redirige `/api` al backend (`vite.config.js` → `proxy`).
4. El backend arma un **prompt de sistema** con los datos de `profile.js`, `techStack.js` y `experiences.js`, y envía la conversación a Gemini.
5. La respuesta vuelve a React y se agrega al historial; `useEffect` la guarda en `localStorage`.

**Seguridad:** la clave solo existe en el `.env` del servidor. React nunca la conoce y Vite no la expone porque no empieza por `VITE_`.

**Optimización de tokens:**
- Solo se envían los últimos **10 mensajes** del historial.
- Cada mensaje se recorta a **500 caracteres**.
- La respuesta se limita a **400 tokens** y el prompt pide respuestas de máximo 120 palabras.
- El mensaje de bienvenida no se envía a la API.
- En `gemini-2.5-flash` se desactiva el razonamiento interno (`thinkingBudget: 0`).

**Gestión de errores:** sin conexión con el backend, clave faltante o inválida, límite de solicitudes (429), tiempo de espera (30 s) y respuesta vacía. Todos muestran un mensaje claro en el chat con opción de reintentar.

## 10. Hooks de React utilizados

| Hook | Dónde | Para qué |
| --- | --- | --- |
| `useState` | ChatContext, ChatInput, Navbar, useContactForm | Mensajes, carga, errores, texto del input, menú móvil, campos del formulario. |
| `useEffect` | ChatContext, ChatWindow, Navbar, ScrollToTop | Guardar historial, bajar al último mensaje, cerrar menú al navegar, ir a `#contacto`. |
| `useContext` | `useChat()` | Compartir el estado del chat en toda la aplicación. |
| `useRef` | ChatWindow | Referencia al final de la lista de mensajes. |
| Hook propio | `useContactForm` | Encapsula estado y validación del formulario. |

## 11. Trabajo colaborativo en GitHub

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

## 12. Integrantes y responsabilidades

| Integrante | Rol | Responsabilidades |
| --- | --- | --- |
| José Luis Oviedo Camacho | Estudiante 1 | Repositorio y estructura, presentación y biografía, chat con IA, formulario de contacto, stack tecnológico, integración. |
| Deyby Alejandro Rodríguez Castillo | Estudiante 2 | Vista y listado de proyectos, filtros, paginación, sidebar de detalles, propuesta de valor. |
