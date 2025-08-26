import React from 'react';
import { Gift, ArrowRight, Bell } from 'lucide-react';

const SpecialOffer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-800"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/20 rounded-full -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-500/20 rounded-full translate-y-24 -translate-x-24"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-500 rounded-full mb-6">
            <Gift className="h-10 w-10 text-blue-900" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Receba as Melhores Oportunidades
            <span className="block text-yellow-400">Antes de Todo Mundo</span>
          </h2>
          
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Cadastre-se e receba imóveis exclusivos e promoções 
            direto no seu WhatsApp antes que sejam divulgados publicamente.
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <Bell className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Alertas Personalizados</h3>
              <p className="text-blue-100">Receba apenas imóveis que combinam com seu perfil</p>
            </div>
            <div className="text-center">
              <Gift className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Ofertas Exclusivas</h3>
              <p className="text-blue-100">Descontos especiais para cadastrados</p>
            </div>
            <div className="text-center">
              <ArrowRight className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Acesso Prioritário</h3>
              <p className="text-blue-100">Veja os imóveis antes da concorrência</p>
            </div>
          </div>
          
          <div className="text-center">
            <button 
              onClick={() => scrollToSection('formulario')}
              className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-lg text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto"
            >
              Quero Receber Oportunidades
              <ArrowRight className="ml-3 h-6 w-6" />
            </button>
            <p className="text-blue-100 text-sm mt-4">
              ⚡ Cadastro 100% gratuito • Cancele quando quiser
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;