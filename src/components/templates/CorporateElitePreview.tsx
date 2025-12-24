import { Calculator, Shield, TrendingUp, Users, FileText, Building2, CheckCircle, Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { CorporateEliteForm } from '../forms/CorporateEliteForm';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

export function CorporateElitePreview() {
  const services = [
    {
      title: 'Plan Emprendedor',
      price: '$50 / mes (incluye IVA)',
      items: [
        'Declaraciones del IVA',
        'Declaración del ATS',
        'Impuesto a la Renta (anual)',
        'Contabilidad de hasta 50 asientos contables por mes'
      ],
      icon: '🚀',
      color: 'from-pink-50 to-pink-100',
      recommended: false
    },
    {
      title: 'Plan Emprendedor Plus',
      price: '$75 / mes (incluye IVA)',
      items: [
        'Declaraciones del IVA',
        'Declaración del ATS',
        'Impuesto a la Renta (anual)',
        'Estados Financieros (Supercias)',
        'Contabilidad de hasta 100 asientos contables por mes',
        'Ideal para empresas SAS nuevas.'
      ],
      icon: '⭐',
      color: 'from-green-50 to-green-100',
      recommended: true
    },
    {
      title: 'Plan Premium',
      price: '$150 / mes (incluye IVA)',
      items: [
        'Declaraciones del IVA',
        'Declaración del ATS',
        'Impuesto a la Renta (anual)',
        'Estados Financieros (Supercias)',
        'Contabilidad de hasta 250 asientos contables por mes',
        'IESS y Ministerio de Trabajo (SUT)',
        'Facturación Electrónica',
        'Ideal para microempresas SAS.'
      ],
      icon: '💼',
      color: 'from-blue-50 to-blue-100',
      recommended: false
    },
    {
      title: 'Plan Experto',
      price: '$250 / mes (incluye IVA)',
      items: [
        'Declaraciones del IVA',
        'Declaración del ATS',
        'Impuesto a la Renta (anual)',
        'Contabilidad de hasta 800 Facturas mensuales',
        'Presentación Estados financieros (Supercias)',
        'IESS y Ministerio de Trabajo (SUT)',
        'Sistema de Facturación Electrónica',
        '1 Firma electrónica Empresa'
      ],
      icon: '🏆',
      color: 'from-purple-50 to-purple-100',
      recommended: false
    },
    {
      title: 'Plan Empresarial',
      price: 'Bajo Cotización previa',
      items: [
        'Declaraciones del IVA',
        'Declaración del ATS',
        'Impuesto a la Renta (anual)',
        'Contabilidad mensual',
        'Presentación Estados financieros (Supercias)',
        'Sistema de Facturación Electrónica',
        'Firmas Electrónicas de Empresa'
      ],
      icon: '🏢',
      color: 'from-cyan-50 to-cyan-100',
      recommended: false
    }
  ];

  const clients = [
    { 
      name: 'GlobalTech Solutions', 
      image: 'https://images.unsplash.com/photo-1760138270903-d95903188730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBsb2dvJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzY2NDIwMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Corporación Andina', 
      image: 'https://images.unsplash.com/photo-1762230825060-9e3b38e389f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwYnVpbGRpbmclMjBvZmZpY2V8ZW58MXx8fHwxNzY2MzcyOTk3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Innovatech Systems', 
      image: 'https://images.unsplash.com/photo-1692372374563-9ab54f303b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMGxvZ298ZW58MXx8fHwxNzY2NDEyNzE1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Grupo Financiero del Pacífico', 
      image: 'https://images.unsplash.com/photo-1761423305403-5cf20f979cdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBzZXJ2aWNlcyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2NjQyMDI1M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Arquitectura Moderna S.A.', 
      image: 'https://images.unsplash.com/photo-1672152567751-71ea0298e821?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBjb21wYW55fGVufDF8fHx8MTc2NjQyMDI1M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Retail Express Ecuador', 
      image: 'https://images.unsplash.com/photo-1736279206455-afb3b27b44d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzdG9yZSUyMGJyYW5kfGVufDF8fHx8MTc2NjQyMDI1NHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Restaurante El Buen Sabor', 
      image: 'https://images.unsplash.com/photo-1485182708500-e8f1f318ba72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzY2NDIwMjU3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Consultoría Estratégica Plus', 
      image: 'https://images.unsplash.com/photo-1551135049-8a33b5883817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdWx0aW5nJTIwZmlybXxlbnwxfHx8fDE3NjY0MjAyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Seguros Confianza Total', 
      image: 'https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1cmFuY2UlMjBjb21wYW55fGVufDF8fHx8MTc2NjQyMDI1N3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Industrias ProManufactura', 
      image: 'https://images.unsplash.com/photo-1647427060118-4911c9821b82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW51ZmFjdHVyaW5nJTIwaW5kdXN0cnl8ZW58MXx8fHwxNzY2Mzc3Njg3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Marketing Digital 360', 
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBhZ2VuY3l8ZW58MXx8fHwxNzY2NDIwMjU4fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Constructora del Valle', 
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBjb21wYW55fGVufDF8fHx8MTc2NjQyMDI1OHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeServiceView, setActiveServiceView] = useState<'planes' | 'individuales'>('planes');

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>
              
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#inicio" className="text-gray-600 hover:text-pink-600 transition-colors">Inicio</a>
              <a href="#servicios" className="text-gray-600 hover:text-pink-600 transition-colors">Servicios</a>
              <a href="#nosotros" className="text-gray-600 hover:text-pink-600 transition-colors">Nosotros</a>
              <a href="#contacto" className="px-6 py-2 text-gray-900 rounded-full hover:bg-gray-100 transition-all">
                Contacto
              </a>
              <a href="tel:+593999999999" className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:from-green-600 hover:to-green-700 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Llamar
              </a>
              
            </nav>
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
        <div
          className={`md:hidden ${
            isMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <nav className="flex flex-col items-center gap-6 py-4">
            <a href="#inicio" className="text-gray-600 hover:text-pink-600 transition-colors">Inicio</a>
            <a href="#servicios" className="text-gray-600 hover:text-pink-600 transition-colors">Servicios</a>
            <a href="#nosotros" className="text-gray-600 hover:text-pink-600 transition-colors">Nosotros</a>
            <a href="tel:+593999999999" className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:from-green-600 hover:to-green-700 transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Llamar
            </a>
            <a href="#contacto" className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full hover:from-pink-600 hover:to-pink-700 transition-all">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        {/* Video Background */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://confia.com.ec/wp-content/uploads/2023/04/like.mp4" type="video/mp4" />
        </video>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Solicita un contador para tu <span className="text-pink-400">S.A.S.</span>
              </h1>
              <p className="text-lg text-gray-100 mb-6">
                Conectamos empresas con contadores públicos certificados. Asesoría profesional, transparente y confiable.
              </p>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Shield className="w-6 h-6 text-pink-600" />
                  </div>
                  <span className="text-sm text-white">+500 Empresas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Users className="w-6 h-6 text-pink-600" />
                  </div>
                  <span className="text-sm text-white">Expertos Certificados</span>
                </div>
              </div>
              {/* Trust badges */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-gray-600">Certificados</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-gray-600">Seguros</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-gray-600">Confiables</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <CorporateEliteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-semibold mb-4">
              Servicios más solicitados
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Planes contables adaptados para tu empresa
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
              Especialistas integrales en mantenerte en orden con tus obligaciones al día para el crecimiento de tu empresa
            </p>
            
            {/* Toggle Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setActiveServiceView('planes')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeServiceView === 'planes'
                    ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Planes Integrales
              </button>
              <button
                onClick={() => setActiveServiceView('individuales')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeServiceView === 'individuales'
                    ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Paquetes Individuales
              </button>
            </div>
          </div>

          {/* Planes Integrales View */}
          {activeServiceView === 'planes' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className={`bg-gradient-to-br ${service.color} rounded-2xl p-6 hover:shadow-xl transition-all border-2 relative ${
                    service.recommended ? 'border-pink-500 shadow-lg' : 'border-gray-200'
                  }`}
                >
                  {service.recommended && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-md">
                        RECOMENDADO
                      </span>
                    </div>
                  )}
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-pink-600">{service.price}</p>
                  </div>
                  <ul className="space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-pink-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Paquetes Individuales View */}
          {activeServiceView === 'individuales' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 border-2 border-pink-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Servicios Individuales</h3>
                <p className="text-gray-600 text-center mb-8">
                  Solicita nuestros servicios contables de forma individual, si requieres un servicio personalizado, por favor escríbenos a <a href="mailto:info@yiska.ec" className="text-pink-600 font-semibold hover:underline">info@info.ec</a>
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Declaración del IVA</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Anexo Transaccional Simplificado (ATS)</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Declaración Patente Municipal 1er año SAS</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Impuesto a la Renta</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Anexo de Gastos Personales</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Trámite Inicial Devolución IVA Adultos mayores</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Presentación de Balance de Situación Inicial (Supercias)</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Presentación de Estados Financieros anuales (Supercias)</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Empresas SAS BIC 30% de descuento.</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-800">Contabilidad anual Empresas SAS (Asientos contables).</span>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <a 
                    href="mailto:info@yiska.ec"
                    className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold hover:from-pink-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    Contactar Asesor
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sobre Nosotros
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Somos una plataforma líder que conecta empresas con contadores públicos certificados de la más alta calidad. Con más de 10 años de experiencia en el sector, hemos ayudado a más de 500 empresas a mantener sus finanzas en orden.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Nuestro equipo está conformado por profesionales con experiencia en diferentes sectores económicos, lo que nos permite ofrecer asesoría personalizada y especializada según las necesidades de cada cliente.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Trabajamos con las últimas tecnologías y plataformas digitales para garantizar eficiencia, seguridad y transparencia en todos nuestros servicios.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1762427354051-a9bdb181ae3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhY2NvdW50aW5nJTIwb2ZmaWNlJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzY2NDIwNzY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Servicios Contables Profesionales"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Principales Clientes
            </h2>
            <p className="text-gray-600">Confían en nosotros más de 500 empresas en todo el país</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {clients.map((client, index) => (
              <div 
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center hover:border-pink-300 hover:shadow-lg transition-all group"
              >
                <div className="w-20 h-20 mb-3 overflow-hidden rounded-lg group-hover:scale-110 transition-transform">
                  <ImageWithFallback
                    src={client.image}
                    alt={client.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-gray-700 font-medium text-center">{client.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-16 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contáctanos</h2>
            <p className="text-gray-600">Estamos aquí para ayudarte. Comunícate con nosotros</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Telfono</h4>
                    <p className="text-gray-600">+593 99 999 9999</p>
                    <p className="text-gray-600">+593 2 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">info@mirasociada.com</p>
                    <p className="text-gray-600">contacto@mirasociada.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Dirección</h4>
                    <p className="text-gray-600">Av. 12 de Octubre N24-593</p>
                    <p className="text-gray-600">Quito, Ecuador</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Horario de Atención</h4>
                    <p className="text-gray-600">Lunes - Viernes: 8:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Sábados: 9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Síguenos en Redes Sociales</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors" aria-label="Facebook">
                    <Facebook className="w-5 h-5 text-pink-600" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors" aria-label="Instagram">
                    <Instagram className="w-5 h-5 text-pink-600" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5 text-pink-600" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors" aria-label="WhatsApp">
                    <MessageCircle className="w-5 h-5 text-pink-600" />
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.797776944!2d-78.48771842507947!3d-0.1806532353203773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a1089f0cfad%3A0x7ec5f2cbcb47bc6!2sAv.%2012%20de%20Octubre%2C%20Quito%20170143%2C%20Ecuador!5e0!3m2!1sen!2sus!4v1703087234567!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Mirasociada"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Servicios</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Contabilidad Empresarial</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Declaraciones Tributarias</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Auditorías</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Tipos contables</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Persona Natural</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Empresas</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Sociedades</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Redes sociales</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Instagram</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: info@mirasociada.com</li>
                <li>Tel: +57 300 123 4567</li>
                <li>Bogotá, Colombia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Mirasociada. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/593999999999?text=Hola,%20necesito%20información%20sobre%20sus%20servicios%20contables"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110 group"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute right-16 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          ¿Necesitas ayuda?
        </span>
      </a>
    </div>
  );
}

export default CorporateElitePreview;