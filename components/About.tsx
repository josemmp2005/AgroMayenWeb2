import React from 'react';
import { ArrowRight, Leaf, Shield, Award, Truck } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    { icon: Leaf, title: 'Sostenibilidad certificada' },
    { icon: Shield, title: 'Asesoramiento acreditado' },
    { icon: Award, title: 'Trazabilidad y Calidad' },
    { icon: Truck, title: 'Distribución ágil' }
  ];

  return (
    <section id="nosotros" className="bg-paper py-24 lg:py-32 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <img
            src="/imgs/naranjas.webp"
            alt="Cultivo de naranjas"
            className="w-full aspect-[4/5] lg:aspect-[5/6] object-cover rounded-lg"
          />
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <h2 className="font-display font-bold text-4xl lg:text-[3.5rem] leading-[1.02] text-ink mb-6">
            Más de 15 años al servicio del agricultor
          </h2>
          <p className="text-lg text-warm-gray leading-relaxed mb-10 max-w-[62ch]">
            En AgroMayen combinamos experiencia técnica y un catálogo especializado en sanidad vegetal para ofrecer soluciones adaptadas a cada finca. Nuestro equipo de ingenieros técnicos agrícolas trabaja directamente sobre el terreno para garantizar la máxima rentabilidad y salud de sus cultivos.
          </p>

          <blockquote className="border-t border-b border-line py-7 mb-10">
            <p className="font-display text-2xl lg:text-[1.75rem] font-semibold leading-snug text-brand-forest">
              «Comprometidos con la agricultura integrada y el respeto al entorno rural»
            </p>
          </blockquote>

          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
            {features.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-3 text-ink font-medium">
                <Icon size={19} strokeWidth={1.75} className="text-brand-leaf flex-shrink-0" aria-hidden="true" />
                {title}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('contacto');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-2 bg-ink text-white px-7 py-4 rounded-md font-semibold hover:bg-brand-forest transition-colors duration-200"
          >
            Contactar con nosotros
            <ArrowRight size={18} className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
