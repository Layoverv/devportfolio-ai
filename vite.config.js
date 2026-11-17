import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El proxy redirige /api al backend Express.
// Así React nunca conoce la clave de la API de IA.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
