import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clientes = [
  'Iglesia Cristiana Central',
  'Ministerios Vida Nueva',
  'Centro de Fe Internacional',
  'Iglesia El Lugar de Su Presencia',
  'Misión Carismática',
  'Comunidad Cristiana Bogotá',
  'Ministerios Gracia Soberana',
  'Iglesia Misionera Emanuel',
];

export default function Clientes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !textRef.current) return;

    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  // Duplicate for seamless loop
  const allClientes = [...clientes, ...clientes];

  return (
    <div
      ref={sectionRef}
      className="w-full py-14 overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg-light)' }}
    >
      <p
        ref={textRef}
        className="font-body text-sm text-center mb-8"
        style={{ color: 'var(--color-text-muted)', opacity: 0 }}
      >
        Confiado por iglesias y organizaciones líderes
      </p>

      <div className="relative w-full overflow-hidden group">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--color-bg-light), transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--color-bg-light), transparent)' }}
        />

        <div
          className="flex items-center gap-10 whitespace-nowrap animate-scroll group-hover:[animation-play-state:paused]"
          style={{ width: 'max-content' }}
        >
          {allClientes.map((cliente, index) => (
            <div key={index} className="flex items-center gap-10">
              <span
                className="font-display text-base sm:text-lg font-semibold transition-opacity duration-200 hover:opacity-90 cursor-default"
                style={{ color: 'var(--color-text-muted)', opacity: 0.6 }}
              >
                {cliente}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: 'var(--color-border)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
