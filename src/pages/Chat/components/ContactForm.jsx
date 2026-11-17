import { useContactForm } from '../../../hooks/useContactForm.js';
import { FIELD_LIMITS } from '../../../utils/validators.js';

const FIELDS = [
  { name: 'nombre', label: 'Nombre', type: 'text', placeholder: 'Tu nombre', maxLength: FIELD_LIMITS.nombre },
  { name: 'apellidos', label: 'Apellidos', type: 'text', placeholder: 'Tus apellidos', maxLength: FIELD_LIMITS.apellidos },
  { name: 'correo', label: 'Correo electrónico', type: 'email', placeholder: 'nombre@correo.com' },
  { name: 'telefono', label: 'Teléfono', type: 'tel', placeholder: '3001234567', maxLength: FIELD_LIMITS.telefono, inputMode: 'numeric' },
];

export default function ContactForm() {
  const { form, errors, status, feedback, handleChange, handleBlur, handleSubmit } = useContactForm();

  return (
    <form className="contact glass" onSubmit={handleSubmit} noValidate>
      <div className="contact__grid">
        {FIELDS.map((field) => (
          <div key={field.name} className="contact__field">
            <label htmlFor={field.name}>
              {field.label} <span aria-hidden="true">*</span>
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              maxLength={field.maxLength}
              inputMode={field.inputMode}
              value={form[field.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={`${field.name}-error`}
              className={errors[field.name] ? 'has-error' : ''}
            />
            {field.maxLength && field.name !== 'telefono' && (
              <small className="contact__counter">
                {form[field.name].length}/{field.maxLength}
              </small>
            )}
            <p id={`${field.name}-error`} className="contact__error">
              {errors[field.name]}
            </p>
          </div>
        ))}

        <div className="contact__field contact__field--full">
          <label htmlFor="descripcion">
            Descripción <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            rows={5}
            placeholder="Cuéntame en qué puedo ayudarte"
            maxLength={FIELD_LIMITS.descripcion}
            value={form.descripcion}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.descripcion)}
            aria-describedby="descripcion-error"
            className={errors.descripcion ? 'has-error' : ''}
          />
          <small className="contact__counter">
            {form.descripcion.length}/{FIELD_LIMITS.descripcion}
          </small>
          <p id="descripcion-error" className="contact__error">
            {errors.descripcion}
          </p>
        </div>
      </div>

      {feedback && (
        <div className={`contact__feedback contact__feedback--${status}`} role="status">
          {feedback}
        </div>
      )}

      <button type="submit" className="btn btn--primary contact__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
