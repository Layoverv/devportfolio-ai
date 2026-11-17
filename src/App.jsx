import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import ScrollToTop from './components/Common/ScrollToTop.jsx';
import { ChatProvider } from './context/ChatContext.jsx';

// Módulos del Estudiante 1
import Home from './pages/Home/Home.jsx';
import TechStack from './pages/TechStack/TechStack.jsx';
import Chat from './pages/Chat/Chat.jsx';

// Módulos del Estudiante 2 (Deyby)
import Projects from './pages/Projects/Projects.jsx';
import ValueProposal from './pages/ValueProposal/ValueProposal.jsx';

import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    // ChatProvider envuelve toda la app para que el historial del chat
    // se conserve aunque el usuario navegue a otras secciones.
    <ChatProvider>
      <ScrollToTop />
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stack" element={<TechStack />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/propuesta" element={<ValueProposal />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ChatProvider>
  );
}
