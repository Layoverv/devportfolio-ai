/**
 * Backend de DevPortfolio AI (Node.js + Express).
 *
 * Responsabilidades:
 *  1. Proteger la clave de la API de Gemini (vive solo en el archivo .env del servidor).
 *  2. Recibir los mensajes del chat, enviarlos a Gemini y devolver la respuesta.
 *  3. Recibir y validar el formulario de contacto.
 *
 * React nunca habla directamente con Gemini: siempre pasa por /api/chat.
 *
 * Este archivo solo crea y exporta la aplicación:
 *  - En local la enciende server/index.js.
 *  - En Vercel la ejecuta api/index.js como función serverless.
 */
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { profile } from '../src/data/profile.js';
import { techStack, aiTools } from '../src/data/techStack.js';
import { experiences } from '../src/data/experiences.js';
import { validateContact } from '../src/utils/validators.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
// URL (por ejemplo, de Formspree) que reenvía los mensajes de contacto al correo
const CONTACT_FORM_ENDPOINT = process.env.CONTACT_FORM_ENDPOINT;

// Límites para optimizar el consumo de tokens
const MAX_HISTORY = 10; // solo se envían los últimos 10 mensajes
const MAX_MESSAGE_LENGTH = 500; // caracteres por mensaje del usuario
const MAX_OUTPUT_TOKENS = 600; // longitud máxima de la respuesta (incluye el razonamiento del modelo)

const app = express();
app.use(cors());
app.use(express.json({ limit: '50kb' }));

/* ------------------------------------------------------------------ */
/* Prompt del sistema: le da contexto a la IA sobre el portafolio      */
/* ------------------------------------------------------------------ */
function buildSystemPrompt() {
  const stack = techStack
    .map((cat) => `${cat.category}: ${cat.items.map((t) => t.name).join(', ')}`)
    .join('. ');
  const tools = aiTools.map((t) => t.name).join(', ');
  const exp = experiences
    .map((e) => `${e.role} en ${e.place} (${e.period}, ${e.type})`)
    .join('; ');

  return [
    `Eres el asistente virtual del portafolio profesional de ${profile.name}, ${profile.role}.`,
    `Responde en español, de forma amable, clara y breve (máximo 120 palabras).`,
    `Escribe en texto plano: no uses Markdown, asteriscos ni encabezados. Para listas usa guiones.`,
    `Información del perfil: ${profile.description}`,
    `Stack tecnológico: ${stack}. Herramientas de IA: ${tools}.`,
    `Experiencia: ${exp}.`,
    `Formación: ${profile.biography[0].text}`,
    `Contacto: mediante el formulario de la sección "Escríbeme" de esta misma página.`,
    `Si te preguntan algo que no está en esta información, dilo con honestidad y sugiere usar el formulario de contacto.`,
    `No inventes datos personales, proyectos ni experiencias.`,
  ].join('\n');
}

/* ------------------------------------------------------------------ */
/* POST /api/chat                                                       */
/* Body: { messages: [{ role: 'user' | 'assistant', content: string }] } */
/* ------------------------------------------------------------------ */
app.post('/api/chat', async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(500).json({
      error: 'El servidor no tiene configurada la clave GEMINI_API_KEY en sus variables de entorno.',
    });
  }

  const { messages } = req.body ?? {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Debes enviar al menos un mensaje.' });
  }

  // Convierte el historial al formato de Gemini y recorta para ahorrar tokens
  const contents = messages
    .filter((m) => m && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content.trim().slice(0, MAX_MESSAGE_LENGTH) }],
    }));

  // Gemini exige que la conversación empiece con un mensaje del usuario
  while (contents.length && contents[0].role !== 'user') contents.shift();
  if (!contents.length) {
    return res.status(400).json({ error: 'El historial no contiene mensajes del usuario.' });
  }

  const generationConfig = {
    temperature: 0.7,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
  };

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
          contents,
          generationConfig,
        }),
        signal: AbortSignal.timeout(25000),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error('Error de Gemini:', data?.error?.message || data);
      if (response.status === 429) {
        return res.status(429).json({
          error: 'Se alcanzó el límite de solicitudes de la API. Intenta de nuevo en un momento.',
        });
      }
      const invalidKey = /api key/i.test(data?.error?.message ?? '');
      return res.status(502).json({
        error: invalidKey
          ? 'La clave de la API de Gemini no es válida. Revisa la variable GEMINI_API_KEY.'
          : 'El servicio de IA devolvió un error. Intenta de nuevo.',
      });
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? '')
      .join('')
      .trim();

    if (!reply) {
      return res.status(502).json({ error: 'La IA no generó una respuesta. Reformula tu pregunta.' });
    }

    return res.json({
      reply,
      usage: {
        promptTokens: data.usageMetadata?.promptTokenCount ?? null,
        responseTokens: data.usageMetadata?.candidatesTokenCount ?? null,
      },
    });
  } catch (error) {
    console.error('Error al conectar con Gemini:', error.message);
    const timeout = error.name === 'TimeoutError';
    return res.status(504).json({
      error: timeout
        ? 'La IA tardó demasiado en responder. Intenta de nuevo.'
        : 'No fue posible conectar con el servicio de IA.',
    });
  }
});

/* ------------------------------------------------------------------ */
/* POST /api/contact                                                   */
/* Valida de nuevo en el servidor y entrega el mensaje:                */
/*  - Con CONTACT_FORM_ENDPOINT: lo reenvía a ese servicio.            */
/*  - Sin ella, en local: lo guarda en server/data/contacts.json.      */
/*  - Sin ella, en Vercel: responde error, porque allí no hay disco    */
/*    permanente y el mensaje se perdería.                             */
/* ------------------------------------------------------------------ */
const CONTACTS_FILE = path.join(__dirname, 'data', 'contacts.json');

async function forwardContact(contact) {
  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // "email" permite que el servicio use el correo del visitante como respuesta
    body: JSON.stringify({ ...contact, email: contact.correo }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`El servicio de contacto respondió ${response.status}`);
}

async function saveContact(contact) {
  await mkdir(path.dirname(CONTACTS_FILE), { recursive: true });
  const current = existsSync(CONTACTS_FILE)
    ? JSON.parse(await readFile(CONTACTS_FILE, 'utf8'))
    : [];
  current.push(contact);
  await writeFile(CONTACTS_FILE, JSON.stringify(current, null, 2));
}

app.post('/api/contact', async (req, res) => {
  const form = req.body ?? {};
  const errors = validateContact(form);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Hay campos inválidos.', errors });
  }

  if (!CONTACT_FORM_ENDPOINT && process.env.VERCEL) {
    console.error('Falta la variable CONTACT_FORM_ENDPOINT en Vercel.');
    return res.status(503).json({ error: 'El formulario de contacto no está disponible por ahora.' });
  }

  const contact = {
    nombre: form.nombre.trim(),
    apellidos: form.apellidos.trim(),
    correo: form.correo.trim(),
    telefono: form.telefono.trim(),
    descripcion: form.descripcion.trim(),
    fecha: new Date().toISOString(),
  };

  try {
    await (CONTACT_FORM_ENDPOINT ? forwardContact(contact) : saveContact(contact));
    return res.status(201).json({ message: 'Mensaje recibido correctamente.' });
  } catch (error) {
    console.error('Error procesando contacto:', error.message);
    return res.status(502).json({ error: 'No se pudo enviar el mensaje. Intenta de nuevo.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, model: GEMINI_MODEL, apiKeyConfigured: Boolean(GEMINI_API_KEY) });
});

export default app;
