import { useState } from 'react';

const MAX_LENGTH = 500;

/** Campo de texto + botón de envío. Enter envía, Shift+Enter hace salto de línea. */
export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text);
    setText('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      handleSubmit(event);
    }
  }

  return (
    <form className="chat__form" onSubmit={handleSubmit}>
      <label htmlFor="chat-input" className="sr-only">
        Escribe tu mensaje
      </label>
      <textarea
        id="chat-input"
        className="chat__input"
        rows={1}
        placeholder="Escribe tu pregunta…"
        value={text}
        maxLength={MAX_LENGTH}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit" className="btn btn--primary" disabled={disabled || !text.trim()}>
        {disabled ? 'Enviando…' : 'Enviar'}
      </button>
    </form>
  );
}
