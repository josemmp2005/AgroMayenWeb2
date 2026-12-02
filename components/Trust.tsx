import React from 'react';
import { BadgeCheck, Sprout, FileText } from 'lucide-react';

const Trust: React.FC = () => {
  const items = [
    {
      icon: BadgeCheck,
      title: 'Empresa Certificada',
      desc: 'Todos nuestros productos cuentan con registro oficial y cumplen la rigurosa normativa europea vigente.'
    },
    {
      icon: Sprout,
      title: 'Soluciones Sostenibles',
      desc: 'Apostamos por productos respetuosos con el medio ambiente, polinizadores y fauna auxiliar.'
    },
    {
      icon: FileText,
      title: 'Documentación Clara',
      desc: 'Fichas de seguridad y técnicas siempre disponibles, actualizadas y accesibles para nuestros clientes.'
    }
  ];

  return (
    <section className="bg-brand-forest text-white py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display font-bold text-4xl lg:text-[3.5rem] leading-[1.02] max-w-2xl mb-14 lg:mb-20">
          Por Qué Confiar en Nosotros
        </h2>

        <dl className="grid gap-10 md:grid-cols-3 md:gap-12">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border-t border-white/25 pt-6">
              <dt className="flex items-center gap-3 font-display text-xl font-bold mb-3">
                <Icon size={22} strokeWidth={1.75} className="text-brand-lime flex-shrink-0" aria-hidden="true" />
                {title}
              </dt>
              <dd className="text-sage leading-relaxed">
                {desc}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Trust;
