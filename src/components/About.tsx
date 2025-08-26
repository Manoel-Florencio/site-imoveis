import React from 'react';
import { Award, Shield, Users, ArrowRight } from 'lucide-react';

const About = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Sobre a <span className="text-yellow-500">ImobiliariaX</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Há mais de <strong className="text-blue-900">15 anos</strong> no mercado, 
              conectamos pessoas ao imóvel ideal. Trabalhamos com ética, transparência 
              e segurança em todas as transações.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4">
                <Award className="h-12 w-12 text-yellow-500 mx-auto mb-2" />
                <h3 className="font-semibold text-blue-900">Excelência</h3>
                <p className="text-sm text-gray-600">Prêmio Melhor Imobiliária 2023</p>
              </div>
              <div className="text-center p-4">
                <Shield className="h-12 w-12 text-yellow-500 mx-auto mb-2" />
                <h3 className="font-semibold text-blue-900">Segurança</h3>
                <p className="text-sm text-gray-600">100% das transações protegidas</p>
              </div>
              <div className="text-center p-4">
                <Users className="h-12 w-12 text-yellow-500 mx-auto mb-2" />
                <h3 className="font-semibold text-blue-900">Equipe</h3>
                <p className="text-sm text-gray-600">Especialistas certificados</p>
              </div>
            </div>
            
            <button 
              onClick={() => scrollToSection('contato')}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center"
            >
              Conheça Mais Sobre Nós
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Equipe ImobiliariaX"
              className="rounded-lg shadow-lg w-full"
            />
            <div className="absolute inset-0 bg-blue-900/20 rounded-lg"></div>
            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-lg shadow-lg">
              <h4 className="font-semibold text-blue-900 mb-1">Nossa Missão</h4>
              <p className="text-sm text-gray-600">Realizar sonhos através do imóvel perfeito</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;