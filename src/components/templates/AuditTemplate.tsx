import { Phone, Mail, MapPin, Shield, CheckCircle, FileCheck, Eye, Lock, Scale, Award, Users, Briefcase, ClipboardCheck, TrendingUp, AlertCircle, BarChart3, FileSearch, Gavel } from 'lucide-react';

export function AuditTemplate() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          {/* Top Info Bar */}
          <div className="border-b border-gray-100 py-2">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
              <div className="flex items-center gap-6 text-gray-600">
                <span className="flex items-center gap-2">
                  <Phone size={14} className="text-emerald-600" />
                  +593 2 555 8888
                </span>
                <span className="flex items-center gap-2">
                  <Mail size={14} className="text-emerald-600" />
                  auditoria@trustbuilder.ec
                </span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <Shield size={14} />
                <span>Certificados IFAC | Registro Superintendencia</span>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">Trust Builder</div>
                <div className="text-xs text-gray-500">Auditoría & Compliance</div>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Inicio
              </a>
              <a href="#servicios" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Servicios
              </a>
              <a href="#metodologia" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Metodología
              </a>
              <a href="#certificaciones" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Certificaciones
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Contacto
              </a>
              <button className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                Solicitar Auditoría
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-20 lg:py-28">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full text-emerald-800 text-sm font-semibold mb-6">
                <Award size={16} />
                <span>Auditores Independientes Certificados</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Confianza a través de
                <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Transparencia Total
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Servicios de auditoría, aseguramiento y consultoría con los más altos 
                estándares internacionales. Protegemos tus intereses con independencia e integridad.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2">
                  <FileCheck size={20} />
                  Solicitar Cotización
                </button>
                <button className="px-8 py-4 border-2 border-emerald-600 text-emerald-700 rounded-lg font-bold hover:bg-emerald-50 transition-all">
                  Conocer Servicios
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">
                    650+
                  </div>
                  <div className="text-sm text-gray-600">Auditorías Realizadas</div>
                </div>
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">
                    12+
                  </div>
                  <div className="text-sm text-gray-600">Años de Experiencia</div>
                </div>
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-1">
                    100%
                  </div>
                  <div className="text-sm text-gray-600">Independencia</div>
                </div>
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Shield className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-emerald-200 rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-teal-100 rounded-xl flex items-center justify-center">
                      <FileCheck className="w-8 h-8 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-teal-200 rounded w-2/3 mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <div className="h-3 bg-emerald-200 rounded w-4/5 mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-2/5"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl shadow-xl">
                <div className="text-xs font-semibold">ISO 19011:2018</div>
                <div className="text-xl font-bold">Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-emerald-50 rounded-full text-emerald-700 font-semibold text-sm mb-4">
              Nuestros Servicios
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Servicios de Auditoría Integral
            </h2>
            <p className="text-lg text-gray-600">
              Soluciones profesionales de aseguramiento bajo estándares internacionales
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 - Featured */}
            <div className="lg:col-span-2 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-10 text-white shadow-2xl">
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <FileCheck className="w-9 h-9 text-white" />
                </div>
                <div className="bg-white/20 px-4 py-1 rounded-full text-xs font-semibold">
                  MÁS SOLICITADO
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4">Auditoría Financiera</h3>
              <p className="text-emerald-50 mb-6 text-lg">
                Examen independiente de estados financieros bajo NIIF y NIA, 
                proporcionando opinión imparcial sobre la razonabilidad de las cifras.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Auditoría según NIIF</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Estados financieros</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Opinión independiente</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Informes ejecutivos</span>
                </div>
              </div>
              <button className="px-6 py-3 bg-white text-emerald-700 rounded-lg font-bold hover:bg-emerald-50 transition-all">
                Solicitar Información
              </button>
            </div>

            {/* Service 2 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-emerald-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Auditoría Interna</h3>
              <p className="text-gray-600 mb-4">
                Evaluación de controles internos, gestión de riesgos y gobierno corporativo.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  Evaluación de controles
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  Gestión de riesgos
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  Gobierno corporativo
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-emerald-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <ClipboardCheck className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Compliance & Due Diligence</h3>
              <p className="text-gray-600 mb-4">
                Verificación de cumplimiento normativo y análisis exhaustivo en transacciones.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Compliance corporativo
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Due diligence M&A
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Prevención de fraude
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-emerald-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <FileSearch className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Auditoría Forense</h3>
              <p className="text-gray-600 mb-4">
                Investigación de fraudes, malversaciones y análisis de litigios financieros.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  Detección de fraudes
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  Investigaciones
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  Peritaje judicial
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-emerald-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Auditoría Operacional</h3>
              <p className="text-gray-600 mb-4">
                Evaluación de eficiencia, eficacia y economía en los procesos operativos.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Eficiencia operativa
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Optimización procesos
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  Reducción de costos
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="metodologia" className="py-20 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-emerald-50 rounded-full text-emerald-700 font-semibold text-sm mb-4">
              Metodología Probada
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proceso de Auditoría Estructurado
            </h2>
            <p className="text-lg text-gray-600">
              Seguimos las Normas Internacionales de Auditoría (NIA) en cada proyecto
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Planeación', icon: ClipboardCheck, desc: 'Análisis de riesgos y diseño del programa de auditoría' },
              { step: '02', title: 'Ejecución', icon: Eye, desc: 'Pruebas de controles y procedimientos sustantivos' },
              { step: '03', title: 'Evaluación', icon: BarChart3, desc: 'Análisis de hallazgos y evidencias' },
              { step: '04', title: 'Informe', icon: FileCheck, desc: 'Opinión y recomendaciones formales' }
            ].map((phase, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border-2 border-emerald-200 hover:border-emerald-500 hover:shadow-xl transition-all">
                <div className="text-3xl font-bold text-emerald-600 mb-3">{phase.step}</div>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <phase.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{phase.title}</h4>
                <p className="text-sm text-gray-600">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certificaciones" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-emerald-50 rounded-full text-emerald-700 font-semibold text-sm mb-4">
              Certificaciones y Respaldo
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Avalados por las Principales Autoridades
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'IFAC Member', icon: Award },
              { name: 'Superintendencia', icon: Shield },
              { name: 'ISO 19011', icon: CheckCircle },
              { name: 'NIIF Certified', icon: FileCheck }
            ].map((cert, idx) => (
              <div key={idx} className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-xl p-6 text-center hover:border-emerald-500 transition-all">
                <cert.icon className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900">{cert.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                ¿Por qué confiar en Trust Builder?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Independencia Absoluta</h4>
                    <p className="text-gray-600">
                      Cumplimos con los más estrictos códigos de ética e independencia profesional
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Equipo Especializado</h4>
                    <p className="text-gray-600">
                      Auditores certificados con experiencia en diversos sectores económicos
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Confidencialidad Total</h4>
                    <p className="text-gray-600">
                      Protocolos estrictos de seguridad de información y NDA
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Mejora Continua</h4>
                    <p className="text-gray-600">
                      No solo auditamos, proporcionamos recomendaciones de valor agregado
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Solicita una Propuesta
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    placeholder="Juan Pérez"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Corporativo
                  </label>
                  <input
                    type="email"
                    placeholder="juan@empresa.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre de la empresa"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de Auditoría
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option>Selecciona un servicio</option>
                    <option>Auditoría Financiera</option>
                    <option>Auditoría Interna</option>
                    <option>Compliance & Due Diligence</option>
                    <option>Auditoría Forense</option>
                    <option>Auditoría Operacional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe tus necesidades de auditoría..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  Solicitar Propuesta
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Contáctanos
            </h2>
            <p className="text-lg text-gray-600">
              Nuestros auditores están listos para atenderte
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Teléfono</h4>
              <p className="text-gray-600">+593 2 555 8888</p>
              <p className="text-gray-600">+593 99 777 6666</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Email</h4>
              <p className="text-gray-600">auditoria@trustbuilder.ec</p>
              <p className="text-gray-600">contacto@trustbuilder.ec</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border-2 border-emerald-200">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Oficina</h4>
              <p className="text-gray-600">Av. Amazonas N39-123</p>
              <p className="text-gray-600">Quito, Ecuador</p>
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
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg">Trust Builder</div>
                  <div className="text-xs text-gray-400">Auditoría & Compliance</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Servicios profesionales de auditoría con los más altos estándares de calidad.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Auditoría Financiera</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Auditoría Interna</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Auditoría Forense</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Equipo</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Certificaciones</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Código de Ética</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Términos de Servicio</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Trust Builder - Auditoría & Compliance. Todos los derechos reservados. | RUC: 1234567890001
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
