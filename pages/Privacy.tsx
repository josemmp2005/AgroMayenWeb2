import React from 'react';
import { useSeo } from '../lib/seo';
import { motion } from 'framer-motion';
import { Shield, ArrowLeft } from 'lucide-react';

const Privacy: React.FC = () => {
  useSeo({ title: 'Política de privacidad | AgroMayen', description: 'Política de privacidad de Agroquímicos Mayen S.L.: qué datos recopilamos, para qué los usamos y cómo ejercer tus derechos.', path: '/privacidad' });
  return (
    <div className="min-h-screen bg-paper">
      <div className="max-w-3xl mx-auto px-6 py-16 lg:py-24">
        <motion.a
          href="/"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-2 text-warm-gray hover:text-ink font-medium transition-colors mb-12"
        >
          <ArrowLeft size={20} />
          Volver al inicio
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className=""
        >
          <div className="mb-10 pb-8 border-b border-line">
            <h1 className="font-display text-4xl md:text-[3.25rem] leading-[1.02] font-bold text-ink">
              Política de Privacidad
            </h1>
          </div>

          <div className="space-y-10 text-[17px]">
            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">1. Información que recopilamos</h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                En Agroquímicos Mayen S.L., recopilamos la información personal que usted nos proporciona voluntariamente cuando:
              </p>
              <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
                <li>Se pone en contacto con nosotros a través de nuestro formulario de contacto</li>
                <li>Nos envía un correo electrónico o nos llama por teléfono</li>
                <li>Solicita información sobre nuestros productos o servicios</li>
              </ul>
              <p className="text-warm-gray leading-relaxed mt-4">
                Los datos personales que podemos recopilar incluyen: nombre, dirección de correo electrónico, número de teléfono y cualquier otra información que decida proporcionarnos.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">2. Uso de la información</h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Utilizamos la información recopilada para los siguientes propósitos:
              </p>
              <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
                <li>Responder a sus consultas y solicitudes</li>
                <li>Proporcionarle información sobre nuestros productos y servicios</li>
                <li>Mejorar nuestro sitio web y servicios</li>
                <li>Cumplir con nuestras obligaciones legales</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">3. Protección de datos</h2>
              <p className="text-warm-gray leading-relaxed">
                Nos comprometemos a proteger su información personal. Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger sus datos contra el acceso no autorizado, la alteración, divulgación o destrucción.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">4. Compartir información</h2>
              <p className="text-warm-gray leading-relaxed">
                No vendemos, alquilamos ni compartimos su información personal con terceros para fines de marketing. Solo compartimos información cuando es necesario para proporcionar nuestros servicios o cuando lo exige la ley.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">5. Sus derechos</h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                De acuerdo con el RGPD, usted tiene los siguientes derechos:
              </p>
              <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
                <li>Derecho de acceso a sus datos personales</li>
                <li>Derecho de rectificación de datos inexactos</li>
                <li>Derecho de supresión de sus datos</li>
                <li>Derecho de limitación del tratamiento</li>
                <li>Derecho de portabilidad de datos</li>
                <li>Derecho de oposición al tratamiento</li>
              </ul>
              <p className="text-warm-gray leading-relaxed mt-4">
                Para ejercer cualquiera de estos derechos, puede contactarnos en: <a href="mailto:info.agromayen@gmail.com" className="text-brand-dark underline hover:text-ink font-semibold">info.agromayen@gmail.com</a>
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">6. Cambios en esta política</h2>
              <p className="text-warm-gray leading-relaxed">
                Nos reservamos el derecho de actualizar esta Política de Privacidad periódicamente. Cualquier cambio será publicado en esta página con una fecha de actualización revisada.
              </p>
            </section>

            <section className="pt-6 border-t border-line">
              <p className="text-sm text-warm-gray">
                <strong>Última actualización:</strong> Enero 2026
              </p>
              <p className="text-sm text-warm-gray mt-2">
                <strong>Responsable:</strong> Agroquímicos Mayen S.L. | Pol. Garrotal, Palma del Río, Córdoba
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
