import { Phone, Mail, FileText, BarChart3, Calculator, Users, Building2, TrendingUp, FileCheck, Briefcase, HelpCircle, Send, MapPin, Clock, Home, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import personaIcon from 'figma:asset/e3eb006a26139d3bfc7b4f75f5dd31b3597f611f.png';
import empresasIcon from 'figma:asset/8c5665948baaa16c94c0619965087d4a147f6f9e.png';
import auditoriaIcon from 'figma:asset/7b3c6b6368a9e1f5af91351f750d8eae15307583.png';
import legalesIcon from 'figma:asset/1752777d5b03629391190a6c6f02b14758212591.png';
import devolucionIcon from 'figma:asset/2ce2ad231a983ece19a304d93b85143c8e527534.png';
import superciasIcon from 'figma:asset/fd32fe883d9b4b6001011ddd08222ca219cd8fa0.png';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

export function ProfessionalClassicTemplate() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const toggleService = (serviceId: number) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  const handleWhatsApp = () => {
    // Número de WhatsApp - cambiar por el número real
    const phoneNumber = '593999999999'; // Formato: código país + número sin +
    const message = encodeURIComponent('Hola, me interesa obtener información sobre sus servicios contables.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <nav className="bg-[#1a3a52] text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
              <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>
            
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm">
            <a href="#inicio" className="hover:text-orange-400 transition-colors flex items-center gap-1">
              <Home size={14} />Inicio
            </a>
            <a href="#sobre-nosotros" className="hover:text-orange-400 transition-colors flex items-center gap-1">
              <Users size={14} />Sobre Nosotros
            </a>
            <a href="#servicios" className="hover:text-orange-400 transition-colors flex items-center gap-1">
              <Briefcase size={14} />Servicios
            </a>
            <a href="#contacto" className="hover:text-orange-400 transition-colors flex items-center gap-1">
              <Phone size={14} />Contáctanos
            </a>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <button 
              onClick={handleWhatsApp}
              className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded text-sm font-semibold transition-colors flex items-center gap-2"
            >
              <Phone size={16} />
              LLAMAR AHORA
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://www.wya.cl/wp-content/uploads/2024/08/iStock-950986656-1030x687.jpg')`
          }}
        >
          <div className="absolute inset-0 bg-[#1a3a52]/70"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">
            No tiene que enfrentar sus impuestos solo.
            <br />
            <span className="font-bold">Ese es nuestro trabajo.</span>
          </h1>
          
          <button className="mt-8 px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded shadow-lg hover:shadow-xl transition-all">
            AGENDAR UNA CONSULTA
          </button>

          <p className="mt-6 text-lg text-gray-200">
            ¿Tiene preguntas? Llámenos al <span className="font-bold">(212) 714-0655</span>
            <br />
            <span className="text-sm">Estamos aquí para ayudarle. Le guiaremos en el camino.</span>
          </p>
        </div>
      </section>

      {/* Quick Links Bar */}
      <section className="bg-[#1a3a52] py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: Home, label: 'Nosotros', color: 'bg-blue-500', href: '#sobre-nosotros' },
              { icon: Calculator, label: 'Servicios', color: 'bg-blue-600', href: '#servicios' },
              { icon: FileText, label: 'Guías Tributarias', color: 'bg-blue-500', href: '#guias' },
              { icon: BarChart3, label: 'Recursos Contables', color: 'bg-blue-600', href: '#recursos' },
              { icon: Send, label: 'Consultoría', color: 'bg-blue-500', href: '#consultoria' },
              { icon: Phone, label: 'Contacto', color: 'bg-blue-600', href: '#contacto' },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="flex items-center gap-3 text-white hover:text-orange-400 transition-colors"
              >
                <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={20} className="text-white" />
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-16 bg-gradient-to-br from-slate-100 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Persona */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <img
                  src={personaIcon}
                  alt="Persona"
                  className="w-24 h-24 object-contain mb-4"
                />
                <h3 className="text-2xl font-bold text-center">Persona</h3>
              </div>
              <p className="text-blue-100 text-center mb-4">
                Servicios contables y tributarios personalizados.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Declaraciones mensuales</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Contabilidad laboral</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Declaraciones por tercera edad o discapacidad</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Devolución de impuestos</span>
                </li>
              </ul>
            </div>

            {/* Empresas */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <img
                  src={empresasIcon}
                  alt="Empresas"
                  className="w-24 h-24 object-contain mb-4"
                />
                <h3 className="text-2xl font-bold text-center">Empresas</h3>
              </div>
              <p className="text-blue-100 text-center mb-4">
                Optimiza tus impuestos y mantén tu contabilidad personal al día. Servicios:
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Declaraciones de impuestos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Declaraciones por tercera edad o discapacidad</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Contabilidad laboral individual</span>
                </li>
              </ul>
            </div>

            {/* Auditoría Externa */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <img
                  src={auditoriaIcon}
                  alt="Auditoría Externa"
                  className="w-24 h-24 object-contain mb-4"
                />
                <h3 className="text-2xl font-bold text-center">Auditoría Externa</h3>
              </div>
              <p className="text-blue-100 text-center mb-4">
                Cumple con la Superintendencia de Compañías sin complicaciones.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Auditoría externa e interna</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Auditoría de inventarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Informes de cumplimiento</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Certificaciones contables</span>
                </li>
              </ul>
            </div>

            {/* Legales */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <img
                  src={legalesIcon}
                  alt="Legales"
                  className="w-24 h-24 object-contain mb-4"
                />
                <h3 className="text-2xl font-bold text-center">Legales</h3>
              </div>
              <p className="text-blue-100 text-center mb-4">
                Trámites legales contables sin enredos.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Constitución de empresas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Reformas societarias</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Disolución y cierre de RUC</span>
                </li>
              </ul>
            </div>

            {/* Devolución de Impuestos */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <img
                  src={devolucionIcon}
                  alt="Devolución de Impuestos"
                  className="w-24 h-24 object-contain mb-4"
                />
                <h3 className="text-2xl font-bold text-center">Devolución de Impuestos</h3>
              </div>
              <p className="text-blue-100 text-center mb-4">
                Recupera lo que el SRI te debe.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Devolución por impuesto a la renta</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Devolución por IVA</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Gestión de devoluciones por tercera edad o discapacidad</span>
                </li>
              </ul>
            </div>

            {/* Supercias */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <img
                  src={superciasIcon}
                  alt="Supercias"
                  className="w-24 h-24 object-contain mb-4"
                />
                <h3 className="text-2xl font-bold text-center">Supercias</h3>
              </div>
              <p className="text-blue-100 text-center mb-4">
                Evita multas con tus obligaciones ante la Superintendencia.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Presentación de estados financieros</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Balances iniciales</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <span className="text-white">Revisión de cumplimiento</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Image */}
      <section id="sobre-nosotros" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1758518727077-ffb66ffccced?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWxzJTIwb2ZmaWNlfGVufDF8fHx8MTc2NTkxMDI0OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Profesionales de negocios"
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Goldline & Company CPA PC está licenciada en Ecuador y se especializa en Contabilidad.
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Hemos sido su socio contable experimentado y confiable por más de 15 años, ofreciendo un amplio 
                abanico de servicios para dueños de negocios, ejecutivos e individuos independientes.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Nuestra misión es ayudar a nuestros clientes a mantener registros financieros y cumplir con sus 
                obligaciones tributarias de manera eficiente y efectiva.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tax Laws Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Las leyes tributarias de hoy son complicadas.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Presentar una declaración de impuestos puede parecer complicado. Si usted también se siente 
                abrumado, desconcertado y confundido por todo lo que necesita hacer, entonces puede usar 
                un programa de software como QuickBooks para ayudar con la contabilidad de su pequeña empresa.
              </p>
            </div>

            {/* Image */}
            <div>
              <img
                src="https://images.unsplash.com/photo-1762427907123-c7ab022a5de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwY2FsY3VsYXRvciUyMGRvY3VtZW50c3xlbnwxfHx8fDE3NjU4NjQwOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Documentos contables"
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Contáctanos</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estamos aquí para ayudarle con todas sus necesidades contables y tributarias. 
              No dude en ponerse en contacto con nosotros.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              {/* Company Info Card */}
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                
                {/* Address */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Dirección</h4>
                    <p className="text-gray-600">
                      Av. Principal 123, Edificio Corporativo<br />
                      Piso 5, Oficina 501<br />
                      Quito, Ecuador
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Teléfono</h4>
                    <p className="text-gray-600">
                      <a href="tel:+593999999999" className="hover:text-blue-600 transition-colors">
                        +593 99 999 9999
                      </a>
                      <br />
                      <a href="tel:+59322345678" className="hover:text-blue-600 transition-colors">
                        +593 2 234 5678
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">
                      <a href="mailto:info@goldlinecpa.com" className="hover:text-blue-600 transition-colors">
                        info@goldlinecpa.com
                      </a>
                      <br />
                      <a href="mailto:contacto@goldlinecpa.com" className="hover:text-blue-600 transition-colors">
                        contacto@goldlinecpa.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Horario de Atención</h4>
                    <p className="text-gray-600">
                      Lunes - Viernes: 8:00 AM - 6:00 PM<br />
                      Sábado: 9:00 AM - 1:00 PM<br />
                      Domingo: Cerrado
                    </p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-3">Síguenos en Redes Sociales</h4>
                    <div className="flex gap-3">
                      <a 
                        href="https://facebook.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Facebook"
                      >
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </a>
                      <a 
                        href="https://instagram.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Instagram"
                      >
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      </a>
                      <a 
                        href="https://linkedin.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#0A66C2] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="LinkedIn"
                      >
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                      <a 
                        href="https://twitter.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Twitter/X"
                      >
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Button */}
              {/* ... remove this code ... */}
            </div>

            {/* Google Maps */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-[600px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Goldline & Company"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1f2e] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Columna 1: Sobre Nosotros */}
            <div>
                <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>              <p className="text-gray-400 text-sm leading-relaxed">
                Firma contable especializada con más de 15 años de experiencia brindando servicios de excelencia en contabilidad, tributación y asesoría financiera.
              </p>
            </div>

            {/* Columna 2: Enlaces Rápidos */}
            <div>
              <h4 className="text-xl font-bold mb-4">Enlaces Rápidos</h4>
              <div className="space-y-2">
                <p className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm">
                  → Servicios
                </p>
                <p className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm">
                  → Sobre Nosotros
                </p>
                <p className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm">
                  → Contacto
                </p>
                <p className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm">
                  → Blog
                </p>
              </div>
            </div>

            {/* Columna 3: Contacto */}
            <div>
              <h4 className="text-xl font-bold mb-4">Contacto</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                  <p className="text-gray-400 text-sm">
                    Av. Principal 123, Edificio Corporativo, Piso 5, Quito, Ecuador
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-teal-400 flex-shrink-0" />
                  <p className="text-gray-400 text-sm">
                    +593 99 999 9999
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-teal-400 flex-shrink-0" />
                  <p className="text-gray-400 text-sm">
                    info@goldlinecpa.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-700">
            <p className="text-center text-gray-400 text-sm">
              © 2024 Goldline & Company CPA PC. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-50 group"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          ¿Necesitas ayuda? Escríbenos
        </span>
        
        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
      </button>
    </div>
  );
}