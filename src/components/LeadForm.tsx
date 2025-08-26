import React, { useState } from 'react';
import { User, Mail, Phone, Send, CheckCircle } from 'lucide-react';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você integraria com sua API ou serviço de email
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', whatsapp: '' });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <section id="formulario" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-50 p-12 rounded-lg">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-green-600 mb-4">
                Cadastro Realizado com Sucesso!
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                Em breve nossa equipe entrará em contato com as melhores oportunidades para você.
              </p>
              <p className="text-gray-500">
                Já pode fechar esta página e aguardar nosso contato!
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="formulario" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Encontre Seu Imóvel Ideal
            </h2>
            <p className="text-xl text-gray-600">
              Preencha seus dados e nossa equipe entrará em contato em até 24 horas
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-gray-50 p-8 rounded-lg shadow-lg">
            <div className="space-y-6">
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  required
                  className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                />
              </div>
              
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Seu melhor e-mail"
                  required
                  className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                />
              </div>
              
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="WhatsApp (11) 99999-9999"
                  required
                  className="w-full pl-10 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                />
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              Quero Encontrar Meu Imóvel
              <Send className="ml-3 h-6 w-6" />
            </button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              🔒 Seus dados estão seguros conosco • Não enviamos spam
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;