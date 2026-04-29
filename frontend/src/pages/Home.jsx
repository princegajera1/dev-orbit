import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import Services from '../components/Services';
import Process from '../components/Process';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Contact />
    </>
  );
};

export default Home;
