import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

const Hero: React.FC = () => {
  const reduce = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const line = (delay: number) => ({
    initial: reduce ? false : { y: '105%' },
    animate: { y: '0%' },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden flex items-end bg-ink">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src="/videos/pc_video.mp4" type="video/mp4" />
      </video>

      {/* Oscurece solo donde vive el texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141b07]/90 via-[#141b07]/35 to-[#141b07]/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141b07]/55 via-transparent to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-36 pb-16 md:pb-24">
        <h1 className="font-display font-extrabold text-white text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-[5.25rem] max-w-4xl">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" {...line(0.1)}>Garantía y rentabilidad</motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" {...line(0.22)}>
              para tus <span className="text-brand-lime">cultivos</span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,36rem)_auto] lg:items-end lg:justify-between"
          initial={reduce ? false : { opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.55, ease }}
        >
          <p className="text-lg text-white/85 leading-relaxed">
            Ofrecemos asesoramiento técnico personalizado y distribución de productos fitosanitarios de máxima calidad. Acompañamos al agricultor en cada etapa para proteger su explotación con la máxima eficacia y sostenibilidad.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => scrollTo('servicios')}
              className="group inline-flex items-center justify-center gap-2 bg-brand-lime text-ink px-7 py-4 rounded-md font-semibold text-base hover:bg-white transition-colors duration-200"
            >
              Nuestros servicios
              <ArrowRight size={18} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contacto')}
              className="inline-flex items-center justify-center border border-white/40 text-white hover:bg-white hover:text-ink px-7 py-4 rounded-md font-semibold text-base transition-colors duration-200"
            >
              Contactar técnico
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
