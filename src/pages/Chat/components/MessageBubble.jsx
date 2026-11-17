function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
}

/** Burbuja de un mensaje. Cambia de estilo según quién lo envía. */
export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`bubble ${isUser ? 'bubble--user' : 'bubble--assistant'}`}>
      <div className="bubble__content">
        <p>{message.content}</p>
        <time className="bubble__time">{formatTime(message.timestamp)}</time>
      </div>
    </div>
  );
}
