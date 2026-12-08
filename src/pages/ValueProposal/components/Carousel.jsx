import { useEffect, useState } from 'react';

const INTERVAL_MS = 6000;

/**
 * Carrusel de información. Recibe las diapositivas por props.
 * Avanza solo y se detiene con el botón de pausa, al pasar el cursor, al enfocarlo
 * con el teclado o si el sistema pide reducir el movimiento.
 */
export default function Carousel({ slides, label }) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isRunning = isPlaying && !isHovered && !isFocused;

  // Al cambiar de diapositiva o pausar, la limpieza del efecto cancela el temporizador
  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, isRunning, slides.length]);

  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <section
      className="value-carousel glass"
      aria-roledescription="carrusel"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      <div className="value-carousel__viewport" aria-live={isRunning ? 'off' : 'polite'}>
        <div className="value-carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, i) => (
            <article className="value-carousel__slide" key={slide.title} aria-hidden={i !== index}>
              <span className="value-eyebrow">
                {label.toUpperCase()} · {i + 1} / {slides.length}
              </span>
              <h3>{slide.title}</h3>
              <p>{slide.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="value-carousel__controls">
        <button type="button" onClick={() => move(-1)} aria-label="Diapositiva anterior">←</button>
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            className={`value-carousel__dot ${i === index ? 'is-active' : ''}`}
            aria-label={`Ir a: ${slide.title}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
        <button type="button" onClick={() => move(1)} aria-label="Diapositiva siguiente">→</button>
        <button type="button" className="value-carousel__toggle" onClick={() => setIsPlaying((p) => !p)}>
          {isPlaying ? 'Pausar' : 'Reproducir'}
        </button>
      </div>
    </section>
  );
}
