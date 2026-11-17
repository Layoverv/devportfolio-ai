import { createContext, useContext, useEffect, useState } from 'react';
import { sendChatMessage } from '../services/aiService.js';

/**
 * Contexto global del chat.
 * - useState: guarda mensajes, estado de carga y error.
 * - useEffect: persiste el historial en localStorage cada vez que cambia.
 * - useContext: cualquier componente puede leer o enviar mensajes con useChat().
 */
const ChatContext = createContext(null);

const STORAGE_KEY = 'devportfolio-chat-history';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    '¡Hola! Soy el asistente virtual de este portafolio. Pregúntame sobre la experiencia, el stack tecnológico o los estudios.',
  timestamp: Date.now(),
};

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) && saved.length ? saved : [WELCOME_MESSAGE];
  } catch {
    return [WELCOME_MESSAGE];
  }
}

export function ChatProvider({ children }) {
  // Inicialización perezosa: el historial se lee de localStorage solo una vez
  const [messages, setMessages] = useState(loadHistory);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cada vez que cambian los mensajes se guardan en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Si el navegador bloquea localStorage, el historial vive solo en memoria
    }
  }, [messages]);

  /**
   * Envía un mensaje a la IA.
   * Usa async/await (Promesas): la interfaz no se bloquea mientras llega la respuesta.
   */
  async function sendMessage(text) {
    const content = text.trim();
    if (!content || isLoading) return;

    const userMessage = { id: crypto.randomUUID(), role: 'user', content, timestamp: Date.now() };
    const history = [...messages, userMessage];

    setMessages(history);
    setIsLoading(true);
    setError(null);

    try {
      // Se envía el historial sin el saludo inicial (ahorra tokens)
      const reply = await sendChatMessage(history.filter((m) => m.id !== 'welcome'));
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'assistant', content: reply, timestamp: Date.now() },
      ]);
    } catch (err) {
      setError({ message: err.message, failedText: content });
      // Quita el mensaje fallido para que el usuario pueda reintentarlo
      setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  }

  function retry() {
    if (error?.failedText) sendMessage(error.failedText);
  }

  function clearChat() {
    setMessages([{ ...WELCOME_MESSAGE, timestamp: Date.now() }]);
    setError(null);
  }

  const value = { messages, isLoading, error, sendMessage, retry, clearChat };
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

// Hook personalizado para consumir el contexto
export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat debe usarse dentro de <ChatProvider>');
  return context;
}
