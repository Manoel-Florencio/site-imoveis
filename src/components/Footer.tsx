import React from 'react';
import { Home, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contato" className="bg-blue-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Home className="h-8 w-8 text-yellow-500" />
              <span className="text-2xl font-bold">ImobiliariaX</span>
            </div>
            <p className="text-blue-100 leading-relaxed mb-6">
              Mais de 15 anos conectando pessoas aos seus imóveis ideais com segurança, transparência e excelência.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-800 p-2 rounded-full hover:bg-blue-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-blue-800 p-2 rounded-full hover:bg-blue-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-blue-800 p-2 rounded-full hover:bg-blue-700 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-6">Serviços</h3>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Venda de Imóveis</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Aluguel de Imóveis</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Avaliação Gratuita</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Consultoria Imobiliária</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Financiamento</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-6">Imóveis</h3>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Apartamentos</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Casas</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Coberturas</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Comerciais</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Terrenos</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-6">Contato</h3>
            <div className="space-y-4 text-blue-100">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-yellow-500" />
                <span>(11) 3000-0000</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-yellow-500" />
                <span>contato@imobiliariax.com.br</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-yellow-500 mt-1" />
                <span>Av. Paulista, 1000<br />São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>
        
        <hr className="border-blue-800 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-blue-100">
          <p>&copy; 2024 ImobiliariaX. Todos os direitos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-yellow-400 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">CRECI: 12345-SP</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;