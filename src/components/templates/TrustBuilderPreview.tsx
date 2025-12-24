import { Phone, Mail, MapPin, Shield, CheckCircle, FileCheck, Users, Briefcase, ClipboardCheck, TrendingUp, Award, BarChart3, FileSearch, Building2, Calculator, Target, Calendar, FileText, Building, UserCheck, Landmark } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useEffect, useState } from 'react';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

export function TrustBuilderPreview() {
  const [activeService, setActiveService] = useState(0);
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.5,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-service-index') || '0');
          setActiveService(index);
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    const serviceBlocks = document.querySelectorAll('.service-block');
    serviceBlocks.forEach(block => observer.observe(block));

    return () => {
      serviceBlocks.forEach(block => observer.unobserve(block));
    };
  }, []);

  const services = [
    {
      icon: FileCheck,
      title: 'Auditoría Financiera',
      description: 'Examen independiente de estados financieros bajo NIIF',
      features: ['Auditoría NIIF', 'Estados Financieros', 'Opinión Independiente']
    },
    {
      icon: Shield,
      title: 'Auditoría Interna',
      description: 'Evaluación de controles internos y gestión de riesgos',
      features: ['Controles Internos', 'Gestión de Riesgos', 'Gobierno Corporativo']
    },
    {
      icon: ClipboardCheck,
      title: 'Compliance',
      description: 'Verificación de cumplimiento normativo',
      features: ['Compliance Corporativo', 'Due Diligence', 'Prevención Fraude']
    },
    {
      icon: FileSearch,
      title: 'Auditoría Forense',
      description: 'Investigación de fraudes y malversaciones',
      features: ['Detección Fraudes', 'Investigaciones', 'Peritaje Judicial']
    },
    {
      icon: BarChart3,
      title: 'Auditoría Operacional',
      description: 'Evaluación de eficiencia y eficacia operativa',
      features: ['Eficiencia Operativa', 'Optimización', 'Reducción Costos']
    },
    {
      icon: Calculator,
      title: 'Consultoría Tributaria',
      description: 'Asesoría especializada en temas fiscales',
      features: ['Planificación Fiscal', 'Optimización', 'Cumplimiento']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Fondo Azul Oscuro */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="border-b border-blue-700 py-2">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">
                  <Phone size={14} />
                  +593 2 555 8888
                </span>
                <span className="flex items-center gap-2">
                  <Mail size={14} />
                  info@trustbuilder.ec
                </span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <Shield size={14} />
                <span className="text-xs">Certificados IFAC | Registro Superintendencia</span>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="flex items-center justify-between p-[0px]">
            <div className="flex items-center gap-3">
              <div className="w-50 h-32 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img
                  src={logoSri}
                  alt="SRi Logo"
                  className="w-full h-full object-contain"
                />
              </div>
             
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#inicio" className="hover:text-blue-300 transition-colors">Inicio</a>
              <a href="#servicios" className="hover:text-blue-300 transition-colors">Servicios</a>
              <a href="#nosotros" className="hover:text-blue-300 transition-colors">Nosotros</a>
              <a href="#contacto" className="hover:text-blue-300 transition-colors">Contacto</a>
              <button className="px-6 py-2 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all">
                Solicitar Auditoría
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Fondo Azul con Imagen */}
      <section id="inicio" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/95 to-blue-900/60 z-10"></div>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBvZmZpY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc2NjQwMTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Equipo profesional"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-5 z-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        {/* WhatsApp Floating Button */}
        <a 
          href="https://wa.me/593999999999" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all hover:scale-110"
        >
          <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>

        <div className="relative container mx-auto px-[16px] lg:py-28 z-20 py-[80px]">
          <div className="max-w-3xl">
            {/* Badge "100% ONLINE" */}
            
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Confianza a través de
              <span className="block text-green-400 mt-2">
                Transparencia Total
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
              Servicios de auditoría y consultoría con los más altos estándares internacionales. 
              Protegemos tus intereses con independencia e integridad profesional.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button className="px-10 py-5 bg-green-500 text-white rounded-lg font-bold shadow-2xl hover:bg-green-600 transition-all hover:scale-105 text-lg">
                SOLICITAR COTIZACIÓN
              </button>
              <button className="px-10 py-5 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all text-lg">
                Conocer Servicios
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-10 border-t-2 border-blue-700/50">
              <div>
                <div className="text-5xl lg:text-6xl font-bold text-green-400 mb-2">650+</div>
                <div className="text-sm lg:text-base text-blue-200">Auditorías Realizadas</div>
              </div>
              <div>
                <div className="text-5xl lg:text-6xl font-bold text-green-400 mb-2">12+</div>
                <div className="text-sm lg:text-base text-blue-200">Años de Experiencia</div>
              </div>
              <div>
                <div className="text-5xl lg:text-6xl font-bold text-green-400 mb-2">100%</div>
                <div className="text-sm lg:text-base text-blue-200">Independencia Total</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Carousel Section - Logos */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-2">
              Confían en Nosotros
            </p>
            <h3 className="text-2xl font-bold text-gray-800">
              Instituciones y Empresas que Auditamos
            </h3>
          </div>

          {/* Infinite Scroll Animation */}
          <div className="relative overflow-hidden">
            <div className="flex gap-12 items-center animate-scroll">
              {/* First Set */}
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Building2 className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">IESS</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Shield className="w-16 h-16 text-blue-700 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Ministerio del Trabajo</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Calculator className="w-16 h-16 text-blue-800 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">SRI</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Target className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Superintendencia</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Building2 className="w-16 h-16 text-blue-700 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Quito Turismo</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Briefcase className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Municipio Quito</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Shield className="w-16 h-16 text-blue-800 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Ministerio del Interior</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Award className="w-16 h-16 text-blue-700 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Ministerio de Salud</span>
                </div>
              </div>

              {/* Duplicate Set for Infinite Effect */}
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Building2 className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">IESS</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Shield className="w-16 h-16 text-blue-700 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Ministerio del Trabajo</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Calculator className="w-16 h-16 text-blue-800 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">SRI</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Target className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Superintendencia</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Building2 className="w-16 h-16 text-blue-700 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Quito Turismo</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Briefcase className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Municipio Quito</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Shield className="w-16 h-16 text-blue-800 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Ministerio del Interior</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                <div className="text-center">
                  <Award className="w-16 h-16 text-blue-700 mx-auto mb-1" />
                  <span className="text-xs font-bold text-gray-600">Ministerio de Salud</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Animation Styles */}
        <style>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>

      {/* Experience Areas Section - Fondo Azul Claro */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto bg-white/40 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-blue-100">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-block px-4 py-2 bg-white border-2 border-blue-900 rounded-full text-xs font-bold text-blue-900 mb-6">
                  ESCRÍBENOS AHORA
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-8 leading-tight">
                  experiencia en varias<br />
                  áreas e industrias
                </h2>
                
                <p className="text-base text-blue-800 leading-relaxed">
                  No solo nos adelantamos a tus necesidades fiscales y simplificamos 
                  el proceso de creación de SAS, sino que también refinamos tu 
                  estrategia tributaria para una optimización máxima. Ofrecemos una 
                  suite de servicios personalizados, incluidas alertas proactivas y un 
                  calendario fiscal diseñado a medida, garantizando que tu negocio no 
                  solo cumpla, sino que tengas la información necesaria para tomar 
                  decisiones financieras.
                </p>
              </div>

              {/* Right Content - List with Icons - Animated */}
              <div className="relative h-96 overflow-hidden">
                {/* Gradient Mask at Top */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/80 via-white/40 to-transparent z-10 pointer-events-none"></div>
                
                {/* Scrolling Content */}
                <div className="animate-scroll-vertical space-y-6">
                  {/* First Set */}
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Freelancers</span>
                    <span className="text-3xl">🧑‍💼</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>SAS Ecuador</span>
                    <span className="text-3xl">🚀</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>PYMES</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Exportación</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Comercial</span>
                    <span className="text-3xl">🏪</span>
                  </div>
                  
                  {/* Second Set - Duplicate for Infinite Effect */}
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Freelancers</span>
                    <span className="text-3xl">🧑‍💼</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>SAS Ecuador</span>
                    <span className="text-3xl">🚀</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>PYMES</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Exportación</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Comercial</span>
                    <span className="text-3xl">🏪</span>
                  </div>

                  {/* Third Set - Additional Duplicate */}
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Freelancers</span>
                    <span className="text-3xl">🧑‍💼</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>SAS Ecuador</span>
                    <span className="text-3xl">🚀</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>PYMES</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Exportaci��n</span>
                  </div>
                  <div className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                    <span>Comercial</span>
                    <span className="text-3xl">🏪</span>
                  </div>
                </div>
                
                {/* Bottom Fade Out */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/60 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section - Nosotros */}
      <section id="nosotros" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-green-500 text-white rounded-full text-sm font-semibold mb-4">
              Quiénes Somos
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Más de 12 Años de Excelencia Profesional
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Somos una firma de auditoría y consultoría comprometida con la transparencia, 
              la independencia y los más altos estándares de calidad profesional.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left - Mission & Vision */}
            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Nuestra Misión</h3>
                    <p className="text-blue-100 leading-relaxed">
                      Proporcionar servicios de auditoría y consultoría de clase mundial, 
                      garantizando la confianza de nuestros clientes mediante independencia, 
                      integridad y excelencia profesional.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Nuestra Visión</h3>
                    <p className="text-blue-100 leading-relaxed">
                      Ser reconocidos como la firma de auditoría líder en Ecuador, 
                      destacando por nuestra innovación, compromiso con la calidad y 
                      contribución al desarrollo empresarial del país.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Values */}
            <div>
              <h3 className="text-3xl font-bold mb-8 text-center lg:text-left">Nuestros Valores</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <Shield className="w-10 h-10 text-green-400 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Independencia</h4>
                  <p className="text-sm text-blue-100">Objetividad total en cada auditoría</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <UserCheck className="w-10 h-10 text-green-400 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Integridad</h4>
                  <p className="text-sm text-blue-100">Honestidad en todas nuestras acciones</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <TrendingUp className="w-10 h-10 text-green-400 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Excelencia</h4>
                  <p className="text-sm text-blue-100">Calidad superior en cada servicio</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                  <Users className="w-10 h-10 text-green-400 mb-4" />
                  <h4 className="font-bold text-lg mb-2">Compromiso</h4>
                  <p className="text-sm text-blue-100">Dedicación con nuestros clientes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-8 bg-white/10 backdrop-blur-sm rounded-2xl px-12 py-8 border border-white/20">
              <div className="flex items-center gap-3">
                <Landmark className="w-8 h-8 text-green-400" />
                <span className="font-semibold">Certificación IFAC</span>
              </div>
              <div className="flex items-center gap-3">
                <Building className="w-8 h-8 text-green-400" />
                <span className="font-semibold">Registro Superintendencia</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-green-400" />
                <span className="font-semibold">ISO 9001:2015</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Fondo Blanco */}
      <section id="servicios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Nuestros Servicios
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Servicios Profesionales Integrales
            </h2>
            <p className="text-lg text-gray-600">
              Soluciones completas para el crecimiento de tu negocio
            </p>
          </div>

          {/* Sticky Scroll Layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Sticky Images */}
            <div className="lg:sticky lg:top-24 h-[500px]">
              <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl">
                {/* Image 1 - CONTABILIDAD */}
                <div className={`absolute inset-0 transition-opacity duration-700 ${activeService === 0 ? 'opacity-100' : 'opacity-0'}`}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1762427354051-a9bdb181ae3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwb2ZmaWNlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NjM5NjgxNHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Contabilidad"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-transparent"></div>
                </div>

                {/* Image 2 - SOCIETARIO */}
                <div className={`absolute inset-0 transition-opacity duration-700 ${activeService === 1 ? 'opacity-100' : 'opacity-0'}`}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1764106813759-9ef7bf42a0af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGxlZ2FsJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc2NjQxMjMyNnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Societario"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-green-900/40 to-transparent"></div>
                </div>

                {/* Image 3 - IMPUESTOS */}
                <div className={`absolute inset-0 transition-opacity duration-700 ${activeService === 2 ? 'opacity-100' : 'opacity-0'}`}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1762152212840-3ec91c031d52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBwbGFubmluZyUyMGZpbmFuY2lhbHxlbnwxfHx8fDE3NjY0MjQyMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Impuestos"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 to-transparent"></div>
                </div>

                {/* Image 4 - PERMISOS */}
                <div className={`absolute inset-0 transition-opacity duration-700 ${activeService === 3 ? 'opacity-100' : 'opacity-0'}`}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1631540700410-dd61be60e395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlcm1pdHMlMjBsaWNlbnNlfGVufDF8fHx8MTc2NjQyNDIwNnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Permisos"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-900/40 to-transparent"></div>
                </div>

                {/* Image 5 - NÓMINA */}
                <div className={`absolute inset-0 transition-opacity duration-700 ${activeService === 4 ? 'opacity-100' : 'opacity-0'}`}>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1596248675029-bd9b0c7dc479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXlyb2xsJTIwc2FsYXJ5JTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NjY0MjQyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Nómina"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Right Column - Scrolling Content */}
            <div className="space-y-32">
              {/* Service 1 - CONTABILIDAD */}
              <div className="service-block space-y-6 min-h-[500px] flex flex-col justify-center" data-service-index="0">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-2xl text-2xl font-bold shadow-lg">
                  1
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-blue-900">
                  CONTABILIDAD
                </h3>
                <p className="text-xl text-blue-700 font-semibold">
                  Outsourcing contable 100% online
                </p>
                <p className="text-gray-700 leading-relaxed">
                  En ZEUS Contabilidad, simplificamos la gestión fiscal y contable para startups, pymes y profesionales independientes. Nuestros servicios abarcan desde la administración de tus cuentas y nómina hasta la preparación de informes financieros y la declaración de impuestos.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Al trabajar con nosotros, obtienes una serie de beneficios clave: reducci��n de costos, asesoría personalizada y un impulso en la competitividad de tu negocio. Nos encargamos de todos los aspectos fiscales, permitiendo que te enfoques en lo que realmente importa: el crecimiento de tu negocio.
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                  Más información
                </button>
              </div>

              {/* Service 2 - SOCIETARIO */}
              <div className="service-block space-y-6 min-h-[500px] flex flex-col justify-center" data-service-index="1">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-2xl text-2xl font-bold shadow-lg">
                  2
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-blue-900">
                  SOCIETARIO
                </h3>
                <p className="text-xl text-blue-700 font-semibold">
                  Constitución de empresas SAS en Ecuador
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Este servicio es tu puerta de entrada para convertir una idea de negocio en realidad. Facilitamos el proceso de constitución de empresas SAS en Ecuador, brindándote no solo el marco legal necesario para operar con confianza, sino también el soporte y la orientación para que tu emprendimiento despegue con el pie derecho. Empieza tu aventura empresarial con nosotros y dale vida a tu visión de negocio.
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                  Más información
                </button>
              </div>

              {/* Service 3 - IMPUESTOS */}
              <div className="service-block space-y-6 min-h-[500px] flex flex-col justify-center" data-service-index="2">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 text-white rounded-2xl text-2xl font-bold shadow-lg">
                  3
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-blue-900">
                  IMPUESTOS
                </h3>
                <p className="text-xl text-blue-700 font-semibold">
                  Declaración y planificación de impuestos
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Enfrentar los desafíos tributarios es esencial para el crecimiento de tu negocio. En ZEUS Contabilidad, ofrecemos servicios especializados en asesoría y planificación fiscal diseñados para minimizar tu carga tributaria, permitiendo que tu empresa crezca con solidez. Nuestro equipo de contadores públicos, expertos en la normativa fiscal ecuatoriana, está preparado para manejar cualquier contingencia contable o tributaria, asegurando el flujo ininterrumpido de tus operaciones.
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                  Más información
                </button>
              </div>

              {/* Service 4 - PERMISOS */}
              <div className="service-block space-y-6 min-h-[500px] flex flex-col justify-center" data-service-index="3">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 text-white rounded-2xl text-2xl font-bold shadow-lg">
                  4
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-blue-900">
                  PERMISOS
                </h3>
                <p className="text-xl text-blue-700 font-semibold">
                  Permisos de funcionamiento
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Facilitamos la tramitación de permisos de funcionamiento para tu negocio en Quito. Con nosotros, gestionarás eficientemente la obtención de la patente municipal, LUAE, permisos de ARCSA, ambientales, y más, evitando las complicaciones y el tiempo perdido en trámites burocráticos.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Nuestro equipo experto se encarga de todo el proceso, garantizando que tu negocio opere en plena conformidad con las regulaciones locales.
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                  Más información
                </button>
              </div>

              {/* Service 5 - NÓMINA */}
              <div className="service-block space-y-6 min-h-[500px] flex flex-col justify-center" data-service-index="4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-2xl text-2xl font-bold shadow-lg">
                  5
                </div>
                <h3 className="text-4xl lg:text-5xl font-bold text-blue-900">
                  Nómina
                </h3>
                <p className="text-xl text-blue-700 font-semibold">
                  Outsourcing de nómina
                </p>
                <p className="text-gray-700 leading-relaxed">
                  En ZEUS Contabilidad, entendemos que la administración efectiva de la nómina es crucial para el éxito de tu negocio. Por eso, ofrecemos un servicio de outsourcing de nómina que no solo optimiza tus procesos y asegura el cumplimiento normativo, sino que también permite a tu equipo centrarse en las actividades esenciales de tu empresa, aumentando así la productividad y eficiencia general.
                </p>
                <button className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                  Más información
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CSS Animations */}
        <style>{`
          .service-block {
            opacity: 0;
            transform: translateY(60px);
            transition: opacity 0.8s ease-out, transform 0.8s ease-out;
          }

          .service-block.in-view {
            opacity: 1;
            transform: translateY(0);
          }

          .service-block img {
            transition: transform 0.8s ease-out;
          }

          .service-block.in-view img {
            transform: scale(1.05);
          }
        `}</style>
      </section>

      {/* What We Do Section - Obligaciones Tributarias Accordion */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <p className="text-lg text-blue-600 mb-4">¿Qué hacemos?</p>
            <h2 className="text-3xl lg:text-4xl text-blue-900 leading-relaxed">
              <span className="font-bold">obligaciones tributarias, fiscales, legales</span>
              {' '}
              <span className="italic text-gray-500">de las empresas en Ecuador:</span>
            </h2>
          </div>

          {/* Accordion Items */}
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Accordion Item 1 - SRI */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 0 ? null : 0)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Servicio de Rentas Internas (SRI)</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 0 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 0 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* MENSUALMENTE */}
                    <div>
                      <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        MENSUALMENTE:
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Declaración de Impuesto al Valor Agregado (Formulario 104)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Declaración de Retenciones en la Fuente (Formulario 103)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Anexo Transaccional Simplificado (ATS)</span>
                        </li>
                      </ul>
                    </div>

                    {/* ANUALMENTE */}
                    <div>
                      <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-600" />
                        ANUALMENTE:
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Declaración de Impuesto a la Renta (Formulario 101)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Actualización del RUC</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Anexo de Relación de Dependencia (RDEP)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Anexo de Accionistas, Participes, Socios, Miembros del Directorio y Administradores (APS)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Anexo de Dividendos</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Anticipo de Impuesto a la Renta</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Accordion Item 2 - IESS */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 1 ? null : 1)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Instituto Ecuatoriano de Seguridad Social (IESS)</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 1 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 1 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Avisos de entrada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Avisos de salida</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Avisos de variación de sueldos por extras</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Avisos de nuevos sueldos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Planillas de aportes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Planillas de ajuste</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Planillas de préstamos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Planillas de fondos de reserva</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordion Item 3 - Ministerio de Trabajo */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 2 ? null : 2)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Ministerio de Trabajo / SUT</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 2 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 2 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Formulario de utilidades</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Formulario décimo tercero</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Formulario décimo cuarto</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Contratos de trabajo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Legalización de actas de finiquito</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordion Item 4 - SuperCias */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 3 ? null : 3)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Superintendencia de Compañías (SuperCias)</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 3 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 3 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <h4 className="font-bold text-blue-900 mb-3">Presentación de Balances:</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Estado de Situación Financiera</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Estado de Resultados</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Estado de Cambios en el Patrimonio</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Estado de Flujos de Efectivo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Notas de Balance</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordion Item 5 - Otras Instituciones */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 4 ? null : 4)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Otras Instituciones</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 4 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 4 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Municipio de Quito</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>UAFE</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>ARCSA</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Ministerio del Interior</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Bomberos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Ministerio de Turismo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Ministerio del Ambiente</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Add fade-in animation */}
        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
        `}</style>
      </section>

      {/* Societario Section - SAS Ecuador */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <p className="text-lg text-blue-600 mb-4">Societario</p>
            <h2 className="text-3xl lg:text-4xl text-blue-900 leading-relaxed mb-6">
              <span className="font-bold">Emprende con agilidad y seguridad:</span>
              {' '}
              <span className="italic text-gray-500">tu empresa SAS en Ecuador</span>
              {' '}
              <span className="font-bold">¡en solo una semana!</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              En la era digital, iniciar tu propia empresa en Ecuador es más sencillo y rápido que nunca con ZEUS. 
              Nuestros expertos online especializados en la constitución de Sociedades por Acciones Simplificadas (SAS) 
              transforma el proceso tradicional, lleno de papeleo y tiempo de espera, en una experiencia fluida y eficiente. 
              Te ofrecemos la solución perfecta para lanzar tu negocio con confianza, asegurando el cumplimiento total desde el primer día.
            </p>
          </div>

          {/* Accordion Items */}
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Accordion Item 1 - Proceso 100% online */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 5 ? null : 5)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Proceso 100% online</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 5 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 5 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <p className="text-sm text-gray-700">
                    Todo el trámite se realiza de forma digital, sin necesidad de acudir a oficinas físicas. 
                    Completamos todo el proceso de constitución de tu empresa desde la comodidad de tu hogar u oficina, 
                    ahorrándote tiempo y simplificando cada paso del camino.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion Item 2 - Obtén tu firma electrónica */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 6 ? null : 6)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Obtén tu firma electrónica</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 6 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 6 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <p className="text-sm text-gray-700">
                    Te ayudamos a obtener tu firma electrónica para firmar documentos legales digitalmente. 
                    La firma electrónica es un requisito fundamental para la constitución de empresas en Ecuador 
                    y te permitirá realizar trámites oficiales de manera ágil y segura.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion Item 3 - Cotización y recepci��n de información */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 7 ? null : 7)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Cotización y recepción de información</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 7 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 7 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <p className="text-sm text-gray-700">
                    Recibe una cotización personalizada según las necesidades específicas de tu empresa. 
                    Te indicamos exactamente qué documentación necesitamos y te guiamos en el proceso de recopilación. 
                    Nuestro equipo te acompaña en cada paso para asegurar que toda la información esté completa y correcta.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion Item 4 - Elaboración de documentos e inscripción */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 8 ? null : 8)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Elaboración de documentos e inscripción</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 8 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 8 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <p className="text-sm text-gray-700">
                    Nos encargamos de preparar y presentar todos los documentos requeridos ante las autoridades competentes. 
                    Elaboramos el estatuto social, el acta de constitución y todos los formularios necesarios. 
                    Gestionamos la inscripción en la Superintendencia de Compañías y el Registro Mercantil.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion Item 5 - Importante */}
            <div className="border-b-2 border-blue-200">
              <button
                onClick={() => setExpandedAccordion(expandedAccordion === 9 ? null : 9)}
                className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-600">Importante</span>
                <span className="text-2xl text-gray-400 font-light">{expandedAccordion === 9 ? '−' : '+'}</span>
              </button>
              {expandedAccordion === 9 && (
                <div className="pb-6 px-4 animate-fadeIn">
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>El proceso de constitución de SAS es completamente legal y cumple con todas las normativas vigentes de la Superintendencia de Compañías del Ecuador.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Tu empresa estará lista para operar con total respaldo legal en aproximadamente una semana.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>Recibirás el RUC de tu empresa y podrás comenzar a facturar inmediatamente.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section - Fondo Gris Claro */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Certificaciones
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Avalados por Principales Autoridades
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { name: 'IFAC Member', icon: Award },
              { name: 'Superintendencia', icon: Shield },
              { name: 'ISO 19011', icon: CheckCircle },
              { name: 'NIIF Certified', icon: FileCheck }
            ].map((cert, idx) => (
              <div key={idx} className="bg-white border-2 border-blue-200 rounded-xl p-6 text-center hover:border-blue-500 hover:shadow-lg transition-all">
                <cert.icon className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 text-sm">{cert.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Fondo Blanco */}
      <section id="contacto" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Contáctanos
            </h2>
            <p className="text-lg text-gray-600">
              Estamos listos para atenderte
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Columna Izquierda - Información de Contacto */}
            <div className="space-y-6">
              {/* Teléfono */}
              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Teléfono</h4>
                  <p className="text-gray-600 text-sm">+593 2 555 8888</p>
                  <p className="text-gray-600 text-sm">+593 99 777 6666</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Email</h4>
                  <p className="text-gray-600 text-sm">info@trustbuilder.ec</p>
                  <p className="text-gray-600 text-sm">contacto@trustbuilder.ec</p>
                </div>
              </div>

              {/* Dirección */}
              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Dirección</h4>
                  <p className="text-gray-600 text-sm">Av. República 123</p>
                  <p className="text-gray-600 text-sm">Quito, Ecuador</p>
                </div>
              </div>

              {/* Redes Sociales */}
              <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                <h4 className="font-bold text-gray-900 mb-4">Síguenos en:</h4>
                <div className="flex items-center gap-4 flex-wrap">
                  {/* Facebook */}
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#0A66C2] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>

                  {/* Twitter/X */}
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                    aria-label="Twitter/X"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>

                  {/* WhatsApp */}
                  <a 
                    href="https://wa.me/593997776666" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                    aria-label="WhatsApp"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>

                  {/* YouTube */}
                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#FF0000] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                    aria-label="YouTube"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Columna Derecha - Mapa */}
            <div className="h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.791347939897!2d-78.48918668523655!3d-0.18024839978857654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a10a2de0c7b%3A0x6b8d0e6d0e6d0e6d!2sAv.%20Rep%C3%BAblica%2C%20Quito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1234567890123!5m2!1ses!2sec"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px', minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Fondo Azul Oscuro */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>
               
              </div>
              <p className="text-sm text-blue-200">
                Servicios profesionales de auditoría con estándares internacionales
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Servicios</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Auditoría Financiera</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auditoría Interna</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Certificaciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Metodología</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>+593 2 555 8888</li>
                <li>info@trustbuilder.ec</li>
                <li>Quito, Ecuador</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-700 pt-8 text-center">
            <p className="text-sm text-blue-200">
              &copy; 2024 Trust Builder. Todos los derechos reservados. | RUC: 1234567890001
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default TrustBuilderPreview;