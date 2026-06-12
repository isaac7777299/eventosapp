import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonios = [
  {
    text: 'EventosApp transformó cómo gestionamos nuestras conferencias. Antes usábamos 5 herramientas diferentes. Ahora todo está en un solo lugar. El check-in con QR nos ahorró 2 horas en cada evento.',
    author: 'Pastor Carlos Mendoza',
    role: 'Director, Ministerios Vida Nueva — Bogotá',
    initial: 'CM',
    color: '#D4A843',
  },
  {
    text: 'Llevamos 12 eventos creados con EventosApp y la experiencia ha sido impecable. Nuestros asistentes adoran lo fácil que es registrarse y recibir sus certificados automáticamente.',
    author: 'Diana Herrera',
    role: 'Coordinadora de Eventos, Iglesia Cristiana Central — Medellín',
    initial: 'DH',
    color: '#0F2B3D',
  },
  {
    text: 'La plataforma es intuitiva, el soporte es excelente y las estadísticas en tiempo real nos dan insights que antes no teníamos. Totalmente recomendada para cualquier organización.',
    author: 'Andrés Felipe Torres',
    role: 'Administrador, Centro de Fe Internacional — Cali',
    initial: 'AT',
    color: '#D4A843',
  },
];

export default function Testimonios() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );

      gsap.fromTo(
        carouselRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goTo = (index: number) => {
    if (index < 0) index = testimonios.length - 1;
    if (index >= testimonios.length) index = 0;
    setActiveIndex(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
    if (e.key === 'ArrowRight') goTo(activeIndex + 1);
  };

  return (
    <section
      id="testimonios"
      ref={sectionRef}
      className="w-full py-20 lg:py-28"
      style={{ backgroundColor: 'var(--color-bg-white)' }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Testimonios"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-14" style={{ opacity: 0 }}>
          <span
            className="font-body text-xs font-semibold tracking-[0.15em] uppercase"
            style={{ color: 'var(--color-secondary)' }}
          >
            TESTIMONIOS
          </span>
          <h2
            className="font-display font-semibold mt-3"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: 'var(--color-text-dark)',
              lineHeight: 1.15,
            }}
          >
            Lo que Dicen Nuestros Clientes
          </h2>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="relative max-w-[900px] mx-auto"
          style={{ opacity: 0 }}
        >
          {/* Slides */}
          <div className="relative overflow-hidden">
            {testimonios.map((t, i) => (
              <div
                key={i}
                className="transition-all duration-500 ease-in-out"
                style={{
                  opacity: i === activeIndex ? 1 : 0,
                  transform: `translateX(${(i - activeIndex) * 100}%)`,
                  position: i === activeIndex ? 'relative' : 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  pointerEvents: i === activeIndex ? 'auto' : 'none',
                }}
              >
                <div
                  className="relative p-8 sm:p-10 rounded-2xl"
                  style={{
                    backgroundColor: 'var(--color-bg-white)',
                    boxShadow: '0 4px 20px rgba(15, 43, 61, 0.08)',
                  }}
                >
                  {/* Decorative quote */}
                  <span
                    className="absolute top-4 left-6 font-display leading-none select-none"
                    style={{
                      fontSize: '6rem',
                      color: 'var(--color-secondary)',
                      opacity: 0.15,
                    }}
                  >
                    "
                  </span>

                  <p
                    className="font-body text-base sm:text-lg leading-relaxed italic relative z-10"
                    style={{ color: 'var(--color-text-dark)' }}
                  >
                    {t.text}
                  </p>

                  <div className="flex items-center gap-4 mt-8">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center font-display text-lg font-bold text-white border-[3px]"
                      style={{
                        backgroundColor: t.color,
                        borderColor: 'var(--color-secondary)',
                      }}
                    >
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold" style={{ color: 'var(--color-text-dark)' }}>
                        {t.author}
                      </p>
                      <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => goTo(activeIndex - 1)}
              className="hidden sm:flex w-12 h-12 rounded-full border items-center justify-center transition-all duration-200"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-bg-light)',
                color: 'var(--color-text-dark)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                e.currentTarget.style.color = 'var(--color-text-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-bg-light)';
                e.currentTarget.style.color = 'var(--color-text-dark)';
              }}
              aria-label="Testimonio anterior"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonios.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor:
                      i === activeIndex ? 'var(--color-secondary)' : 'var(--color-border)',
                    transform: i === activeIndex ? 'scale(1.2)' : 'scale(1)',
                  }}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(activeIndex + 1)}
              className="hidden sm:flex w-12 h-12 rounded-full border items-center justify-center transition-all duration-200"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-bg-light)',
                color: 'var(--color-text-dark)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                e.currentTarget.style.color = 'var(--color-text-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-bg-light)';
                e.currentTarget.style.color = 'var(--color-text-dark)';
              }}
              aria-label="Siguiente testimonio"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
