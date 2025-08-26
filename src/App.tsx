import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import PropertyCatalog from './components/PropertyCatalog';
import Testimonials from './components/Testimonials';
import About from './components/About';
import SpecialOffer from './components/SpecialOffer';
import FAQ from './components/FAQ';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <PropertyCatalog />
      <Testimonials />
      <About />
      <SpecialOffer />
      <FAQ />
      <LeadForm />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;