import React, { useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: "A imobiliária cobra taxa para encontrar o imóvel?",
      answer: "Não cobramos taxa para buscar imóveis. Cobramos apenas a intermediação legal no fechamento do negócio, conforme regulamentação do CRECI."
    },
    {
      question: "Vocês trabalham com financiamento?",
      answer: "Sim! Temos parcerias com os principais bancos e auxiliamos em todo o processo de financiamento, desde a pré-aprovação até a assinatura do contrato."
    },
    {
      question: "Os imóveis estão disponíveis para visitas?",
      answer: "Sim, todos os imóveis anunciados estão disponíveis para visita. Agende pelo WhatsApp e organizamos o melhor horário para você."
    },
    {
      question: "Como funciona o processo de compra?",
      answer: "Após escolher o imóvel, verificamos documentação, negociamos preço, auxiliamos no financiamento (se necessário) e acompanhamos até a escritura."
    },
    {
      question: "Vocês trabalham com imóveis comerciais?",
      answer: "Sim, temos uma carteira completa de imóveis comerciais: salas, lojas, galpões e terrenos para diversos tipos de negócio."
    },
    {
      question: "Qual é o prazo médio para encontrar um imóvel?",
      answer: "Em média, nossos clientes encontram o imóvel ideal em 15 a 30 dias. Depende do perfil específico e disponibilidade no mercado."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-blue-900 pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <Minus className="h-5 w-5 text-blue-900 flex-shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 text-blue-900 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => scrollToSection('contato')}
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto"
            >
              Ainda tem dúvidas? Fale conosco
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;