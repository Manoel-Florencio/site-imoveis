import React from 'react';
import { Key, MapPin, Users, ArrowRight } from 'lucide-react';

const Benefits = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const benefits = [
    {
      icon: <Key className="h-12 w-12 text-blue-900" />,
      title: "Variedade de Imóveis",
      description: "Para todos os perfis e necessidades. Casas, apartamentos, comerciais e terrenos."
    },
    {
      icon: <MapPin className="h-12 w-12 text-blue-900" />,
      title: "Localizações Privilegiadas",
      description: "Imóveis nas melhores regiões com fácil acesso a transporte, escolas e comércio."
    },
    {
      icon: <Users className="h-12 w-12 text-blue-900" />,
      title: "Atendimento Personalizado",
      description: "Equipe especializada pronta para encontrar exatamente o que você procura."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Por que escolher a ImobiliariaX?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Mais de 15 anos conectando pessoas aos seus imóveis ideais
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group"
            >
              <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold text-blue-900 mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button 
            onClick={() => scrollToSection('imoveis')}
            className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto"
          >
            Ver Imóveis Disponíveis
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Benefits;