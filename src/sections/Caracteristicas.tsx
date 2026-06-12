import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Users,
  QrCode,
  FileCheck,
  UserCheck,
  CreditCard,
  BarChart3,
  FileSpreadsheet,
  Globe,
  Bell,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Users,
    title: 'Registro Online',
    desc: 'Permite a los asistentes inscribirse fácilmente con formularios personalizados y pagos integrados.',
  },
  {
    icon: QrCode,
    title: 'Check-in con QR',
    desc: 'Agiliza el ingreso con códigos QR únicos por asistente. Escanea y valida en segundos.',
  },
  {
    icon: FileCheck,
    title: 'Certificados Automáticos',
    desc: 'Genera y envía certificados de asistencia personalizados automáticamente tras el evento.',
  },
  {
    icon: UserCheck,
    title: 'Gestión de Asistentes',
    desc: 'Control total sobre tu lista de asistentes: estados, filtros, búsqueda y exportación.',
  },
  {
    icon: CreditCard,
    title: 'Pagos Integrados',
    desc: 'Acepta pagos con tarjeta, transferencia y efectivo. Automatiza facturación y reembolsos.',
  },
  {
    icon: BarChart3,
    title: 'Estadísticas en Tiempo Real',
    desc: 'Dashboard con métricas clave: registros, ingresos, asistencia y engagement en vivo.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Exportación a Excel',
    desc: 'Exporta listados, reportes y datos financieros a Excel con un solo clic.',
  },
  {
    icon: Globe,
    title: 'Página del Evento',
    desc: 'Crea una página web profesional para tu evento con tu marca, agenda y speakers.',
  },
  {
    icon: Bell,
    title: 'Notificaciones',
    desc: 'Mantén informados a tus asistentes con emails y recordatorios automáticos.',
  },
];

export default function Caracteristicas() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 70%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="funciones"
      ref={sectionRef}
      className="w-full py-20 lg:py-28"
      style={{ backgroundColor: 'var(--color-bg-white)' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-14" style={{ opacity: 0 }}>
          <span
            className="font-body text-xs font-semibold tracking-[0.15em] uppercase"
            style={{ color: 'var(--color-secondary)' }}
          >
            FUNCIONES
          </span>
          <h2
            className="font-display font-semibold mt-3"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: 'var(--color-text-dark)',
              lineHeight: 1.15,
            }}
          >
            Todo lo que Necesitas para tu Evento
          </h2>
          <p
            className="font-body text-base sm:text-lg mt-4 mx-auto"
            style={{
              color: 'var(--color-text-muted)',
              maxWidth: '560px',
              lineHeight: 1.6,
            }}
          >
            Herramientas potentes diseñadas para que organices eventos sin complicaciones.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group p-8 rounded-xl transition-all duration-350 hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--color-bg-white)',
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 2px 12px rgba(15, 43, 61, 0.06)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(15, 43, 61, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(15, 43, 61, 0.06)';
                }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-5"
                  style={{ backgroundColor: 'rgba(212, 168, 67, 0.12)' }}
                >
                  <Icon size={24} style={{ color: 'var(--color-secondary)' }} />
                </div>
                <h3
                  className="font-display text-xl font-semibold mb-3"
                  style={{ color: 'var(--color-text-dark)' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
