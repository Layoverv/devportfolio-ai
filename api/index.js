/**
 * Función serverless de Vercel.
 * vercel.json envía aquí todas las rutas /api/* y Express las resuelve.
 * No se llama a app.listen(): Vercel ejecuta la app en cada petición.
 */
import app from '../server/app.js';

export default app;
