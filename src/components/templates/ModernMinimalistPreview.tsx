import image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4 from 'figma:asset/dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4.png';
import { Check, Calculator, FileText, TrendingUp, Shield, Users, Building2, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import whyChooseImage from "figma:asset/76e4fdfa0ea7e8b66d98d1b3a5e6a6f6b0aa4f0f.png";
import personaIcon from 'figma:asset/e3eb006a26139d3bfc7b4f75f5dd31b3597f611f.png';
import empresasIcon from 'figma:asset/8c5665948baaa16c94c0619965087d4a147f6f9e.png';
import auditoriaIcon from 'figma:asset/7b3c6b6368a9e1f5af91351f750d8eae15307583.png';
import legalesIcon from 'figma:asset/1752777d5b03629391190a6c6f02b14758212591.png';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

export default function ModernMinimalistPreview() {
  // 🎯 Handler para navegación suave
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a 
                href="#mm-inicio" 
                onClick={(e) => handleSmoothScroll(e, 'mm-inicio')}
                className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
              >
                Inicio
              </a>
              <a 
                href="#mm-servicios" 
                onClick={(e) => handleSmoothScroll(e, 'mm-servicios')}
                className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
              >
                Servicios
              </a>
              <a 
                href="#mm-precios" 
                onClick={(e) => handleSmoothScroll(e, 'mm-precios')}
                className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
              >
                Precios
              </a>
              <a 
                href="#mm-equipo" 
                onClick={(e) => handleSmoothScroll(e, 'mm-equipo')}
                className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
              >
                Equipo
              </a>
              <a 
                href="#mm-contacto" 
                onClick={(e) => handleSmoothScroll(e, 'mm-contacto')}
                className="bg-[#218089] text-white px-6 py-2 rounded-full hover:bg-[#134252] transition-colors cursor-pointer"
              >
                Contactar
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1565688527174-775059ac429c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjYwODUwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Equipo profesional de contadores" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="relative z-20 container mx-auto px-4 text-white">{/* Removed background gradient overlay */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Calculator className="size-5" />
            <span className="text-sm">Servicios Contables Profesionales</span>
          </div>
          <h1 className="text-5xl md:text-6xl mb-6 max-w-4xl mx-auto">
            El Contador EC
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-95">
            Asesoría contable y tributaria confiable para hacer crecer tu negocio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#mm-contacto" 
              onClick={(e) => handleSmoothScroll(e, 'mm-contacto')}
              className="bg-white text-[#218089] px-8 py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2 text-[16px] cursor-pointer"
            >
              <span>Solicitar Consultoría</span>
            </a>
            <a 
              href="#mm-precios" 
              onClick={(e) => handleSmoothScroll(e, 'mm-precios')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Ver Planes</span>
            </a>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/593999999999" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20BA5A] transition-all z-50 hover:scale-110"
      >
        <svg className="size-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      {/* Why Choose Us */}
      <section className="bg-gray-50 p-[0px]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4}
                alt="Contador profesional"
                className="relative rounded-2xl w-full"
              />
            </div>
            <div>
              <h2 className="text-4xl mb-6 text-[#134252]">
                ¿Por qué elegir El Contador EC?
              </h2>
              <p className="text-gray-600 mb-8">
                Somos un equipo de profesionales comprometidos con el éxito financiero de tu empresa, 
                brindando soluciones contables personalizadas y confiables.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                    <Shield className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2 text-[#134252]">Gestión Contable & Tributaria</h3>
                    <p className="text-gray-600 text-sm">
                      Manejo integral de tu contabilidad cumpliendo todas las normativas vigentes del SRI.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                    <TrendingUp className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2 text-[#134252]">Análisis Financiero Estratégico</h3>
                    <p className="text-gray-600 text-sm">
                      Reportes financieros detallados que te ayudan a tomar decisiones informadas para crecer.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                    <Users className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-2 text-[#134252]">Asesoría Personalizada</h3>
                    <p className="text-gray-600 text-sm">
                      Atención directa con expertos que entienden las necesidades específicas de tu industria.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="mm-servicios" className="py-20 bg-white mx-[0px] my-[-200px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-[#134252]">
              Soluciones Contables para Personas, Empresas y Auditorías
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Ofrecemos servicios integrales adaptados a cada etapa de tu negocio
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: "Finanzas",
                description: "Gestión financiera completa con reportes mensuales, análisis de flujo de caja y proyecciones.",
                image: personaIcon
              },
              {
                icon: Building2,
                title: "Empresas",
                description: "Servicios contables para empresas de todos los tamaños, incluyendo nómina y cumplimiento.",
                image: empresasIcon
              },
              {
                icon: Shield,
                title: "Auditoría Externa",
                description: "Auditorías independientes y objetivas que garantizan la transparencia de tus estados financieros.",
                image: auditoriaIcon
              },
              {
                icon: Calculator,
                title: "Declaraciones",
                description: "Preparación y presentación de declaraciones tributarias mensuales y anuales ante el SRI.",
                image: legalesIcon
              },
              {
                icon: TrendingUp,
                title: "Consultoría",
                description: "Asesoría estratégica para optimizar tu carga tributaria y mejorar la rentabilidad.",
                image: personaIcon
              },
              {
                icon: Users,
                title: "Capacitación",
                description: "Formación continua para tu equipo en temas contables, tributarios y financieros.",
                image: personaIcon
              }
            ].map((solution, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-[#134252] to-[#218089] p-8 rounded-2xl text-white hover:scale-105 transition-transform shadow-xl group text-center flex flex-col items-center"
              >
                <img 
                  src={solution.image} 
                  alt={solution.title}
                  className="size-32 mb-4 group-hover:scale-110 transition-transform object-contain"
                />
                <h3 className="text-xl mb-3">{solution.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="mm-precios" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-[0px] px-4 my-[80px]">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-[#218089] px-4 py-2 rounded-full mb-4 text-sm">
              Precios Transparentes
            </div>
            <h2 className="text-4xl mb-4 text-[#134252]">
              Mantén tu Empresa en Orden con Nuestras Soluciones
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Elige el plan que mejor se adapte a las necesidades de tu negocio
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Plan 1 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 hover:border-[#218089] transition-all">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Shield className="size-8 text-[#218089]" />
                </div>
                <h3 className="text-2xl mb-2 text-[#134252]">Auditoría Externa</h3>
                <p className="text-gray-600 text-sm">Auditorías independientes</p>
              </div>
              <div className="text-center mb-6">
                <div className="text-sm text-gray-500 mb-1">Desde</div>
                <div className="text-5xl text-[#134252]">$600</div>
                <div className="text-gray-500 text-sm">Por proyecto</div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Auditoría de estados financieros",
                  "Revisin de controles internos",
                  "Informe detallado de hallazgos",
                  "Recomendaciones de mejora",
                  "Cumplimiento normativo"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="size-5 text-[#218089] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white border-2 border-[#218089] text-[#218089] py-3 rounded-full hover:bg-[#218089] hover:text-white transition-colors">
                Contactar un Asesor
              </button>
            </div>

            {/* Plan 2 - Featured */}
            <div className="bg-gradient-to-br from-[#134252] to-[#218089] rounded-2xl shadow-2xl p-8 text-white transform scale-105 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff5459] text-white px-6 py-1 rounded-full text-sm">
                Más Popular
              </div>
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                  <Building2 className="size-8 text-white" />
                </div>
                <h3 className="text-2xl mb-2">Flores Empresas</h3>
                <p className="text-white/90 text-sm">Gestión contable completa</p>
              </div>
              <div className="text-center mb-6">
                <div className="text-sm text-white/70 mb-1">Desde</div>
                <div className="text-5xl">$150</div>
                <div className="text-white/70 text-sm">Mensual</div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Contabilidad mensual completa",
                  "Declaraciones de impuestos",
                  "Anexos y reportes SRI",
                  "Asesoría tributaria ilimitada",
                  "Análisis financiero mensual",
                  "Soporte prioritario"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="size-5 text-white flex-shrink-0 mt-0.5" />
                    <span className="text-white/95">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white text-[#218089] py-3 rounded-full hover:bg-gray-100 transition-colors">
                Contactar un Asesor
              </button>
            </div>

            {/* Plan 3 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 hover:border-[#218089] transition-all">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Users className="size-8 text-[#218089]" />
                </div>
                <h3 className="text-2xl mb-2 text-[#134252]">Pequeños</h3>
                <p className="text-gray-600 text-sm">Para emprendedores</p>
              </div>
              <div className="text-center mb-6">
                <div className="text-sm text-gray-500 mb-1">Desde</div>
                <div className="text-5xl text-[#134252]">$120</div>
                <div className="text-gray-500 text-sm">Mensual</div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Facturación electrónica",
                  "Declaraciones básicas",
                  "Anexo transaccional",
                  "Asesoría contable mensual",
                  "Revisión de gastos"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="size-5 text-[#218089] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white border-2 border-[#218089] text-[#218089] py-3 rounded-full hover:bg-[#218089] hover:text-white transition-colors">
                Contactar un Asesor 
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="mm-equipo" className="py-20 bg-[#134252] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Conoce a Nuestro Equipo</h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Profesionales certificados comprometidos con tu éxito financiero
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                name: "María González",
                role: "Contadora CPA",
                image: "https://images.unsplash.com/photo-1736939681295-bb2e6759dddc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
              },
              {
                name: "Carlos Mendoza",
                role: "Auditor Senior",
                image: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
              },
              {
                name: "Ana Rodríguez",
                role: "Asesora Tributaria",
                image: "https://images.unsplash.com/photo-1713947503588-8ff8196dc4a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
              },
              {
                name: "Luis Torres",
                role: "Contador Financiero",
                image: "https://images.unsplash.com/photo-1619418602850-35ad20aa1700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
              }
            ].map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#134252] to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg mb-1">{member.name}</h3>
                    <p className="text-white/80 text-sm">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-[#134252]">Lo que dicen nuestros clientes</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Testimonios reales de empresas que confiaron en nosotros
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                image: "https://images.unsplash.com/photo-1574085727801-3992ff7ab11b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
                name: "Restaurant El Sabor",
                text: "Excelente servicio. Nos ayudaron a organizar toda nuestra contabilidad."
              },
              {
                image: "https://images.unsplash.com/photo-1650784854790-fb6c2ed400d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
                name: "Tech Solutions SAS",
                text: "Profesionales confiables que siempre están disponibles para asesorarnos."
              },
              {
                image: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
                name: "Importadora XYZ",
                text: "Gracias a ellos, nuestras declaraciones siempre están al día y sin problemas."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#218089]/20"></div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-[#134252]">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information with Map */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-[#134252]">Encuéntranos</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visítanos en nuestra oficina o contáctanos por los medios de tu preferencia
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Contact Information Column */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl mb-6 text-[#134252]">Información de Contacto</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                      <Phone className="size-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg mb-1 text-[#134252]">Teléfono</h4>
                      <p className="text-gray-600">+593 99 999 9999</p>
                      <p className="text-gray-600">+593 2 XXX XXXX</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                      <Mail className="size-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg mb-1 text-[#134252]">Email</h4>
                      <p className="text-gray-600">info@elcontadorec.com</p>
                      <p className="text-gray-600">contacto@elcontadorec.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                      <MapPin className="size-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg mb-1 text-[#134252]">Dirección</h4>
                      <p className="text-gray-600">Av. Amazonas N21-147 y Roca</p>
                      <p className="text-gray-600">Edificio Rio Amazonas, Piso 5</p>
                      <p className="text-gray-600">Quito, Ecuador</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h4 className="text-lg mb-4 text-[#134252]">Horario de Atención</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Lunes - Viernes:</span>
                    <span className="text-[#134252]">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábados:</span>
                    <span className="text-[#134252]">9:00 AM - 1:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingos:</span>
                    <span className="text-gray-400">Cerrado</span>
                  </div>
                </div>
              </div>
              
              {/* Redes Sociales */}
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h4 className="text-lg mb-4 text-[#134252]">Síguenos</h4>
                <div className="flex gap-4 justify-center">
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Facebook"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Instagram"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#0A66C2] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Twitter/X"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Column */}
            <div className="h-full min-h-[500px]">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7938094347805!2d-78.48892492426884!3d-0.18036069977073967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a0a98db5ec7%3A0x8e1e0b7e5b3a5c6e!2sAv.%20Amazonas%2C%20Quito%20170143%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1702000000000!5m2!1ses!2sec"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación El Contador EC"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="mm-contacto" className="py-20 bg-gradient-to-br from-[#134252] to-[#218089] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl mb-6">¿Listo para ordenar tus finanzas?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Agenda una consultoría gratuita y descubre cómo podemos ayudarte
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/593999999999" 
              className="bg-[#25D366] text-white px-8 py-4 rounded-full hover:bg-[#20BA5A] transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Escribir por WhatsApp
            </a>
            <a href="mailto:info@elcontadorec.com" className="bg-white text-[#218089] px-8 py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2">
              <Mail className="size-5" />
              Enviar Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a1f28] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>
              <p className="text-white/70 text-sm">
                Tu aliado estratégico en servicios contables y tributarios
              </p>
            </div>
            <div>
              <h4 className="mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Contabilidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auditoría</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Consultoría</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Declaraciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Equipo</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Contacto</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <Phone className="size-4 flex-shrink-0 mt-0.5" />
                  <span>+593 99 999 9999</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="size-4 flex-shrink-0 mt-0.5" />
                  <span>info@elcontadorec.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="size-4 flex-shrink-0 mt-0.5" />
                  <span>Quito, Ecuador</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/70">
              © 2024 El Contador EC. Todos los derechos reservados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="size-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="size-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Linkedin className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}