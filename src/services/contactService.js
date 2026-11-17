/**
 * Envía el formulario de contacto al backend.
 * @param {object} form Datos del formulario
 * @returns {Promise<string>} Mensaje de confirmación
 */
export async function sendContactForm(form) {
  let response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
  } catch {
    throw new Error('No hay conexión con el servidor. Intenta de nuevo más tarde.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'No se pudo enviar el mensaje.');
    error.fieldErrors = data.errors;
    throw error;
  }
  return data.message;
}
