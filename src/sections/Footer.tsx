import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const productoLinks = [
  { label: 'Funciones', href: '#funciones' },
  { label: 'Precios', href: '#precios' },
  { label: 'Integraciones', href: '#integraciones' },
  { label: 'API', href: '#api' },
];

const companiaLinks = [
  { label: 'Sobre Nosotros', href: '#nosotros' },
  { label: 'Blog', href: '#blog' },
  { label: 'Carreras', href: '#carreras' },
  { label: 'Contacto', href: '#contacto' },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const colsRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !colsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        colsRef.current!.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer
      id="contacto"
      ref={footerRef}
      className="w-full pt-16 lg:pt-20 pb-10"
      style={{ backgroundColor: '#0A1F2E' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div
          ref={colsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10"
        >
          {/* Brand */}
          <div style={{ opacity: 0 }}>
            <span className="font-display text-2xl font-bold" style={{ color: 'var(--color-secondary)' }}>
              EventosApp
            </span>
            <p
              className="font-body text-sm mt-4 leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '280px' }}
            >
              La plataforma líder para gestión de eventos cristianos y empresariales en
              Latinoamérica.
            </p>
          </div>

          {/* Producto */}
          <div style={{ opacity: 0 }}>
            <h4
              className="font-body text-xs font-semibold tracking-[0.1em] uppercase mb-5"
              style={{ color: 'var(--color-text-light)' }}
            >
              Producto
            </h4>
            <ul className="space-y-3">
              {productoLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-body text-sm transition-colors duration-200 hover:text-[var(--color-secondary)]"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compañía */}
          <div style={{ opacity: 0 }}>
            <h4
              className="font-body text-xs font-semibold tracking-[0.1em] uppercase mb-5"
              style={{ color: 'var(--color-text-light)' }}
            >
              Compañía
            </h4>
            <ul className="space-y-3">
              {companiaLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-body text-sm transition-colors duration-200 hover:text-[var(--color-secondary)]"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div style={{ opacity: 0 }}>
            <h4
              className="font-body text-xs font-semibold tracking-[0.1em] uppercase mb-5"
              style={{ color: 'var(--color-text-light)' }}
            >
              Mantente Informado
            </h4>
            <p className="font-body text-sm mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Recibe tips y novedades sobre gestión de eventos.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="flex-1 font-body text-sm px-4 py-3 rounded-md outline-none transition-all focus:ring-1"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'var(--color-text-light)',
                }}
              />
              <button
                className="font-body text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:brightness-110 flex-shrink-0"
                style={{
                  backgroundColor: 'var(--color-secondary)',
                  color: 'var(--color-primary)',
                }}
              >
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            &copy; 2025 EventosApp. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-secondary)';
                    e.currentTarget.style.color = 'var(--color-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                  }}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
