/**
 * Servidor local: enciende la aplicación de Express (npm run dev / npm start).
 * En Vercel este archivo no se usa; allí la entrada es api/index.js.
 */
import express from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;

// Si existe el build de React, también lo sirve (npm run build && npm start)
const distPath = path.join(__dirname, '..', 'dist');
if (existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('/{*splat}', (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`API de DevPortfolio AI en http://localhost:${PORT}`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠ Falta GEMINI_API_KEY en el archivo .env: el chat no funcionará.');
  }
});
