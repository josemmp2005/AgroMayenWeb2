import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

// El embed anterior apuntaba a unas coordenadas de Valencia. Se busca por la
// dirección real para que el pin caiga en Palma del Río.
const MAP_ADDRESS = 'Agromayen, Pol. Garrotal C/ F-Mandarina 3-A, 14700 Palma del Río, Córdoba';
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_ADDRESS)}&z=16&hl=es&output=embed`;

const Contact: React.FC = () => {
  const items = [
    {
      icon: Phone,
      label: 'Teléfono',
      value: '+34 673 26 39 90',
      href: 'tel:+34673263990'
    },
    {
      icon: Mail,
      label: 'Email de contacto',
      value: 'info.agromayen@gmail.com',
      href: 'mailto:info.agromayen@gmail.com'
    },
    {
      icon: MapPin,
      label: 'Dirección',
      value: 'Pol. Garrotal C/ F-Mandarina N° 3-A, 14700 Palma del Río, Córdoba',
      href: undefined
    }
  ];

  return (
    <section id="contacto" className="bg-white py-24 lg:py-32 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display font-bold text-4xl lg:text-[3.5rem] leading-[1.02] text-ink mb-5">
            Contacta con nuestro equipo
          </h2>
          <p className="text-lg text-warm-gray leading-relaxed mb-10 max-w-[48ch]">
            Estamos a tu disposición para asesorarte sobre cualquier tratamiento o producto fitosanitario.
          </p>

          <dl className="divide-y divide-line border-y border-line">
            {items.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4 py-5">
                <Icon size={20} strokeWidth={1.75} className="text-brand-leaf mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-sm text-warm-gray mb-1">{label}</dt>
                  <dd className="text-lg font-medium text-ink leading-snug">
                    {href ? (
                      <a href={href} className="hover:text-brand-dark underline decoration-transparent hover:decoration-current transition-colors">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7 min-h-[360px] lg:min-h-[520px] rounded-lg overflow-hidden bg-paper">
          <iframe
            src={MAP_EMBED_URL}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[360px] lg:min-h-[520px]"
            title="Ubicación AgroMayen"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
