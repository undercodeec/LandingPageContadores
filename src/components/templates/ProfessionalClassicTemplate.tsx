import { Phone, Mail, FileText, BarChart3, Calculator, Users, Building2, TrendingUp, FileCheck, Briefcase, HelpCircle, Send, MapPin, Clock, Home, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { useState } from 'react';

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
            <div className="w-12 h-12 bg-white rounded flex items-center justify-center">
              <Calculator className="w-6 h-6 text-[#1a3a52]" />
            </div>
            <div>
              <div className="font-bold text-lg">GOLDLINE & COMPANY</div>
              <div className="text-xs text-gray-300">Firma Contable</div>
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
            backgroundImage: `url('https://images.unsplash.com/photo-1699441206677-40330fa8e393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHN1bnNldCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2NTkxMDI0N3ww&ixlib=rb-4.1.0&q=80&w=1080')`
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
      <section id="servicios" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Services For Individuals */}
            <div className="bg-white rounded-lg shadow-md p-8 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Servicios Para Individuos</h3>
                  <p className="text-gray-600 mb-3">
                    Ofrecemos servicios contables integrales y confiables para individuos.
                  </p>
                  <button
                    onClick={() => toggleService(1)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 transition-colors"
                  >
                    {expandedService === 1 ? (
                      <>Ver menos <ChevronUp size={16} /></>
                    ) : (
                      <>Leer más <ChevronDown size={16} /></>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Contenido expandible */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 1 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Declaración de Impuestos Personal:</strong> Maximizamos sus deducciones 
                    y aseguramos el cumplimiento total con las regulaciones del SRI.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Planificación Financiera:</strong> Estrategias personalizadas para 
                    alcanzar sus metas financieras a corto y largo plazo.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Asesoría de Inversiones:</strong> Orientación experta para optimizar 
                    su cartera de inversiones y reducir su carga tributaria.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Representación ante el SRI:</strong> Le defendemos en auditorías 
                    y procesos de revisión tributaria.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Services */}
            <div className="bg-white rounded-lg shadow-md p-8 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Servicios Empresariales</h3>
                  <p className="text-gray-600 mb-3">
                    Liberamos su valioso tiempo para que pueda volver a lo que hace mejor, administrar su negocio.
                  </p>
                  <button
                    onClick={() => toggleService(2)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 transition-colors"
                  >
                    {expandedService === 2 ? (
                      <>Ver menos <ChevronUp size={16} /></>
                    ) : (
                      <>Leer más <ChevronDown size={16} /></>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Contenido expandible */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 2 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Contabilidad Corporativa:</strong> Gestión completa de sus libros 
                    contables con reportes mensuales detallados y análisis financiero.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Nómina y Beneficios:</strong> Procesamiento de nómina, cálculo de 
                    beneficios sociales y cumplimiento de obligaciones laborales.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Estados Financieros:</strong> Preparación de balances, estados de 
                    resultados y flujos de efectivo conforme a NIIF.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Consultoría Estratégica:</strong> Análisis de costos, rentabilidad 
                    y proyecciones para la toma de decisiones informadas.
                  </p>
                </div>
              </div>
            </div>

            {/* Tax Services */}
            <div className="bg-white rounded-lg shadow-md p-8 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Servicios Tributarios</h3>
                  <p className="text-gray-600 mb-3">
                    Brindamos soluciones tributarias muy eficientes, efectivas y de manera oportuna.
                  </p>
                  <button
                    onClick={() => toggleService(3)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 transition-colors"
                  >
                    {expandedService === 3 ? (
                      <>Ver menos <ChevronUp size={16} /></>
                    ) : (
                      <>Leer más <ChevronDown size={16} /></>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Contenido expandible */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 3 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Declaraciones Mensuales:</strong> IVA, Retenciones en la Fuente, 
                    ICE y otros impuestos presentados a tiempo sin errores.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Impuesto a la Renta:</strong> Optimización de su carga tributaria 
                    mediante deducciones legales y créditos fiscales disponibles.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Planificación Fiscal:</strong> Estrategias proactivas para minimizar 
                    impuestos y maximizar beneficios dentro del marco legal.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Auditorías Tributarias:</strong> Acompañamiento profesional en 
                    procesos de fiscalización del SRI.
                  </p>
                </div>
              </div>
            </div>

            {/* QuickBooks Services */}
            <div className="bg-white rounded-lg shadow-md p-8 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Servicios de Software Contable</h3>
                  <p className="text-gray-600 mb-3">
                    QuickBooks es el mejor software de contabilidad pequeño a mediano para su empresa.
                  </p>
                  <button
                    onClick={() => toggleService(4)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2 transition-colors"
                  >
                    {expandedService === 4 ? (
                      <>Ver menos <ChevronUp size={16} /></>
                    ) : (
                      <>Leer más <ChevronDown size={16} /></>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Contenido expandible */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 4 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Implementación de QuickBooks:</strong> Configuración completa 
                    adaptada a las necesidades específicas de su negocio.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Capacitación Personalizada:</strong> Entrenamiento para su equipo 
                    en el uso efectivo de todas las funcionalidades del software.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Soporte Técnico:</strong> Asistencia continua para resolver dudas 
                    y optimizar el uso del sistema contable.
                  </p>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Integración con Otros Sistemas:</strong> Conectamos QuickBooks 
                    con su sistema de facturación, inventario y punto de venta.
                  </p>
                </div>
              </div>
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
              </div>

              {/* Quick Contact Button */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg shadow-md p-6 text-white">
                <h3 className="text-xl font-bold mb-2">¿Necesita una Consulta Urgente?</h3>
                <p className="mb-4 text-blue-50">
                  Contáctenos por WhatsApp y le responderemos de inmediato.
                </p>
                <button
                  onClick={() => {
                    const phoneNumber = '593999999999';
                    const message = encodeURIComponent('Hola, necesito una consulta urgente sobre servicios contables.');
                    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
                  }}
                  className="w-full px-6 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chatear por WhatsApp
                </button>
              </div>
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
      <footer className="bg-[#0f1f2e] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Resources */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-orange-400">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Calculators</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Client Portal</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Financial Guides</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Newsletter</a></li>
              </ul>
            </div>

            {/* Tax Center */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-orange-400">Tax Center</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Track Your Refund</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Tax Due Dates</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">IRS Tax Forms</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">State Tax Forms</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-orange-400">Contact</h4>
              <div className="space-y-3 text-sm text-gray-300">
                <p>
                  <strong className="text-white">Goldline & Company CPA PC</strong>
                  <br />
                  40 Exchange Place, Suite 1600
                  <br />
                  New York, NY 10005
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={14} />
                  <a href="tel:2127140655" className="hover:text-orange-400">(212) 714-0655</a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={14} />
                  <a href="mailto:info@goldlinecpa.com" className="hover:text-orange-400">info@goldlinecpa.com</a>
                </p>
              </div>
            </div>

            {/* About */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white rounded flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-[#1a3a52]" />
                </div>
                <div>
                  <div className="font-bold text-lg">GOLDLINE</div>
                  <div className="text-xs text-gray-400">& COMPANY CPA</div>
                </div>
              </div>
              <p className="text-sm text-gray-300">
                Firma de CPA licenciada especializada en servicios de contabilidad, auditoría y tributación para 
                empresas e individuos.
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© Goldline & Company CPA PC 2025 · <a href="#" className="hover:text-orange-400">Site Map</a> · <a href="#" className="hover:text-orange-400">Privacy Policy</a> · <a href="#" className="hover:text-orange-400">Disclaimer</a></p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-400">Facebook</a>
              <a href="#" className="hover:text-orange-400">Twitter</a>
              <a href="#" className="hover:text-orange-400">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-50 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        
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