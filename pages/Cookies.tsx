import React from 'react';
import { useSeo } from '../lib/seo';
import { motion } from 'framer-motion';
import { Cookie, ArrowLeft } from 'lucide-react';

const Cookies: React.FC = () => {
  useSeo({ title: 'Política de cookies | AgroMayen', description: 'Información sobre las cookies que utiliza el sitio web de Agroquímicos Mayen S.L. y cómo gestionarlas.', path: '/cookies' });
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
              Política de Cookies
            </h1>
          </div>

          <div className="space-y-10 text-[17px]">
            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">¿Qué son las cookies?</h2>
              <p className="text-warm-gray leading-relaxed">
                Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo (ordenador, tablet, smartphone) cuando los visita. Se utilizan ampliamente para hacer que los sitios web funcionen de manera más eficiente y para proporcionar información a los propietarios del sitio.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">Tipos de cookies que utilizamos</h2>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-line">
                  <h3 className="font-display text-lg font-bold text-ink mb-2">1. Cookies técnicas (necesarias)</h3>
                  <p className="text-warm-gray leading-relaxed mb-3">
                    Estas cookies son esenciales para que el sitio web funcione correctamente. Permiten la navegación básica y el acceso a áreas seguras del sitio web.
                  </p>
                  <p className="text-sm text-warm-gray">
                    <strong>Duración:</strong> Sesión | <strong>Tipo:</strong> Propia
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border border-line">
                  <h3 className="font-display text-lg font-bold text-ink mb-2">2. Cookies de preferencias</h3>
                  <p className="text-warm-gray leading-relaxed mb-3">
                    Permiten que el sitio web recuerde información que cambia la forma en que se comporta o se ve, como su idioma preferido o la región en la que se encuentra.
                  </p>
                  <p className="text-sm text-warm-gray">
                    <strong>Duración:</strong> Persistente | <strong>Tipo:</strong> Propia
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border border-line">
                  <h3 className="font-display text-lg font-bold text-ink mb-2">3. Cookies analíticas</h3>
                  <p className="text-warm-gray leading-relaxed mb-3">
                    Nos ayudan a entender cómo los visitantes interactúan con el sitio web, recopilando información de forma anónima. Estos datos nos permiten mejorar el rendimiento del sitio.
                  </p>
                  <p className="text-sm text-warm-gray">
                    <strong>Duración:</strong> Hasta 2 años | <strong>Tipo:</strong> Terceros (Google Analytics)
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">Cookies de terceros</h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                En algunos casos, utilizamos cookies proporcionadas por terceros de confianza. Este sitio utiliza Google Maps para mostrar nuestra ubicación, que puede establecer sus propias cookies.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-md p-4">
                <p className="text-ink text-sm">
                  <strong>Nota:</strong> Las cookies de terceros están fuera de nuestro control. Para más información sobre estas cookies, consulte las políticas de privacidad de estos servicios externos.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">Cómo gestionar las cookies</h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Puede controlar y/o eliminar las cookies como desee. Puede eliminar todas las cookies que ya están en su dispositivo y puede configurar la mayoría de los navegadores para evitar que se coloquen.
              </p>
              
              <div className="bg-white rounded-lg p-6 border border-line">
                <h3 className="font-bold text-ink mb-3">Configuración por navegador:</h3>
                <ul className="space-y-2 text-warm-gray">
                  <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
                  <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</li>
                  <li><strong>Safari:</strong> Preferencias → Privacidad → Cookies</li>
                  <li><strong>Edge:</strong> Configuración → Privacidad → Cookies</li>
                </ul>
              </div>

              <p className="text-warm-gray leading-relaxed mt-4">
                Tenga en cuenta que si bloquea todas las cookies, algunas funciones del sitio web pueden no estar disponibles.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">Actualización de esta política</h2>
              <p className="text-warm-gray leading-relaxed">
                Podemos actualizar nuestra Política de Cookies ocasionalmente. Le notificaremos cualquier cambio publicando la nueva política en esta página y actualizando la fecha de "última actualización".
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">Más información</h2>
              <p className="text-warm-gray leading-relaxed">
                Si tiene preguntas sobre nuestra política de cookies, puede contactarnos en:
              </p>
              <div className="mt-4 space-y-2">
                <p className="text-warm-gray">
                  <strong>Email:</strong> <a href="mailto:info.agromayen@gmail.com" className="text-brand-dark underline hover:text-ink">info.agromayen@gmail.com</a>
                </p>
                <p className="text-warm-gray">
                  <strong>Teléfono:</strong> <a href="tel:+34673263990" className="text-brand-dark underline hover:text-ink">+34 673 26 39 90</a>
                </p>
              </div>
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

export default Cookies;
