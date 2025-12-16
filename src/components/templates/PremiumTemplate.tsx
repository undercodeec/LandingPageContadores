import { Phone, Mail, MapPin, ChevronRight, Users, Award, Target, BarChart3, FileCheck, Briefcase, Globe, Calendar } from 'lucide-react';

export function PremiumTemplate() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-sm gap-2">
          <div className="flex items-center gap-6">
            <a href="tel:+593999999999" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Phone size={14} />
              <span>+593 99 999 9999</span>
            </a>
            <a href="mailto:info@firma.ec" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Mail size={14} />
              <span>contacto@firma.ec</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-cyan-400">
            <Calendar size={14} />
            <span>Lun - Vie: 8:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-xl">Firma Contable</div>
                <div className="text-xs text-gray-500">Excelencia desde 2005</div>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">
                Inicio
              </a>
              <a href="#servicios" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">
                Servicios
              </a>
              <a href="#equipo" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">
                Equipo
              </a>
              <a href="#clientes" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">
                Clientes
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-cyan-600 transition-colors font-medium">
                Contacto
              </a>
              <button className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all">
                Agendar Reunión
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Minimalist */}
      <section id="inicio" className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-cyan-50">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-cyan-50 border border-cyan-200 rounded-full text-cyan-700 text-sm font-medium">
                <Award size={16} />
                <span>Certificados por el Instituto de Contadores del Ecuador</span>
              </div>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Soluciones Contables<br />
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Para Empresas Líderes
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Más de 18 años brindando servicios de auditoría, contabilidad y asesoría tributaria 
              a las empresas más importantes del Ecuador. Confianza, precisión y resultados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                Consulta Estratégica Gratuita
                <ChevronRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:border-cyan-600 hover:text-cyan-600 transition-all">
                Conocer Servicios
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div>
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                  850+
                </div>
                <div className="text-sm text-gray-600">Empresas Atendidas</div>
              </div>
              <div>
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                  18+
                </div>
                <div className="text-sm text-gray-600">Años de Trayectoria</div>
              </div>
              <div>
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                  98%
                </div>
                <div className="text-sm text-gray-600">Satisfacción Cliente</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Modern Grid */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-block px-4 py-2 bg-cyan-50 rounded-full text-cyan-700 font-semibold text-sm mb-4">
              Servicios Especializados
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Soluciones Integrales para tu Empresa
            </h2>
            <p className="text-lg text-gray-600">
              Servicios profesionales diseñados para optimizar la gestión financiera de tu organización
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-cyan-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileCheck className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Auditoría Empresarial</h3>
              <p className="text-gray-600 mb-4">
                Revisión exhaustiva de estados financieros con estándares internacionales NIIF.
              </p>
              <a href="#" className="text-cyan-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Más información <ChevronRight size={16} />
              </a>
            </div>

            {/* Service 2 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-cyan-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Contabilidad Corporativa</h3>
              <p className="text-gray-600 mb-4">
                Gestión contable completa adaptada a las necesidades de tu empresa.
              </p>
              <a href="#" className="text-cyan-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Más información <ChevronRight size={16} />
              </a>
            </div>

            {/* Service 3 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-cyan-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-600 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Planificación Tributaria</h3>
              <p className="text-gray-600 mb-4">
                Estrategias fiscales para optimizar la carga impositiva de tu compañía.
              </p>
              <a href="#" className="text-cyan-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Más información <ChevronRight size={16} />
              </a>
            </div>

            {/* Service 4 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-cyan-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Consultoría Financiera</h3>
              <p className="text-gray-600 mb-4">
                Asesoramiento estratégico para maximizar la rentabilidad de tu negocio.
              </p>
              <a href="#" className="text-cyan-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Más información <ChevronRight size={16} />
              </a>
            </div>

            {/* Service 5 */}
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-cyan-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comercio Internacional</h3>
              <p className="text-gray-600 mb-4">
                Asesoría en operaciones de importación, exportación y drawback.
              </p>
              <a href="#" className="text-cyan-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Más información <ChevronRight size={16} />
              </a>
            </div>

            {/* Service 6 */}
            <div className="group bg-gradient-to-br from-cyan-600 to-blue-600 rounded-2xl p-8 text-white shadow-lg hover:shadow-2xl transition-all">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Due Diligence</h3>
              <p className="text-white/90 mb-4">
                Análisis profundo para fusiones, adquisiciones y transacciones estratégicas.
              </p>
              <a href="#" className="text-white font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Más información <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipo" className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-block px-4 py-2 bg-cyan-50 rounded-full text-cyan-700 font-semibold text-sm mb-4">
              Nuestro Equipo
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Profesionales Certificados a tu Servicio
            </h2>
            <p className="text-lg text-gray-600">
              Contadores públicos, auditores y consultores con especialización internacional
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'María Fernanda López', role: 'Socia Principal', specialty: 'MBA, CPA' },
              { name: 'Carlos Mendoza', role: 'Director de Auditoría', specialty: 'NIIF, CIA' },
              { name: 'Ana Cristina Ruiz', role: 'Gerente Tributario', specialty: 'MSc. Tributación' },
              { name: 'Diego Palacios', role: 'Consultor Senior', specialty: 'CFA, ACCA' }
            ].map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-sm text-cyan-600 font-medium mb-2">{member.role}</p>
                <p className="text-xs text-gray-500">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clientes" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-cyan-50 rounded-full text-cyan-700 font-semibold text-sm mb-4">
              Clientes Destacados
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Confían en Nosotros
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-8 flex items-center justify-center h-24 border border-gray-200 hover:border-cyan-500 transition-all">
                <div className="text-gray-400 font-bold text-lg">Cliente {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para optimizar tus finanzas?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Agenda una consulta estratégica gratuita con nuestros expertos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-cyan-600 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
              Agendar Consulta
            </button>
            <button className="px-8 py-4 bg-white/10 border-2 border-white text-white rounded-xl font-bold hover:bg-white/20 transition-all">
              Descargar Brochure
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Contáctanos
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Estamos listos para ayudarte a alcanzar tus objetivos financieros
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Oficina Principal</h4>
                    <p className="text-gray-600">Av. República del Salvador N36-84 y Suecia</p>
                    <p className="text-gray-600">Edificio Mansión Blanca, Piso 8</p>
                    <p className="text-gray-600">Quito - Ecuador</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Teléfonos</h4>
                    <p className="text-gray-600">+593 2 333 4444</p>
                    <p className="text-gray-600">+593 99 999 9999</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Correos</h4>
                    <p className="text-gray-600">contacto@firmacontable.ec</p>
                    <p className="text-gray-600">info@firmacontable.ec</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Solicita Información
              </h3>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre
                    </label>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      placeholder="Nombre de empresa"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Corporativo
                  </label>
                  <input
                    type="email"
                    placeholder="email@empresa.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="099 999 9999"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Servicio de Interés
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent">
                    <option>Selecciona un servicio</option>
                    <option>Auditoría</option>
                    <option>Contabilidad</option>
                    <option>Tributación</option>
                    <option>Consultoría</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Cu��ntanos sobre tu proyecto..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg">Firma Contable</div>
                  <div className="text-xs text-gray-400">Excellence since 2005</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Líderes en servicios contables, tributarios y de auditoría en Ecuador.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Auditoría</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Contabilidad</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Tributación</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Consultoría</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Equipo</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Casos de Éxito</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Carreras</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Términos de Servicio</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Código de Ética</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Firma Contable S.A. Todos los derechos reservados.
            </p>
            <div className="flex gap-2 text-xs text-gray-500">
              <span>RUC: 1234567890001</span>
              <span>|</span>
              <span>Registro Profesional: CP-2005-001</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
