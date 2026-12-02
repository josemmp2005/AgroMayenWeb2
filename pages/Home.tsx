import React from 'react';
import { useSeo } from '../lib/seo';

import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import About from '../components/About';
import Trust from '../components/Trust';
import CtaBanner from '../components/CtaBanner';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  useSeo({ title: 'AgroMayen · Productos fitosanitarios y asesoramiento agrícola en Palma del Río', description: 'Agroquímicos Mayen: venta de productos fitosanitarios, asesoramiento técnico, gestión integrada de plagas y nutrición vegetal en Palma del Río (Córdoba). Más de 15 años al servicio del agricultor.', path: '/' });
  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <Trust />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
