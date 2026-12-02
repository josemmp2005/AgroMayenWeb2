import React from 'react';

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
