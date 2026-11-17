import SectionTitle from '../../components/Common/SectionTitle.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import ContactForm from './components/ContactForm.jsx';
import './Chat.css';

/**
 * MÓDULO 2 — Chat con IA y formulario de contacto (Estudiante 1).
 */
export default function Chat() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="asistente virtual"
            title="Conversa con mi asistente de IA"
            subtitle="Pregunta por mi experiencia, tecnologías o estudios. Las respuestas las genera Google Gemini en tiempo real."
          />
          <ChatWindow />
        </div>
      </section>

      <section className="section section--alt" id="contacto">
        <div className="container">
          <SectionTitle
            eyebrow="contacto"
            title="Escríbeme"
            subtitle="Completa el formulario y me pondré en contacto contigo."
          />
          <ContactForm />
        </div>
      </section>
    </>
  );
}
