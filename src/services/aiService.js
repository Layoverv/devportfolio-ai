/**
 * Servicio de conexión con la IA.
 *
 * React llama a NUESTRO backend (/api/chat), no a Gemini directamente.
 * El backend es quien tiene la clave de la API, así nunca queda expuesta en el navegador.
 *
 * @param {Array<{role: string, content: string}>} messages Historial de la conversación
 * @returns {Promise<string>} Respuesta de la IA
 */
export async function sendChatMessage(messages) {
  let response;
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: messages.map(({ role, content }) => ({ role, content })),
      }),
    });
  } catch {
    // fetch solo rechaza la Promesa cuando no hay conexión con el servidor
    throw new Error('No hay conexión con el servidor. Verifica que el backend esté encendido.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Error del servidor (${response.status}).`);
  }

  return data.reply;
}
