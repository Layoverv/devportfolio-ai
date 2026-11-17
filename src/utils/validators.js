/**
 * Reglas de validación del formulario de contacto.
 * Se usan en React (validación inmediata) y en el backend (validación final).
 */

// Letras (incluye tildes, ñ y ü) y espacios. Máximo 20 caracteres.
const LETTERS_REGEX = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DIGITS_REGEX = /^[0-9]+$/;

export const FIELD_LIMITS = {
  nombre: 20,
  apellidos: 20,
  telefono: 15,
  descripcion: 500,
};

function validateName(value, label) {
  const v = (value ?? '').trim();
  if (!v) return `El campo ${label} es obligatorio.`;
  if (!LETTERS_REGEX.test(v)) return `${label} solo puede contener letras.`;
  if (v.length > FIELD_LIMITS.nombre) return `${label} admite máximo 20 caracteres.`;
  return null;
}

export const validators = {
  nombre: (v) => validateName(v, 'Nombre'),
  apellidos: (v) => validateName(v, 'Apellidos'),
  correo: (v) => {
    const value = (v ?? '').trim();
    if (!value) return 'El correo es obligatorio.';
    if (!EMAIL_REGEX.test(value)) return 'Ingresa un correo válido (ejemplo: nombre@correo.com).';
    return null;
  },
  telefono: (v) => {
    const value = (v ?? '').trim();
    if (!value) return 'El teléfono es obligatorio.';
    if (!DIGITS_REGEX.test(value)) return 'El teléfono solo puede contener números.';
    if (value.length < 7 || value.length > FIELD_LIMITS.telefono) return 'El teléfono debe tener entre 7 y 15 dígitos.';
    return null;
  },
  descripcion: (v) => {
    const value = (v ?? '').trim();
    if (!value) return 'La descripción es obligatoria.';
    if (value.length > FIELD_LIMITS.descripcion) return 'La descripción admite máximo 500 caracteres.';
    return null;
  },
};

/** Valida todo el formulario. Devuelve un objeto { campo: mensaje } solo con los errores. */
export function validateContact(form) {
  const errors = {};
  for (const [field, validate] of Object.entries(validators)) {
    const message = validate(form?.[field]);
    if (message) errors[field] = message;
  }
  return errors;
}
