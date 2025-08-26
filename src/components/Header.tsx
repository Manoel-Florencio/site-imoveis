import React, { useState, useEffect } from 'react';
import { Home, Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Home className={`h-8 w-8 ${isScrolled ? 'text-blue-900' : 'text-white'}`} />
            <span className={`text-xl font-bold ${isScrolled ? 'text-blue-900' : 'text-white'}`}>
              ImobiliariaX
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('imoveis')}
              className={`hover:text-yellow-500 transition-colors ${isScrolled ? 'text-blue-900' : 'text-white'}`}
            >
              Imóveis
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className={`hover:text-yellow-500 transition-colors ${isScrolled ? 'text-blue-900' : 'text-white'}`}
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className={`hover:text-yellow-500 transition-colors ${isScrolled ? 'text-blue-900' : 'text-white'}`}
            >
              Contato
            </button>
            <button 
              onClick={() => scrollToSection('formulario')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Encontre Seu Imóvel Agora
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-blue-900' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 bg-white rounded-lg shadow-lg p-4">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => scrollToSection('imoveis')}
                className="text-blue-900 hover:text-yellow-500 text-left py-2"
              >
                Imóveis
              </button>
              <button 
                onClick={() => scrollToSection('sobre')}
                className="text-blue-900 hover:text-yellow-500 text-left py-2"
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="text-blue-900 hover:text-yellow-500 text-left py-2"
              >
                Contato
              </button>
              <button 
                onClick={() => scrollToSection('formulario')}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Encontre Seu Imóvel Agora
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;