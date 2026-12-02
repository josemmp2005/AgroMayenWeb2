import React from 'react';
import { ArrowRight } from 'lucide-react';

const servicesData = [
  {
    title: 'Asesoramiento Técnico Personalizado',
    description: 'Nuestro equipo de ingenieros agrónomos visita tu explotación para evaluar las necesidades específicas de tus cultivos y recomendarte las mejores estrategias de protección.',
    image: '/imgs/service_1.webp'
  },
  {
    title: 'Venta de Productos Fitosanitarios',
    description: 'Disponemos de un amplio catálogo de productos de las marcas líderes del sector. Insecticidas, fungicidas, herbicidas y nutrientes de máxima eficacia y garantía.',
    image: '/imgs/service_2.webp'
  },
  {
    title: 'Gestión Integrada de Plagas (GIP)',
    description: 'Implementamos programas de control que combinan métodos biológicos, biotecnológicos y químicos para minimizar el impacto ambiental y garantizar la rentabilidad.',
    image: '/imgs/service_3.webp'
  },
  {
    title: 'Nutrición Vegetal Avanzada',
    description: 'Ofrecemos soluciones nutricionales a medida, bioestimulantes y abonos foliares para optimizar el rendimiento y la calidad de tus cosechas.',
    image: '/imgs/service_4.webp'
  }
];

const scrollToContact = () => {
  const el = document.getElementById('contacto');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Services: React.FC = () => {
  return (
    <section id="servicios" className="bg-white py-24 lg:py-32 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-16 lg:mb-20">
          <h2 className="lg:col-span-6 font-display font-bold text-4xl lg:text-[3.5rem] leading-[1.02] text-ink">
            Servicios Agrícolas Profesionales
          </h2>
          <p className="lg:col-span-5 lg:col-start-8 text-lg text-warm-gray leading-relaxed">
            Aportamos valor al agricultor mediante un servicio integral que abarca desde el diagnóstico en campo hasta el suministro de las mejores soluciones fitosanitarias.
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {servicesData.map((service, index) => (
            <article
              key={service.title}
              className={`group ${index % 2 === 1 ? 'md:mt-28' : ''}`}
            >
              <div className="overflow-hidden rounded-lg bg-paper aspect-[4/3]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-6 lg:pr-8">
                <h3 className="font-display font-bold text-2xl lg:text-[1.75rem] leading-tight text-ink mb-3">
                  {service.title}
                </h3>
                <p className="text-warm-gray leading-relaxed mb-5 max-w-[60ch]">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 font-semibold text-brand-dark hover:text-ink underline decoration-line hover:decoration-ink underline-offset-[6px] transition-colors"
                >
                  Solicitar información <ArrowRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
