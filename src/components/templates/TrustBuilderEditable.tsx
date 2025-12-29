import { useState, useCallback, useEffect } from 'react';
import { Phone, Mail, MapPin, Shield, CheckCircle, FileCheck, Users, Briefcase, ClipboardCheck, TrendingUp, Award, BarChart3, FileSearch, Building2, Calculator, Target, Calendar, FileText, Building, UserCheck, Landmark } from 'lucide-react';
import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { EditableColor } from '../editor/EditableColor';
import { DraggableSection } from '../editor/DraggableSection';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

type SectionKey = 'header' | 'hero' | 'clients' | 'experience' | 'services' | 'cta' | 'contact' | 'footer';

export function TrustBuilderEditable() {
  const { editMode, updateSectionOrder, changes } = useTemplateEditor();
  const [activeService, setActiveService] = useState(0);
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(null);

  const [sectionOrder, setSectionOrder] = useState<SectionKey[]>([
    'header',
    'hero',
    'clients',
    'experience',
    'services',
    'cta',
    'contact',
    'footer',
  ]);

  // Cargar el orden guardado desde el contexto al montar el componente
  useEffect(() => {
    if (changes.sectionOrder.length > 0) {
      console.log('📋 Cargando orden guardado de secciones:', changes.sectionOrder);
      setSectionOrder(changes.sectionOrder as SectionKey[]);
    }
  }, []);

  const moveSection = useCallback((dragIndex: number, hoverIndex: number) => {
    setSectionOrder((prevOrder) => {
      const newOrder = [...prevOrder];
      const [movedSection] = newOrder.splice(dragIndex, 1);
      newOrder.splice(hoverIndex, 0, movedSection);
      
      updateSectionOrder(newOrder);
      
      return newOrder;
    });
  }, [updateSectionOrder]);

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

  const renderSection = (sectionId: SectionKey, index: number) => {
    const sectionComponents: Record<SectionKey, JSX.Element> = {
      header: (
        <header className={`bg-gradient-to-r from-blue-900 to-blue-800 text-white sticky z-50 shadow-lg ${editMode ? 'top-0 mb-16' : 'top-0'}`}>
          <div className="container mx-auto px-4">
            {/* Top Bar */}
            <div className="border-b border-blue-700 py-2">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2">
                    <Phone size={14} />
                    <EditableText id="tb-header-phone" defaultContent="+593 2 555 8888" />
                  </span>
                  <span className="flex items-center gap-2">
                    <Mail size={14} />
                    <EditableText id="tb-header-email" defaultContent="info@trustbuilder.ec" />
                  </span>
                </div>
                <div className="flex items-center gap-2 text-blue-200">
                  <Shield size={14} />
                  <span className="text-xs">
                    <EditableText id="tb-header-badge" defaultContent="Certificados IFAC | Registro Superintendencia" />
                  </span>
                </div>
              </div>
            </div>

            {/* Main Navigation */}
            <div className="flex items-center justify-between p-[0px]">
              <div className="flex items-center gap-3">
                <div className="w-50 h-32 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                  <EditableImage
                    id="tb-logo"
                    defaultUrl={logoSri}
                    alt="Logo"
                    className="w-full h-full object-contain"
                    allowResize={true}
                    maxWidth={300}
                    maxHeight={200}
                  />
                </div>
              </div>
              <nav className="hidden md:flex items-center gap-6">
                <a href="#inicio" className="hover:text-blue-300 transition-colors">
                  <EditableText id="tb-nav-inicio" defaultContent="Inicio" />
                </a>
                <a href="#servicios" className="hover:text-blue-300 transition-colors">
                  <EditableText id="tb-nav-servicios" defaultContent="Servicios" />
                </a>
                <a href="#nosotros" className="hover:text-blue-300 transition-colors">
                  <EditableText id="tb-nav-nosotros" defaultContent="Nosotros" />
                </a>
                <a href="#contacto" className="hover:text-blue-300 transition-colors">
                  <EditableText id="tb-nav-contacto" defaultContent="Contacto" />
                </a>
                <button className="px-6 py-2 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all">
                  <EditableText id="tb-nav-cta" defaultContent="Solicitar Auditoría" />
                </button>
              </nav>
            </div>
          </div>
        </header>
      ),
      hero: (
        <section id="inicio" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/95 to-blue-900/60 z-10"></div>
            <EditableImage
              id="tb-hero-bg"
              defaultUrl="https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBvZmZpY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc2NjQwMTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Equipo profesional"
              className="w-full h-full object-cover opacity-40"
              allowResize={true}
              maxWidth={1920}
              maxHeight={1080}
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
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <EditableText id="tb-hero-title1" defaultContent="Confianza a través de" />
                <span className="block text-green-400 mt-2">
                  <EditableText id="tb-hero-title2" defaultContent="Transparencia Total" />
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
                <EditableText id="tb-hero-subtitle" defaultContent="Servicios de auditoría y consultoría con los más altos estándares internacionales. Protegemos tus intereses con independencia e integridad profesional." />
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <button className="px-10 py-5 bg-green-500 text-white rounded-lg font-bold shadow-2xl hover:bg-green-600 transition-all hover:scale-105 text-lg">
                  <EditableText id="tb-hero-cta1" defaultContent="SOLICITAR COTIZACIÓN" />
                </button>
                <button className="px-10 py-5 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all text-lg">
                  <EditableText id="tb-hero-cta2" defaultContent="Conocer Servicios" />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-10 border-t-2 border-blue-700/50">
                <div>
                  <div className="text-5xl lg:text-6xl font-bold text-green-400 mb-2">
                    <EditableText id="tb-stat1-number" defaultContent="650+" />
                  </div>
                  <div className="text-sm lg:text-base text-blue-200">
                    <EditableText id="tb-stat1-text" defaultContent="Auditorías Realizadas" />
                  </div>
                </div>
                <div>
                  <div className="text-5xl lg:text-6xl font-bold text-green-400 mb-2">
                    <EditableText id="tb-stat2-number" defaultContent="12+" />
                  </div>
                  <div className="text-sm lg:text-base text-blue-200">
                    <EditableText id="tb-stat2-text" defaultContent="Años de Experiencia" />
                  </div>
                </div>
                <div>
                  <div className="text-5xl lg:text-6xl font-bold text-green-400 mb-2">
                    <EditableText id="tb-stat3-number" defaultContent="100%" />
                  </div>
                  <div className="text-sm lg:text-base text-blue-200">
                    <EditableText id="tb-stat3-text" defaultContent="Independencia Total" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
      clients: (
        <EditableColor id="tb-clients-bg" defaultColor="#ffffff" type="background">
          <section className="py-16 bg-gradient-to-b from-white to-gray-50 border-y border-gray-200">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-2">
                  <EditableText id="tb-clients-badge" defaultContent="Confían en Nosotros" />
                </p>
                <h3 className="text-2xl font-bold text-gray-800">
                  <EditableText id="tb-clients-title" defaultContent="Instituciones y Empresas que Auditamos" />
                </h3>
              </div>

              {/* Infinite Scroll Animation */}
              <div className="relative overflow-hidden">
                <div className="flex gap-12 items-center animate-scroll">
                  {/* First Set */}
                  {[
                    { icon: Building2, name: 'IESS' },
                    { icon: Shield, name: 'Ministerio del Trabajo' },
                    { icon: Calculator, name: 'SRI' },
                    { icon: Target, name: 'Superintendencia' },
                    { icon: Building2, name: 'Quito Turismo' },
                    { icon: Briefcase, name: 'Municipio Quito' },
                    { icon: Shield, name: 'Ministerio del Interior' },
                    { icon: Award, name: 'Ministerio de Salud' },
                  ].map((client, idx) => (
                    <div key={idx} className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                      <div className="text-center">
                        <client.icon className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                        <span className="text-xs font-bold text-gray-600">
                          <EditableText id={`tb-client-${idx}`} defaultContent={client.name} />
                        </span>
                      </div>
                    </div>
                  ))}
                  {/* Duplicate Set for Infinite Effect */}
                  {[
                    { icon: Building2, name: 'IESS' },
                    { icon: Shield, name: 'Ministerio del Trabajo' },
                    { icon: Calculator, name: 'SRI' },
                    { icon: Target, name: 'Superintendencia' },
                    { icon: Building2, name: 'Quito Turismo' },
                    { icon: Briefcase, name: 'Municipio Quito' },
                    { icon: Shield, name: 'Ministerio del Interior' },
                    { icon: Award, name: 'Ministerio de Salud' },
                  ].map((client, idx) => (
                    <div key={`tb-dup-${idx}`} className="flex-shrink-0 w-40 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                      <div className="text-center">
                        <client.icon className="w-16 h-16 text-blue-600 mx-auto mb-1" />
                        <span className="text-xs font-bold text-gray-600">
                          <EditableText id={`tb-client-dup-${idx}`} defaultContent={client.name} />
                        </span>
                      </div>
                    </div>
                  ))}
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
        </EditableColor>
      ),
      experience: (
        <EditableColor id="tb-experience-bg" defaultColor="#f0f9ff" type="background">
          <section className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100">
            <div className="container mx-auto px-4">
              <div className="max-w-7xl mx-auto bg-white/40 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-blue-100">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Content */}
                  <div>
                    <div className="inline-block px-4 py-2 bg-white border-2 border-blue-900 rounded-full text-xs font-bold text-blue-900 mb-6">
                      <EditableText id="tb-experience-badge" defaultContent="ESCRÍBENOS AHORA" />
                    </div>
                    
                    <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-8 leading-tight">
                      <EditableText id="tb-experience-title" defaultContent="experiencia en varias áreas e industrias" />
                    </h2>
                    
                    <p className="text-base text-blue-800 leading-relaxed">
                      <EditableText id="tb-experience-text" defaultContent="No solo nos adelantamos a tus necesidades fiscales y simplificamos el proceso de creación de SAS, sino que también refinamos tu estrategia tributaria para una optimización máxima. Ofrecemos una suite de servicios personalizados, incluidas alertas proactivas y un calendario fiscal diseñado a medida, garantizando que tu negocio no solo cumpla, sino que tengas la información necesaria para tomar decisiones financieras." />
                    </p>
                  </div>

                  {/* Right Content - List with Icons - Animated */}
                  <div className="relative h-96 overflow-hidden">
                    {/* Gradient Mask at Top */}
                    <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/80 via-white/40 to-transparent z-10 pointer-events-none"></div>
                    
                    {/* Scrolling Content */}
                    <div className="animate-scroll-vertical space-y-6">
                      {/* First Set */}
                      {[
                        { text: 'Freelancers', emoji: '🧑‍💼' },
                        { text: 'SAS Ecuador', emoji: '🚀' },
                        { text: 'PYMES', emoji: '' },
                        { text: 'Exportación', emoji: '' },
                        { text: 'Comercial', emoji: '🏪' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                          <span>
                            <EditableText id={`tb-industry-${idx}`} defaultContent={item.text} />
                          </span>
                          {item.emoji && <span className="text-3xl">{item.emoji}</span>}
                        </div>
                      ))}
                      
                      {/* Second Set - Duplicate for Infinite Effect */}
                      {[
                        { text: 'Freelancers', emoji: '🧑‍💼' },
                        { text: 'SAS Ecuador', emoji: '🚀' },
                        { text: 'PYMES', emoji: '' },
                        { text: 'Exportación', emoji: '' },
                        { text: 'Comercial', emoji: '🏪' },
                      ].map((item, idx) => (
                        <div key={`tb-dup-${idx}`} className="flex items-center gap-4 text-2xl lg:text-3xl font-bold text-blue-700/40">
                          <span>
                            <EditableText id={`tb-industry-dup-${idx}`} defaultContent={item.text} />
                          </span>
                          {item.emoji && <span className="text-3xl">{item.emoji}</span>}
                        </div>
                      ))}
                    </div>

                    {/* Gradient Mask at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/80 via-white/40 to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Animation Styles */}
            <style>{`
              @keyframes scroll-vertical {
                0% {
                  transform: translateY(0);
                }
                100% {
                  transform: translateY(-50%);
                }
              }
              .animate-scroll-vertical {
                animation: scroll-vertical 15s linear infinite;
              }
              .animate-scroll-vertical:hover {
                animation-play-state: paused;
              }
            `}</style>
          </section>
        </EditableColor>
      ),
      services: (
        <EditableColor id="tb-services-bg" defaultColor="#ffffff" type="background">
          <section id="servicios" className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
                  <EditableText id="tb-services-title" defaultContent="Nuestros Servicios" />
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  <EditableText id="tb-services-subtitle" defaultContent="Ofrecemos un portafolio completo de servicios de auditoría y consultoría adaptados a las necesidades de tu organización" />
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {services.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <div 
                      key={idx}
                      className="service-block bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all cursor-pointer group"
                      data-service-index={idx}
                    >
                      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-blue-900 mb-3">
                        <EditableText id={`tb-service-${idx}-title`} defaultContent={service.title} />
                      </h3>
                      <p className="text-gray-600 mb-4">
                        <EditableText id={`tb-service-${idx}-desc`} defaultContent={service.description} />
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>
                              <EditableText id={`tb-service-${idx}-feature-${i}`} defaultContent={feature} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      cta: (
        <EditableColor id="tb-cta-bg" defaultColor="#1e3a8a" type="background">
          <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  <EditableText id="tb-cta-title" defaultContent="¿Listo para una Auditoría Profesional?" />
                </h2>
                <p className="text-xl text-blue-100 mb-10">
                  <EditableText id="tb-cta-subtitle" defaultContent="Contáctanos hoy y descubre cómo podemos ayudarte a fortalecer la confianza en tu organización" />
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-10 py-5 bg-green-500 text-white rounded-lg font-bold shadow-2xl hover:bg-green-600 transition-all hover:scale-105 text-lg">
                    <EditableText id="tb-cta-button1" defaultContent="Solicitar Cotización" />
                  </button>
                  <button className="px-10 py-5 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all text-lg">
                    <EditableText id="tb-cta-button2" defaultContent="Hablar con un Experto" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      contact: (
        <EditableColor id="tb-contact-bg" defaultColor="#f9fafb" type="background">
          <section id="contacto" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-blue-900 mb-4">
                  <EditableText id="tb-contact-title" defaultContent="Contáctanos" />
                </h2>
                <p className="text-xl text-gray-600">
                  <EditableText id="tb-contact-subtitle" defaultContent="Estamos aquí para responder todas tus preguntas" />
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
                      <h4 className="font-bold text-gray-900 mb-2">
                        <EditableText id="tb-contact-phone-title" defaultContent="Teléfono" />
                      </h4>
                      <p className="text-gray-600 text-sm">
                        <EditableText id="tb-contact-phone1" defaultContent="+593 2 555 8888" />
                      </p>
                      <p className="text-gray-600 text-sm">
                        <EditableText id="tb-contact-phone2" defaultContent="+593 99 777 6666" />
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">
                        <EditableText id="tb-contact-email-title" defaultContent="Email" />
                      </h4>
                      <p className="text-gray-600 text-sm">
                        <EditableText id="tb-contact-email1" defaultContent="info@trustbuilder.ec" />
                      </p>
                      <p className="text-gray-600 text-sm">
                        <EditableText id="tb-contact-email2" defaultContent="contacto@trustbuilder.ec" />
                      </p>
                    </div>
                  </div>

                  {/* Dirección */}
                  <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">
                        <EditableText id="tb-contact-address-title" defaultContent="Dirección" />
                      </h4>
                      <p className="text-gray-600 text-sm">
                        <EditableText id="tb-contact-address1" defaultContent="Av. República 123" />
                      </p>
                      <p className="text-gray-600 text-sm">
                        <EditableText id="tb-contact-address2" defaultContent="Quito, Ecuador" />
                      </p>
                    </div>
                  </div>

                  {/* Redes Sociales */}
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-4">
                      <EditableText id="tb-contact-social-title" defaultContent="Síguenos en:" />
                    </h4>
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
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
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
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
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
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.797776944!2d-78.48771842507947!3d-0.1806532353203773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a1089f0cfad%3A0x7ec5f2cbcb47bc6!2sAv.%20Rep%C3%BAblica%2C%20Quito%2C%20Ecuador!5e0!3m2!1sen!2sus!4v1703087234567!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '500px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación"
                  ></iframe>
                </div>
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      footer: (
        <EditableColor id="tb-footer-bg" defaultColor="#1e3a8a" type="background">
          <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="tb-footer-col1-title" defaultContent="Servicios" />
                  </h3>
                  <ul className="space-y-2 text-sm text-blue-200">
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-service1" defaultContent="Auditoría Financiera" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-service2" defaultContent="Auditoría Interna" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-service3" defaultContent="Compliance" /></a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="tb-footer-col2-title" defaultContent="Empresa" />
                  </h3>
                  <ul className="space-y-2 text-sm text-blue-200">
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-company1" defaultContent="Nosotros" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-company2" defaultContent="Equipo" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-company3" defaultContent="Certificaciones" /></a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="tb-footer-col3-title" defaultContent="Legal" />
                  </h3>
                  <ul className="space-y-2 text-sm text-blue-200">
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-legal1" defaultContent="Privacidad" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-legal2" defaultContent="Términos" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="tb-footer-legal3" defaultContent="Ética" /></a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="tb-footer-col4-title" defaultContent="Contacto" />
                  </h3>
                  <ul className="space-y-2 text-sm text-blue-200">
                    <li><EditableText id="tb-footer-contact-phone" defaultContent="+593 2 555 8888" /></li>
                    <li><EditableText id="tb-footer-contact-email" defaultContent="info@trustbuilder.ec" /></li>
                    <li><EditableText id="tb-footer-contact-location" defaultContent="Quito, Ecuador" /></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-blue-700 pt-8 text-center text-sm text-blue-200">
                <p><EditableText id="tb-footer-copyright" defaultContent="© 2024 Trust Builder. Todos los derechos reservados." tag="span" /></p>
              </div>
            </div>
          </footer>
        </EditableColor>
      ),
    };

    const content = sectionComponents[sectionId];
    
    // Header y Footer son secciones fijas que no se pueden mover
    if (sectionId === 'header' || sectionId === 'footer') {
      return <div key={sectionId}>{content}</div>;
    }

    return (
      <DraggableSection
        key={sectionId}
        id={sectionId}
        index={index}
        onMove={moveSection}
        sectionName={sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}
      >
        {content}
      </DraggableSection>
    );
  };

  return (
    <div className={`min-h-screen bg-white ${editMode ? 'pt-28' : ''}`}>
      {sectionOrder.map((sectionId, index) => renderSection(sectionId, index))}
    </div>
  );
}

export default TrustBuilderEditable;