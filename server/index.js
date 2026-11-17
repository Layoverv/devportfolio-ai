/**
 * Backend de DevPortfolio AI (Node.js + Express).
 *
 * Responsabilidades:
 *  1. Proteger la clave de la API de Gemini (vive solo en el archivo .env del servidor).
 *  2. Recibir los mensajes del chat, enviarlos a Gemini y devolver la respuesta.
 *  3. Recibir y validar el formulario de contacto.
 *
 * React nunca habla directamente con Gemini: siempre pasa por /api/chat.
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
const PORT = process.env.PORT || 3001;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// Límites para optimizar el consumo de tokens
const MAX_HISTORY = 10; // solo se envían los últimos 10 mensajes
const MAX_MESSAGE_LENGTH = 500; // caracteres por mensaje del usuario
const MAX_OUTPUT_TOKENS = 400; // longitud máxima de la respuesta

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
    .map((e) => `${e.role} en ${e.place} (${e.period})`)
    .join('; ');

  return [
    `Eres el asistente virtual del portafolio profesional de ${profile.name}, ${profile.role}.`,
    `Responde en español, de forma amable, clara y breve (máximo 120 palabras).`,
    `Información del perfil: ${profile.description}`,
    `Stack tecnológico: ${stack}. Herramientas de IA: ${tools}.`,
    `Experiencia: ${exp}.`,
    `Contacto: ${profile.email}.`,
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
      error: 'El servidor no tiene configurada la clave GEMINI_API_KEY en el archivo .env.',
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
  // En los modelos "flash" de la serie 2.5 se desactiva el razonamiento interno
  // para que todos los tokens se usen en la respuesta (más rápido y económico).
  if (GEMINI_MODEL.includes('2.5-flash')) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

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
        signal: AbortSignal.timeout(30000),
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
          ? 'La clave de la API de Gemini no es válida. Revisa GEMINI_API_KEY en el archivo .env.'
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
/* Valida de nuevo en el servidor y guarda el mensaje en un JSON local */
/* ------------------------------------------------------------------ */
const CONTACTS_FILE = path.join(__dirname, 'data', 'contacts.json');

app.post('/api/contact', async (req, res) => {
  const form = req.body ?? {};
  const errors = validateContact(form);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Hay campos inválidos.', errors });
  }

  try {
    await mkdir(path.dirname(CONTACTS_FILE), { recursive: true });
    const current = existsSync(CONTACTS_FILE)
      ? JSON.parse(await readFile(CONTACTS_FILE, 'utf8'))
      : [];
    current.push({
      nombre: form.nombre.trim(),
      apellidos: form.apellidos.trim(),
      correo: form.correo.trim(),
      telefono: form.telefono.trim(),
      descripcion: form.descripcion.trim(),
      fecha: new Date().toISOString(),
    });
    await writeFile(CONTACTS_FILE, JSON.stringify(current, null, 2));
    return res.status(201).json({ message: 'Mensaje recibido correctamente.' });
  } catch (error) {
    console.error('Error guardando contacto:', error.message);
    return res.status(500).json({ error: 'No se pudo guardar el mensaje.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, model: GEMINI_MODEL, apiKeyConfigured: Boolean(GEMINI_API_KEY) });
});

/* ------------------------------------------------------------------ */
/* Producción: sirve el build de React (npm run build && npm start)    */
/* ------------------------------------------------------------------ */
const distPath = path.join(__dirname, '..', 'dist');
if (existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('/{*splat}', (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`API de DevPortfolio AI en http://localhost:${PORT}`);
  if (!GEMINI_API_KEY) {
    console.warn('⚠ Falta GEMINI_API_KEY en el archivo .env: el chat no funcionará.');
  }
});
