import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, CheckCircle, Clock, Shield, TrendingUp } from 'lucide-react';

export function BasicTemplate() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Contabilidad Profesional
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-gray-700 hover:text-teal-600 transition-colors">
                Inicio
              </a>
              <a href="#servicios" className="text-gray-700 hover:text-teal-600 transition-colors">
                Servicios
              </a>
              <a href="#nosotros" className="text-gray-700 hover:text-teal-600 transition-colors">
                Nosotros
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-teal-600 transition-colors">
                Contacto
              </a>
              <button className="px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                Consulta Gratis
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Soluciones Contables para tu Negocio
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Más de 15 años de experiencia brindando servicios contables, tributarios y financieros 
                a empresas de todos los tamaños en Ecuador.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all">
                  Agendar Consulta
                </button>
                <button className="px-8 py-4 border-2 border-teal-600 text-teal-600 rounded-lg font-bold text-lg hover:bg-teal-50 transition-all">
                  Ver Servicios
                </button>
              </div>
              <div className="mt-8 flex items-center gap-8">
                <div>
                  <div className="text-3xl font-bold text-teal-600">500+</div>
                  <div className="text-sm text-gray-600">Clientes Satisfechos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">15+</div>
                  <div className="text-sm text-gray-600">Años de Experiencia</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">100%</div>
                  <div className="text-sm text-gray-600">Cumplimiento Legal</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-white text-center">
                  <TrendingUp size={120} className="mx-auto mb-4 opacity-90" />
                  <p className="text-2xl font-bold">Tu Éxito Financiero</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos soluciones integrales adaptadas a las necesidades de tu empresa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Servicio 1 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-teal-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Contabilidad General
              </h3>
              <p className="text-gray-600 mb-4">
                Llevamos la contabilidad completa de tu empresa con precisión y cumplimiento normativo.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Estados financieros mensuales
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Conciliaciones bancarias
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Informes gerenciales
                </li>
              </ul>
            </div>

            {/* Servicio 2 */}
            <div className="bg-gradient-to-br from-teal-600 to-cyan-600 rounded-xl p-8 text-white shadow-xl transform lg:scale-105">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Asesoría Tributaria
              </h3>
              <p className="text-white/90 mb-4">
                Te ayudamos a cumplir con todas tus obligaciones fiscales y optimizar tu carga tributaria.
              </p>
              <ul className="space-y-2 text-sm text-white/90">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  Declaraciones mensuales
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  Planificación tributaria
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  Defensa ante el SRI
                </li>
              </ul>
            </div>

            {/* Servicio 3 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-teal-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Consultoría Financiera
              </h3>
              <p className="text-gray-600 mb-4">
                Análisis y estrategias para mejorar la salud financiera de tu empresa.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                  Análisis de rentabilidad
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                  Proyecciones financieras
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                  Estrategias de crecimiento
                </li>
              </ul>
            </div>

            {/* Servicio 4 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-teal-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Nómina y RRHH
              </h3>
              <p className="text-gray-600 mb-4">
                Gestión completa de tu talento humano con cumplimiento legal garantizado.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Procesamiento de nómina
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Afiliaciones al IESS
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  Contratos laborales
                </li>
              </ul>
            </div>

            {/* Servicio 5 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-teal-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Auditoría
              </h3>
              <p className="text-gray-600 mb-4">
                Revisión exhaustiva de tus procesos para garantizar transparencia y eficiencia.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Auditoría interna
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Auditoría externa
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  Informes de cumplimiento
                </li>
              </ul>
            </div>

            {/* Servicio 6 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-teal-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Constitución de Empresas
              </h3>
              <p className="text-gray-600 mb-4">
                Te acompañamos en todo el proceso legal para iniciar tu negocio.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Trámites de constitución
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Obtención de RUC
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Asesoría legal
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nosotros Section */}
      <section id="nosotros" className="py-20 bg-gradient-to-br from-slate-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                ¿Por qué elegirnos?
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Somos un equipo de profesionales certificados con amplia experiencia en el sector 
                contable y financiero ecuatoriano.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Experiencia Comprobada</h4>
                    <p className="text-gray-600">
                      Más de 15 años resolviendo desafíos contables y tributarios
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Confianza Total</h4>
                    <p className="text-gray-600">
                      Manejo responsable y confidencial de tu información financiera
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Atención Personalizada</h4>
                    <p className="text-gray-600">
                      Soporte dedicado para responder todas tus consultas
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Solicita una Consulta Gratuita
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    placeholder="Juan Pérez"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="juan@empresa.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="0999 999 999"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    rows={4}
                    placeholder="¿En qué podemos ayudarte?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  Enviar Consulta
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Contáctanos
            </h2>
            <p className="text-xl text-gray-600">
              Estamos aquí para responder todas tus preguntas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Teléfono</h4>
              <p className="text-gray-600">+593 99 999 9999</p>
              <p className="text-gray-600">+593 2 123 4567</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Email</h4>
              <p className="text-gray-600">info@contabilidad.ec</p>
              <p className="text-gray-600">soporte@contabilidad.ec</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Oficina</h4>
              <p className="text-gray-600">Av. 12 de Octubre N24-593</p>
              <p className="text-gray-600">Quito, Ecuador</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Contabilidad Profesional
              </h3>
              <p className="text-gray-400">
                Tu aliado estratégico en servicios contables y financieros en Ecuador.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Contabilidad</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Tributación</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Consultoría</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Auditoría</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Testimonios</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Trabaja con nosotros</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; 2024 Contabilidad Profesional. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
