import React from 'react';
import { MapPin, Home, ArrowRight } from 'lucide-react';

const PropertyCatalog = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const properties = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
      location: "São Paulo, SP",
      type: "Venda",
      price: "R$ 850.000",
      title: "Apartamento Moderno"
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      location: "Rio de Janeiro, RJ",
      type: "Aluguel",
      price: "R$ 3.200/mês",
      title: "Casa com Vista"
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
      location: "Belo Horizonte, MG",
      type: "Venda",
      price: "R$ 650.000",
      title: "Cobertura Duplex"
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800",
      location: "Curitiba, PR",
      type: "Aluguel",
      price: "R$ 2.800/mês",
      title: "Casa Familiar"
    },
    {
      id: 5,
      image: "https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=800",
      location: "Porto Alegre, RS",
      type: "Venda",
      price: "R$ 750.000",
      title: "Loft Industrial"
    },
    {
      id: 6,
      image: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800",
      location: "Salvador, BA",
      type: "Aluguel",
      price: "R$ 4.200/mês",
      title: "Penthouse Luxo"
    }
  ];

  return (
    <section id="imoveis" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Imóveis em Destaque
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Seleção especial dos melhores imóveis disponíveis
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div 
              key={property.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold ${
                  property.type === 'Venda' 
                    ? 'bg-blue-900 text-white' 
                    : 'bg-yellow-500 text-blue-900'
                }`}>
                  {property.type}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-blue-900 mb-3">
                  {property.title}
                </h3>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    {property.price}
                  </span>
                  <Home className="h-5 w-5 text-gray-400" />
                </div>
                
                <button 
                  onClick={() => scrollToSection('formulario')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center"
                >
                  Quero Saber Mais
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyCatalog;