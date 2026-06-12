import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pasos = [
  {
    number: '01',
    title: 'Crea tu Evento',
    description:
      'Configura tu evento en minutos. Define nombre, fecha, ubicación, precios y capacidad. Personaliza la página con tu marca y colores.',
    features: [
      'Formularios de registro personalizados',
      'Múltiples tipos de entrada (VIP, General, Gratis)',
      'Página del evento con tu marca',
    ],
    image: '/images/paso-1-crea.jpg',
  },
  {
    number: '02',
    title: 'Promueve y Registra',
    description:
      'Comparte tu evento por redes, email o WhatsApp. Los asistentes se registran y pagan online. Tú recibes las notificaciones en tiempo real.',
    features: [
      'Links de compartir personalizados',
      'Pagos seguros integrados',
      'Confirmaciones automáticas por email',
    ],
    image: '/images/paso-2-promueve.jpg',
  },
  {
    number: '03',
    title: 'Gestiona el Día del Evento',
    description:
      'Usa la app móvil para escanear QR, validar entradas y monitorear asistencia en tiempo real. Exporta reportes al finalizar.',
    features: [
      'Check-in rápido con QR',
      'Asistencia en tiempo real',
      'Certificados y reportes automáticos',
    ],
    image: '/images/paso-3-gestiona.jpg',
  },
];

export default function ComoFunciona() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header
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

      // Line connector
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1,
          ease: 'power2.out',
          transformOrigin: 'top',
          scrollTrigger: { trigger: lineRef.current, start: 'top 75%' },
        }
      );

      // Steps
      stepsRef.current.forEach((step, i) => {
        if (!step) return;
        const isEven = i % 2 === 1;
        const textEl = step.querySelector('.step-text');
        const imageEl = step.querySelector('.step-image');
        const numberEl = step.querySelector('.step-number');
        const nodeEl = step.querySelector('.step-node');

        if (numberEl) {
          gsap.fromTo(
            numberEl,
            { opacity: 0, scale: 0.8 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              ease: 'power3.out',
              scrollTrigger: { trigger: step, start: 'top 75%' },
            }
          );
        }

        if (textEl) {
          gsap.fromTo(
            textEl,
            { opacity: 0, x: isEven ? 30 : -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: { trigger: step, start: 'top 75%' },
            }
          );
        }

        if (imageEl) {
          gsap.fromTo(
            imageEl,
            { opacity: 0, x: isEven ? -30 : 30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              delay: 0.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: step, start: 'top 75%' },
            }
          );
        }

        if (nodeEl) {
          gsap.fromTo(
            nodeEl,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.4,
              ease: 'back.out(2)',
              scrollTrigger: { trigger: step, start: 'top 75%' },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="como-funciona"
      ref={sectionRef}
      className="w-full py-20 lg:py-28"
      style={{ backgroundColor: 'var(--color-bg-light)' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 lg:mb-20" style={{ opacity: 0 }}>
          <span
            className="font-body text-xs font-semibold tracking-[0.15em] uppercase"
            style={{ color: 'var(--color-secondary)' }}
          >
            CÓMO FUNCIONA
          </span>
          <h2
            className="font-display font-semibold mt-3"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: 'var(--color-text-dark)',
              lineHeight: 1.15,
            }}
          >
            En 3 Pasos Simples
          </h2>
          <p
            className="font-body text-base sm:text-lg mt-4 mx-auto"
            style={{
              color: 'var(--color-text-muted)',
              maxWidth: '560px',
              lineHeight: 1.6,
            }}
          >
            Desde la creación hasta el día del evento. Sin complicaciones técnicas.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical Line - Desktop only */}
          <div
            ref={lineRef}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
            style={{ backgroundColor: 'var(--color-border)' }}
          />

          {pasos.map((paso, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={paso.number}
                ref={(el) => { stepsRef.current[index] = el; }}
                className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16 lg:mb-24 last:mb-0"
              >
                {/* Node */}
                <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 z-10">
                  <div
                    className="step-node w-4 h-4 rounded-full border-2"
                    style={{
                      borderColor: 'var(--color-secondary)',
                      backgroundColor: 'var(--color-bg-light)',
                    }}
                  />
                </div>

                {/* Image */}
                <div
                  className={`step-image ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  style={{ opacity: 0 }}
                >
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src={paso.image}
                      alt={paso.title}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Text */}
                <div
                  className={`step-text ${isEven ? 'lg:order-1 lg:text-right' : 'lg:order-2'}`}
                  style={{ opacity: 0 }}
                >
                  <span
                    className="step-number font-display text-6xl lg:text-7xl font-bold"
                    style={{ color: 'var(--color-secondary)', opacity: 0.3 }}
                  >
                    {paso.number}
                  </span>
                  <h3
                    className="font-display text-2xl lg:text-3xl font-semibold mt-2 mb-4"
                    style={{ color: 'var(--color-text-dark)' }}
                  >
                    {paso.title}
                  </h3>
                  <p
                    className="font-body text-base leading-relaxed mb-6"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {paso.description}
                  </p>
                  <ul className={`space-y-3 ${isEven ? 'lg:items-end lg:text-right' : ''}`}>
                    {paso.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-center gap-3 ${isEven ? 'lg:flex-row-reverse' : ''}`}
                      >
                        <CheckCircle
                          size={18}
                          style={{ color: 'var(--color-secondary)' }}
                          className="flex-shrink-0"
                        />
                        <span className="font-body text-sm" style={{ color: 'var(--color-text-dark)' }}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
