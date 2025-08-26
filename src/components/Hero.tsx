import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'linear-gradient(rgba(31, 60, 136, 0.7), rgba(31, 60, 136, 0.7)), url("https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280")'
      }}
    >
      <div className="container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Encontre o Imóvel Perfeito<br />
          <span className="text-yellow-400">para Viver ou Investir</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          Casas, apartamentos e imóveis comerciais à venda e para aluguel em todo o Brasil.
        </p>
        
        <button 
          onClick={() => scrollToSection('formulario')}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto"
        >
          Quero Encontrar Meu Imóvel
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-yellow-400">500+</h3>
            <p className="text-lg">Imóveis Disponíveis</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-yellow-400">15+</h3>
            <p className="text-lg">Anos no Mercado</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-yellow-400">98%</h3>
            <p className="text-lg">Clientes Satisfeitos</p>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;