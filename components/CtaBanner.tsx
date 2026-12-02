import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CtaBanner: React.FC = () => {
  return (
    <section className="bg-brand-lime text-ink">
      <div className="max-w-7xl mx-auto px-6 py-14 lg:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display font-bold text-3xl lg:text-4xl leading-tight mb-3">
            Accede a nuestras fichas de seguridad
          </h2>
          <p className="text-ink/80 text-lg leading-relaxed">
            Consulta y descarga de forma rápida y sencilla toda la documentación técnica de nuestros productos fitosanitarios.
          </p>
        </div>

        <Link
          to="/fichas-seguridad"
          className="group self-start md:self-auto inline-flex items-center gap-3 bg-ink text-white px-7 py-4 rounded-md font-semibold hover:bg-brand-forest transition-colors duration-200 flex-shrink-0"
        >
          Ver fichas
          <ArrowRight size={18} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default CtaBanner;
