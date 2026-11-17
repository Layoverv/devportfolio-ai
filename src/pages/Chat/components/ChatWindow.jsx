import { useEffect, useRef } from 'react';
import { useChat } from '../../../context/ChatContext.jsx';
import MessageBubble from './MessageBubble.jsx';
import ChatInput from './ChatInput.jsx';

const SUGGESTIONS = [
  '¿Qué tecnologías manejas?',
  'Cuéntame sobre tu experiencia',
  '¿Qué herramientas de IA usas?',
];

export default function ChatWindow() {
  const { messages, isLoading, error, sendMessage, retry, clearChat } = useChat();
  const endRef = useRef(null);

  // Baja automáticamente al último mensaje
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLoading]);

  const onlyWelcome = messages.length === 1;

  return (
    <div className="chat glass">
      <div className="chat__header">
        <div className="chat__status">
          <span className="chat__avatar" aria-hidden="true">AI</span>
          <div>
            <p className="chat__name">Asistente DevPortfolio</p>
            <p className="chat__online">{isLoading ? 'Escribiendo…' : 'En línea'}</p>
          </div>
        </div>
        <button type="button" className="btn btn--outline btn--small" onClick={clearChat}>
          Nueva conversación
        </button>
      </div>

      <div className="chat__messages" role="log" aria-live="polite">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="bubble bubble--assistant">
            <div className="bubble__content typing" aria-label="La IA está escribiendo">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {error && (
          <div className="chat__error" role="alert">
            <span>{error.message}</span>
            <button type="button" className="btn btn--outline btn--small" onClick={retry}>
              Reintentar
            </button>
          </div>
        )}

        {onlyWelcome && !isLoading && (
          <div className="chat__suggestions">
            {SUGGESTIONS.map((text) => (
              <button key={text} type="button" className="chat__suggestion" onClick={() => sendMessage(text)}>
                {text}
              </button>
            ))}
          </div>
        )}

        <div ref={endRef} />
      </div>

      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}
