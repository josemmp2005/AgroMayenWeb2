import React from 'react';
import { useSeo } from '../lib/seo';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NotFound: React.FC = () => {
  useSeo({ title: 'Página no encontrada | AgroMayen', description: 'La página que buscas no existe o ha sido movida.', path: '/404', noindex: true });
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Header />

      <main className="flex-grow flex items-center px-6 pt-36 pb-28">
        <div className="max-w-7xl w-full mx-auto">
          <p className="font-display font-extrabold text-brand-forest/15 text-[7rem] lg:text-[11rem] leading-none tabular select-none" aria-hidden="true">
            404
          </p>
          <h1 className="font-display font-bold text-4xl lg:text-5xl text-ink mt-2 mb-4">
            Página no encontrada
          </h1>
          <p className="text-lg text-warm-gray max-w-md mb-10">
            Lo sentimos, parece que la página que buscas no existe o ha sido movida.
          </p>
          <Link
            to="/"
            className="group inline-flex items-center gap-2 bg-ink text-white px-7 py-4 rounded-md font-semibold hover:bg-brand-forest transition-colors duration-200"
          >
            <ArrowLeft size={18} className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-1" />
            Volver al inicio
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
