import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as const;

const Loader: React.FC<{ label?: string }> = ({ label = 'Cargando AgroMayen' }) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink flex items-center justify-center"
      // Al salir, la capa se recoge hacia arriba y descubre la página
      exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.7, ease }}
      role="status"
      aria-label={label}
    >
      <div className="flex flex-col items-center">
        <motion.div
          className="flex items-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <img
            src="/imgs/agro_logo.webp"
            alt=""
            className="w-12 h-12 object-contain"
          />
          <span className="font-comfortaa font-bold text-3xl text-white">
            AgroMayen
          </span>
        </motion.div>

        <div className="mt-7 w-44 h-px bg-white/15 overflow-hidden">
          <motion.div
            className="h-full bg-brand-lime origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 1.4, ease }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
