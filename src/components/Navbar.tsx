import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              LandingPage.ec
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection('features')}
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              Características
            </button>
            <button
              onClick={() => scrollToSection('templates')}
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              Plantillas
            </button>
            <Link
              to="/pricing"
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              Precios
            </Link>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              FAQ
            </button>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-teal-600 transition-colors">
              Iniciar Sesión
            </Link>
            <Link to="/register" className="px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all">
              Crear Gratis
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <a href="#features" className="text-gray-700 py-2">Características</a>
              <a href="#pricing" className="text-gray-700 py-2">Precios</a>
              <a href="#templates" className="text-gray-700 py-2">Plantillas</a>
              <a href="#faq" className="text-gray-700 py-2">FAQ</a>
              <Link to="/login" className="w-full px-4 py-2 text-gray-700 border border-gray-300 rounded-lg text-center">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="w-full px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg text-center">
                Crear Gratis
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}