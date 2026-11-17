import { useState } from 'react';
import { validators, validateContact, FIELD_LIMITS } from '../utils/validators.js';
import { sendContactForm } from '../services/contactService.js';

const INITIAL_FORM = { nombre: '', apellidos: '', correo: '', telefono: '', descripcion: '' };

/**
 * Hook personalizado que maneja el estado y la validación del formulario de contacto.
 * status: 'idle' | 'sending' | 'success' | 'error'
 */
export function useContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  function handleChange(event) {
    const { name } = event.target;
    let { value } = event.target;

    // Restricciones mientras se escribe
    if (name === 'nombre' || name === 'apellidos') {
      value = value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü ]/g, '').slice(0, FIELD_LIMITS.nombre);
    }
    if (name === 'telefono') {
      value = value.replace(/\D/g, '').slice(0, FIELD_LIMITS.telefono);
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
    }
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validation = validateContact(form);
    setErrors(validation);
    setTouched(Object.fromEntries(Object.keys(INITIAL_FORM).map((k) => [k, true])));

    if (Object.keys(validation).length > 0) {
      setStatus('error');
      setFeedback('Revisa los campos marcados en rojo.');
      return;
    }

    setStatus('sending');
    try {
      const message = await sendContactForm(form);
      setStatus('success');
      setFeedback(`¡Gracias, ${form.nombre.trim()}! ${message} Te responderé pronto.`);
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(err.message);
      if (err.fieldErrors) setErrors(err.fieldErrors);
    }
  }

  return { form, errors, status, feedback, handleChange, handleBlur, handleSubmit };
}
