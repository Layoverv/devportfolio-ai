import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

// Tipografías (se instalan con npm, no dependen de internet)
import '@fontsource/anton/400.css'; // títulos grandes
import '@fontsource/allura/400.css'; // palabras en letra cursiva
import '@fontsource/playfair-display/400.css'; // frases editoriales
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/inter/400.css'; // texto general
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
