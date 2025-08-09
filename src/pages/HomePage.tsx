import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ForDrivers from '../components/ForDrivers';
import ForClients from '../components/ForClients';
import Partners from '../components/Partners';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <Header />
      <Hero />
      <Features />
      <ForDrivers />
      <ForClients />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;
