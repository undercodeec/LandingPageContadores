import { Phone, Mail, MapPin, ArrowRight, CheckCircle2, Star, TrendingUp, Users, Award, Target, Lightbulb, Shield, BarChart, Globe2, Building2, MessageSquare } from 'lucide-react';

export function CustomTemplate() {
  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <header className="bg-slate-900 text-white">
        {/* Top Strip */}
        <div className="border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3">
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm gap-2">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-2">
                  <Mail size={14} className="text-red-400" />
                  consultas@corporateelite.ec
                </span>
                <span className="flex items-center gap-2">
                  <Phone size={14} className="text-red-400" />
                  +593 2 400 5000
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-400">Lunes - Viernes: 8:00 - 18:00</span>
                <div className="h-4 w-px bg-slate-700"></div>
                <a href="#" className="text-slate-300 hover:text-red-400 transition-colors">Portal Clientes</a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-500 rounded flex items-center justify-center">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="font-bold text-xl">Corporate Elite</div>
                <div className="text-xs text-slate-400">Consultoría Estratégica</div>
              </div>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#inicio" className="text-slate-300 hover:text-white transition-colors font-medium">
                Inicio
              </a>
              <a href="#servicios" className="text-slate-300 hover:text-white transition-colors font-medium">
                Servicios
              </a>
              <a href="#metodologia" className="text-slate-300 hover:text-white transition-colors font-medium">
                Metodología
              </a>
              <a href="#casos" className="text-slate-300 hover:text-white transition-colors font-medium">
                Casos de Éxito
              </a>
              <a href="#contacto" className="text-slate-300 hover:text-white transition-colors font-medium">
                Contacto
              </a>
              <button className="px-6 py-2.5 bg-red-500 text-white rounded font-semibold hover:bg-red-600 transition-all shadow-lg">
                Solicitar Propuesta
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Premium Split */}
      <section id="inicio" className="relative bg-slate-900 text-white overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-slate-800 to-slate-900 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 text-sm font-medium mb-6">
                <Award size={16} />
                <span>Top 10 Consultoras Ecuador 2024</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Transformamos
                <br />
                <span className="text-red-500">Tu Empresa</span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Consultoría estratégica de clase mundial para empresas que buscan 
                excelencia operacional, crecimiento sostenible y liderazgo en su sector.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="px-8 py-4 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-all shadow-xl flex items-center justify-center gap-2">
                  Diagnóstico Empresarial Gratis
                  <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-lg font-bold hover:bg-white/20 transition-all">
                  Ver Casos de Éxito
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm text-slate-400 ml-2">5.0 (247 reviews)</span>
                </div>
                <div className="h-4 w-px bg-slate-700"></div>
                <span className="text-sm text-slate-400">ISO 9001:2015 Certified</span>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-red-500/50 transition-all">
                <div className="text-4xl font-bold text-red-500 mb-2">$2.5B+</div>
                <div className="text-sm text-slate-400">En valor generado</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-red-500/50 transition-all">
                <div className="text-4xl font-bold text-red-500 mb-2">450+</div>
                <div className="text-sm text-slate-400">Proyectos exitosos</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-red-500/50 transition-all">
                <div className="text-4xl font-bold text-red-500 mb-2">95%</div>
                <div className="text-sm text-slate-400">Retención clientes</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-red-500/50 transition-all">
                <div className="text-4xl font-bold text-red-500 mb-2">20+</div>
                <div className="text-sm text-slate-400">Años experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-red-50 rounded-full text-red-600 font-semibold text-sm mb-4">
              Servicios Premium
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Soluciones de Consultoría de Alto Impacto
            </h2>
            <p className="text-lg text-gray-600">
              Metodologías probadas y resultados medibles para impulsar el crecimiento de tu organización
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="group bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white hover:scale-105 transition-all duration-300 shadow-xl">
              <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Estrategia Empresarial</h3>
              <p className="text-slate-300 mb-4">
                Diseño de planes estratégicos, análisis de mercado y roadmaps de crecimiento.
              </p>
              <ul className="space-y-2 text-sm text-slate-400 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Planeación estratégica
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Análisis competitivo
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Modelos de negocio
                </li>
              </ul>
              <a href="#" className="text-red-400 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Conocer más <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 2 */}
            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-red-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Transformación Digital</h3>
              <p className="text-gray-600 mb-4">
                Digitalización de procesos, automatización y adopción de tecnologías emergentes.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Roadmap digital
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Automatización procesos
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Change management
                </li>
              </ul>
              <a href="#" className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Conocer más <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 3 */}
            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-red-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Mejora Operacional</h3>
              <p className="text-gray-600 mb-4">
                Optimización de procesos, reducción de costos y mejora de eficiencia.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Lean Six Sigma
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Reingeniería de procesos
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  KPIs y tableros
                </li>
              </ul>
              <a href="#" className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Conocer más <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 4 */}
            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-red-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Gestión del Cambio</h3>
              <p className="text-gray-600 mb-4">
                Acompañamiento en transformaciones organizacionales y culturales.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Gestión cultural
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Liderazgo ejecutivo
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Comunicación interna
                </li>
              </ul>
              <a href="#" className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Conocer más <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 5 */}
            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-red-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Expansión Internacional</h3>
              <p className="text-gray-600 mb-4">
                Estrategias de internacionalización y entrada a nuevos mercados.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Análisis de mercados
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Go-to-market strategy
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Due diligence
                </li>
              </ul>
              <a href="#" className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Conocer más <ArrowRight size={16} />
              </a>
            </div>

            {/* Service 6 */}
            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-red-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Lightbulb className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovación & R+D</h3>
              <p className="text-gray-600 mb-4">
                Desarrollo de productos, servicios y modelos de negocio innovadores.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Design thinking
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Lean startup
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  Innovation labs
                </li>
              </ul>
              <a href="#" className="text-red-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Conocer más <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="metodologia" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-red-50 rounded-full text-red-600 font-semibold text-sm mb-4">
              Nuestra Metodología
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proceso Estructurado de 5 Fases
            </h2>
            <p className="text-lg text-gray-600">
              Un enfoque probado que garantiza resultados tangibles y sostenibles
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { phase: '01', title: 'Diagnóstico', desc: 'Análisis profundo de la situación actual' },
              { phase: '02', title: 'Diseño', desc: 'Estrategia y plan de acción detallado' },
              { phase: '03', title: 'Implementación', desc: 'Ejecución con acompañamiento continuo' },
              { phase: '04', title: 'Medición', desc: 'Seguimiento de KPIs y resultados' },
              { phase: '05', title: 'Optimización', desc: 'Mejora continua y ajustes' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-red-500 transition-all">
                <div className="text-4xl font-bold text-red-500 mb-3">{item.phase}</div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="casos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-red-50 rounded-full text-red-600 font-semibold text-sm mb-4">
              Casos de Éxito
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Resultados que Hablan por Sí Mismos
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { company: 'Retail Corp', industry: 'Retail', result: '+45% Rentabilidad', metric: 'En 12 meses' },
              { company: 'Tech Solutions', industry: 'Tecnología', result: '3x Crecimiento', metric: 'Expansión regional' },
              { company: 'Bank Group', industry: 'Financiero', result: '-32% Costos', metric: 'Optimización procesos' }
            ].map((caseStudy, idx) => (
              <div key={idx} className="group bg-slate-900 rounded-2xl p-8 text-white hover:scale-105 transition-all shadow-xl">
                <div className="text-sm text-red-400 mb-2">{caseStudy.industry}</div>
                <h3 className="text-2xl font-bold mb-4">{caseStudy.company}</h3>
                <div className="text-4xl font-bold text-red-500 mb-2">{caseStudy.result}</div>
                <p className="text-slate-400">{caseStudy.metric}</p>
                <button className="mt-6 text-red-400 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Ver caso completo <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para Transformar tu Empresa?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Obtén un diagnóstico empresarial gratuito y descubre cómo podemos ayudarte
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-all shadow-xl">
              Solicitar Diagnóstico Gratuito
            </button>
            <button className="px-8 py-4 bg-white/10 border-2 border-white text-white rounded-lg font-bold hover:bg-white/20 transition-all">
              Descargar Portafolio
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="inline-block px-4 py-2 bg-red-50 rounded-full text-red-600 font-semibold text-sm mb-6">
                Contáctanos
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Conversemos sobre tu Proyecto
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Nuestro equipo de consultores está listo para ayudarte a alcanzar tus objetivos estratégicos
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Oficina Principal</h4>
                    <p className="text-gray-600">World Trade Center</p>
                    <p className="text-gray-600">Torre A, Piso 15</p>
                    <p className="text-gray-600">Quito - Ecuador</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Teléfonos</h4>
                    <p className="text-gray-600">+593 2 400 5000</p>
                    <p className="text-gray-600">+593 99 888 7777</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">consultas@corporateelite.ec</p>
                    <p className="text-gray-600">proyectos@corporateelite.ec</p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-500" />
                    <span className="text-sm text-gray-600">ISO 9001:2015</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-red-500" />
                    <span className="text-sm text-gray-600">PMI Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-red-500" />
                    <span className="text-sm text-gray-600">Top Consultancy 2024</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-900 rounded-2xl shadow-2xl p-8 text-white">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-6 h-6 text-red-500" />
                <h3 className="text-2xl font-bold">Solicita una Consulta</h3>
              </div>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      placeholder="Juan Pérez"
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Cargo
                    </label>
                    <input
                      type="text"
                      placeholder="CEO / Gerente"
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Nombre de la empresa"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Corporativo
                  </label>
                  <input
                    type="email"
                    placeholder="email@empresa.com"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="+593 99 999 9999"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ¿En qué podemos ayudarte?
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe brevemente tu proyecto o desafío empresarial..."
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-all shadow-lg"
                >
                  Enviar Solicitud
                </button>
                <p className="text-xs text-slate-400 text-center">
                  Al enviar este formulario aceptas nuestra política de privacidad
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-500 rounded flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-lg">Corporate Elite</div>
                  <div className="text-xs text-slate-400">Since 2003</div>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Consultoría estratégica de clase mundial para empresas líderes en Ecuador y Latinoamérica.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">Estrategia</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Transformación Digital</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Operaciones</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Gestión del Cambio</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-red-400 transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Equipo</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Casos de Éxito</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Insights</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>World Trade Center, Torre A</li>
                <li>Quito - Ecuador</li>
                <li className="pt-2">+593 2 400 5000</li>
                <li>consultas@corporateelite.ec</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              &copy; 2024 Corporate Elite Consulting. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-slate-400">
              <a href="#" className="hover:text-red-400 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-red-400 transition-colors">Términos</a>
              <a href="#" className="hover:text-red-400 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
