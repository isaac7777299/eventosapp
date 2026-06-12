import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Play, Star } from 'lucide-react';

const stats = [
  { number: '500+', label: 'Eventos Creados' },
  { number: '50K+', label: 'Asistentes Registrados' },
  { number: '200+', label: 'Organizaciones' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const fullHeadline = 'Gestiona tus Eventos con Propósito';
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [typingDone, setTypingDone] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullHeadline.length) {
        setTypedText(fullHeadline.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setTypingDone(true);
        setTimeout(() => setShowCursor(false), 1000);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // GSAP entrance animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      badgeRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.2'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )
      .fromTo(
        statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        '-=0.2'
      );

    // Video fade in
    gsap.fromTo(videoRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[700px] h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        preload="auto"
      >
        <source src="/videos/hero-event.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(15, 43, 61, 0.92) 0%, rgba(15, 43, 61, 0.6) 50%, rgba(15, 43, 61, 0.3) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[800px] mx-auto px-6 text-center flex flex-col items-center">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
          style={{
            backgroundColor: 'rgba(212, 168, 67, 0.15)',
            border: '1px solid rgba(212, 168, 67, 0.3)',
            opacity: 0,
          }}
        >
          <Star size={14} style={{ color: 'var(--color-secondary)' }} fill="var(--color-secondary)" />
          <span className="font-body text-sm font-medium" style={{ color: 'var(--color-secondary)' }}>
            Plataforma #1 para Eventos de Fe en Latinoamérica
          </span>
        </div>

        {/* Headline with typewriter */}
        <h1
          ref={headlineRef}
          className="font-display font-bold text-white leading-[1.1]"
          style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}
        >
          {typedText}
          {showCursor && (
            <span
              className={typingDone ? 'animate-blink-cursor' : ''}
              style={{ color: 'var(--color-secondary)' }}
            >
              |
            </span>
          )}
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-body mt-5 mx-auto leading-relaxed"
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
            color: 'rgba(255, 255, 255, 0.85)',
            maxWidth: '640px',
            opacity: 0,
          }}
        >
          Desde conferencias de iglesia hasta eventos corporativos. Todo lo que necesitas para crear,
          promover y gestionar experiencias memorables — en una sola plataforma.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-4 mt-9" style={{ opacity: 0 }}>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 font-body text-base font-semibold px-8 py-3.5 rounded-md transition-all duration-300 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--color-secondary)',
              color: 'var(--color-primary)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E0B856';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 168, 67, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-secondary)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Comenzar Gratis
            <ArrowRight size={18} />
          </a>
          <a
            href="#como-funciona"
            className="inline-flex items-center gap-2 font-body text-base font-semibold px-8 py-3.5 rounded-md border transition-all duration-300 hover:bg-white/10"
            style={{
              borderColor: 'rgba(255,255,255,0.4)',
              color: 'var(--color-text-light)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.7)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
            }}
          >
            <Play size={16} fill="white" />
            Ver Demo
          </a>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="flex flex-col sm:flex-row items-center gap-6 sm:gap-0 mt-14 sm:mt-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center gap-6 sm:gap-0">
              <div className="text-center sm:px-10">
                <div className="font-display text-3xl font-bold" style={{ color: 'var(--color-secondary)' }}>
                  {stat.number}
                </div>
                <div className="font-body text-sm mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {stat.label}
                </div>
              </div>
              {index < stats.length - 1 && (
                <div
                  className="hidden sm:block w-px h-10"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
