import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Clientes from './sections/Clientes';
import Caracteristicas from './sections/Caracteristicas';
import ComoFunciona from './sections/ComoFunciona';
import Testimonios from './sections/Testimonios';
import CTAFinal from './sections/CTAFinal';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as any);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clientes />
        <Caracteristicas />
        <ComoFunciona />
        <Testimonios />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
