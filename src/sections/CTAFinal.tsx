import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CTAFinal() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-24 overflow-hidden"
      style={{ backgroundColor: 'var(--color-primary)' }}
    >
      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(circle, var(--color-secondary) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 max-w-[700px] mx-auto px-6 text-center flex flex-col items-center"
        style={{ opacity: 0 }}
      >
        <h2
          className="font-display font-bold text-white"
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            lineHeight: 1.15,
          }}
        >
          Listo para Crear tu Próximo Evento?
        </h2>

        <p
          className="font-body text-base sm:text-lg mt-4"
          style={{
            color: 'rgba(255, 255, 255, 0.75)',
            maxWidth: '520px',
            lineHeight: 1.6,
          }}
        >
          Únete a más de 200 organizaciones que ya gestionan sus eventos con EventosApp. Empieza
          gratis, no requiere tarjeta de crédito.
        </p>

        <a
          href="#contacto"
          className="animate-pulse-gold inline-flex items-center gap-2 font-body text-lg font-semibold px-10 py-4 rounded-md mt-9 transition-all duration-300 hover:-translate-y-0.5"
          style={{
            backgroundColor: 'var(--color-secondary)',
            color: 'var(--color-primary)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#E0B856';
            e.currentTarget.style.boxShadow = '0 6px 30px rgba(212, 168, 67, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-secondary)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Crear mi Evento Gratis
          <ArrowRight size={20} />
        </a>

        <p
          className="font-body text-sm mt-5"
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
        >
          ¿Tienes preguntas? Escríbenos a{' '}
          <a
            href="mailto:hola@eventosapp.com"
            className="underline hover:no-underline transition-all"
            style={{ color: 'var(--color-secondary)' }}
          >
            hola@eventosapp.com
          </a>
        </p>
      </div>
    </section>
  );
}
