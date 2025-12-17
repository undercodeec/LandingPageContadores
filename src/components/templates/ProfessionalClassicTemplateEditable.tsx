import { Phone, Mail, FileText, BarChart3, Calculator, Users, Building2, TrendingUp, FileCheck, Briefcase, HelpCircle, Send, MapPin, Clock, Home, ChevronDown, ChevronUp, MessageCircle, Upload } from 'lucide-react';
import { useState, useCallback, createContext, useContext } from 'react';
import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { EditableColor } from '../editor/EditableColor';
import { EditableButton } from '../editor/EditableButton';
import { CustomWidgets } from '../editor/CustomWidgets';
import { CustomSectionsArea } from '../editor/CustomSectionsArea';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { DraggableSection } from '../editor/DraggableSection';

// Definir tipos de secciones
type SectionKey = 'hero' | 'quicklinks' | 'services' | 'about' | 'taxlaws' | 'contact' | 'widgets' | 'custom';

// Contexto para scroll automático
interface ScrollContextValue {
  setScrollDirection: (direction: 'up' | 'down' | null) => void;
}

const ScrollContext = createContext<ScrollContextValue | undefined>(undefined);

export function useScrollContext() {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScrollContext debe usarse dentro de ScrollContext.Provider');
  }
  return context;
}

export function ProfessionalClassicTemplateEditable() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const { editMode } = useTemplateEditor();
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);

  // Estado para el orden de las secciones
  const [sectionOrder, setSectionOrder] = useState<SectionKey[]>([
    'hero',
    'quicklinks',
    'services',
    'about',
    'taxlaws',
    'contact',
    'widgets',
    'custom',
  ]);

  // Función para mover secciones
  const moveSection = useCallback((dragIndex: number, hoverIndex: number) => {
    setSectionOrder((prevOrder) => {
      const newOrder = [...prevOrder];
      const [movedSection] = newOrder.splice(dragIndex, 1);
      newOrder.splice(hoverIndex, 0, movedSection);
      return newOrder;
    });
  }, []);

  const toggleService = (serviceId: number) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  const handleWhatsApp = () => {
    const phoneNumber = '593999999999';
    const message = encodeURIComponent('Hola, me interesa obtener información sobre sus servicios contables.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className={`min-h-screen bg-white ${editMode ? 'pt-16' : ''}`}>
      {/* Top Navigation Bar */}
      <EditableColor id="navbar-bg" defaultColor="#1a3a52" type="background">
        <nav className="text-white py-3 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <EditableImage
                id="company-logo"
                defaultUrl="https://images.unsplash.com/photo-1660071155921-7204712d7d1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhY2NvdW50aW5nJTIwbG9nb3xlbnwxfHx8fDE3NjU5MTUzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Logo de la empresa"
                className="w-12 h-12 rounded object-cover bg-white"
                maxWidth={500}
                maxHeight={500}
              />
            </div>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 text-sm">
              <a 
                href="#inicio" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <Home size={14} />
                <EditableText
                  id="nav-link-inicio"
                  defaultContent="Inicio"
                  tag="span"
                />
              </a>
              <a 
                href="#sobre-nosotros" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <Users size={14} />
                <EditableText
                  id="nav-link-sobre-nosotros"
                  defaultContent="Sobre Nosotros"
                  tag="span"
                />
              </a>
              <a 
                href="#servicios" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <Briefcase size={14} />
                <EditableText
                  id="nav-link-servicios"
                  defaultContent="Servicios"
                  tag="span"
                />
              </a>
              <a 
                href="#contacto" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <Phone size={14} />
                <EditableText
                  id="nav-link-contacto"
                  defaultContent="Contáctanos"
                  tag="span"
                />
              </a>
            </div>

            {/* Action Button */}
            <div className="flex items-center gap-3">
              <EditableButton
                id="nav-cta-button"
                defaultColor="#f97316"
                defaultBorderRadius="4px"
                defaultAction={{
                  type: 'phone',
                  phoneNumber: '+593999999999'
                }}
                className="px-5 py-2 text-white text-sm font-semibold transition-colors flex items-center gap-2"
                onClick={handleWhatsApp}
                panelPosition="left"
              >
                <Phone size={16} />
                <EditableText
                  id="nav-button-text"
                  defaultContent="LLAMAR AHORA"
                  tag="span"
                />
              </EditableButton>
            </div>
          </div>
        </nav>
      </EditableColor>

      {/* Hero Section */}
      <section id="inicio" className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <EditableImage
            id="hero-background"
            defaultUrl="https://images.unsplash.com/photo-1699441206677-40330fa8e393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHN1bnNldCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2NTkxMDI0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1a3a52]/70 pointer-events-none"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <EditableText
            id="hero-title"
            defaultContent="No tiene que enfrentar sus impuestos solo."
            className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight"
            tag="h1"
          />
          <EditableText
            id="hero-subtitle"
            defaultContent="Ese es nuestro trabajo."
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            tag="span"
          />
          
          <EditableButton
            id="hero-cta-button"
            defaultColor="#f97316"
            defaultBorderRadius="4px"
            defaultAction={{
              type: 'whatsapp',
              whatsappNumber: '593999999999',
              whatsappMessage: 'Hola, me gustaría agendar una consulta sobre sus servicios contables.'
            }}
            className="mt-8 px-10 py-4 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            panelPosition="left"
          >
            <EditableText
              id="hero-button"
              defaultContent="AGENDAR UNA CONSULTA"
              tag="span"
            />
          </EditableButton>

          <div className="mt-6">
            <EditableText
              id="hero-contact-text"
              defaultContent="¿Tiene preguntas? Llámenos al (212) 714-0655"
              className="text-lg text-gray-200"
              tag="p"
            />
            <EditableText
              id="hero-help-text"
              defaultContent="Estamos aquí para ayudarle. Le guiaremos en el camino."
              className="text-sm text-gray-200 mt-2"
              tag="span"
            />
            
            {/* Botón visible para cambiar imagen de fondo - solo en modo edición */}
            {editMode && (
              <div className="mt-6">
                <button
                  onClick={() => {
                    const img = document.querySelector('[alt="Hero background"]') as HTMLImageElement;
                    img?.click();
                  }}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/50 rounded-lg flex items-center gap-2 mx-auto transition-all shadow-lg hover:shadow-xl"
                >
                  <Upload size={18} />
                  Cambiar Imagen de Fondo
                </button>
              </div>
            )}
          </div>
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
                  <EditableText
                    id="service-individual-title"
                    defaultContent="Servicios Para Individuos"
                    className="text-2xl font-bold text-gray-900 mb-2"
                    tag="h3"
                  />
                  <EditableText
                    id="service-individual-desc"
                    defaultContent="Ofrecemos servicios contables integrales y confiables para individuos."
                    className="text-gray-600 mb-3"
                    tag="p"
                  />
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
              
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 1 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <EditableText
                    id="service-individual-feature-1"
                    defaultContent="Declaración de Impuestos Personal: Maximizamos sus deducciones y aseguramos el cumplimiento total con las regulaciones del SRI."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-individual-feature-2"
                    defaultContent="Planificación Financiera: Estrategias personalizadas para alcanzar sus metas financieras a corto y largo plazo."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-individual-feature-3"
                    defaultContent="Asesoría de Inversiones: Orientación experta para optimizar su cartera de inversiones y reducir su carga tributaria."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-individual-feature-4"
                    defaultContent="Representación ante el SRI: Le defendemos en auditorías y procesos de revisión tributaria."
                    className="text-gray-700"
                    tag="p"
                  />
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
                  <EditableText
                    id="service-business-title"
                    defaultContent="Servicios Empresariales"
                    className="text-2xl font-bold text-gray-900 mb-2"
                    tag="h3"
                  />
                  <EditableText
                    id="service-business-desc"
                    defaultContent="Liberamos su valioso tiempo para que pueda volver a lo que hace mejor, administrar su negocio."
                    className="text-gray-600 mb-3"
                    tag="p"
                  />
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
              
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 2 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <EditableText
                    id="service-business-feature-1"
                    defaultContent="Contabilidad Corporativa: Gestión completa de sus libros contables con reportes mensuales detallados y análisis financiero."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-business-feature-2"
                    defaultContent="Nómina y Beneficios: Procesamiento de nómina, cálculo de beneficios sociales y cumplimiento de obligaciones laborales."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-business-feature-3"
                    defaultContent="Estados Financieros: Preparación de balances, estados de resultados y flujos de efectivo conforme a NIIF."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-business-feature-4"
                    defaultContent="Consultoría Estratégica: Análisis de costos, rentabilidad y proyecciones para la toma de decisiones informadas."
                    className="text-gray-700"
                    tag="p"
                  />
                </div>
              </div>
            </div>

            {/* Tax Services - continuación similar... */}
            <div className="bg-white rounded-lg shadow-md p-8 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <EditableText
                    id="service-tax-title"
                    defaultContent="Servicios Tributarios"
                    className="text-2xl font-bold text-gray-900 mb-2"
                    tag="h3"
                  />
                  <EditableText
                    id="service-tax-desc"
                    defaultContent="Brindamos soluciones tributarias muy eficientes, efectivas y de manera oportuna."
                    className="text-gray-600 mb-3"
                    tag="p"
                  />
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
              
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedService === 3 ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <EditableText
                    id="service-tax-feature-1"
                    defaultContent="Declaraciones Mensuales: IVA, Retenciones en la Fuente, ICE y otros impuestos presentados a tiempo sin errores."
                    className="text-gray-700"
                    tag="p"
                  />
                  <EditableText
                    id="service-tax-feature-2"
                    defaultContent="Impuesto a la Renta: Optimización de su carga tributaria mediante deducciones legales y créditos fiscales disponibles."
                    className="text-gray-700"
                    tag="p"
                  />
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
                  <EditableText
                    id="service-software-title"
                    defaultContent="Servicios de Software Contable"
                    className="text-2xl font-bold text-gray-900 mb-2"
                    tag="h3"
                  />
                  <EditableText
                    id="service-software-desc"
                    defaultContent="QuickBooks es el mejor software de contabilidad pequeño a mediano para su empresa."
                    className="text-gray-600 mb-3"
                    tag="p"
                  />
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
              <EditableImage
                id="about-image"
                defaultUrl="https://images.unsplash.com/photo-1758518727077-ffb66ffccced?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWxzJTIwb2ZmaWNlfGVufDF8fHx8MTc2NTkxMDI0OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Profesionales de negocios"
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <EditableText
                id="about-title"
                defaultContent="Goldline & Company CPA PC está licenciada en Ecuador y se especializa en Contabilidad."
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
                tag="h2"
              />
              <EditableText
                id="about-description-1"
                defaultContent="Hemos sido su socio contable experimentado y confiable por más de 15 años, ofreciendo un amplio abanico de servicios para dueños de negocios, ejecutivos e individuos independientes."
                className="text-lg text-gray-600 mb-4 leading-relaxed"
                tag="p"
              />
              <EditableText
                id="about-description-2"
                defaultContent="Nuestra misión es ayudar a nuestros clientes a mantener registros financieros y cumplir con sus obligaciones tributarias de manera eficiente y efectiva."
                className="text-lg text-gray-600 leading-relaxed"
                tag="p"
              />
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
              <EditableText
                id="tax-section-title"
                defaultContent="Las leyes tributarias de hoy son complicadas."
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
                tag="h2"
              />
              <EditableText
                id="tax-section-description"
                defaultContent="Presentar una declaración de impuestos puede parecer complicado. Si usted también se siente abrumado, desconcertado y confundido por todo lo que necesita hacer, entonces puede usar un programa de software como QuickBooks para ayudar con la contabilidad de su pequeña empresa."
                className="text-lg text-gray-600 leading-relaxed"
                tag="p"
              />
            </div>

            {/* Image */}
            <div>
              <EditableImage
                id="tax-section-image"
                defaultUrl="https://images.unsplash.com/photo-1762427907123-c7ab022a5de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwY2FsY3VsYXRvciUyMGRvY3VtZW50c3xlbnwxfHx8fDE3NjU4NjQwOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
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
          <div className="text-center mb-12">
            <EditableText
              id="contact-title"
              defaultContent="Contáctanos"
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              tag="h2"
            />
            <EditableText
              id="contact-subtitle"
              defaultContent="Estamos aqu�� para ayudarle con todas sus necesidades contables y tributarias. No dude en ponerse en contacto con nosotros."
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              tag="p"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                
                {/* Address */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Dirección</h4>
                    <EditableText
                      id="contact-address"
                      defaultContent="Av. Principal 123, Edificio Corporativo, Piso 5, Oficina 501, Quito, Ecuador"
                      className="text-gray-600"
                      tag="p"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Teléfono</h4>
                    <EditableText
                      id="contact-phone"
                      defaultContent="+593 99 999 9999"
                      className="text-gray-600"
                      tag="p"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                    <EditableText
                      id="contact-email"
                      defaultContent="info@goldlinecpa.com"
                      className="text-gray-600"
                      tag="p"
                    />
                  </div>
                </div>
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

      {/* Custom Widgets Section */}
      <CustomWidgets />

      {/* Custom Sections Area */}
      <CustomSectionsArea />

      {/* Footer */}
      <EditableColor id="footer-bg" defaultColor="#0f1f2e" type="background">
        <footer className="text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              {/* Columna 1: Sobre Nosotros */}
              <div>
                <EditableText
                  id="footer-title"
                  defaultContent="Goldline & Company"
                  className="text-2xl font-bold mb-4"
                  tag="h3"
                />
                <EditableText
                  id="footer-description"
                  defaultContent="Firma contable especializada con más de 15 años de experiencia brindando servicios de excelencia en contabilidad, tributación y asesoría financiera."
                  className="text-gray-400 text-sm leading-relaxed"
                  tag="p"
                />
              </div>

              {/* Columna 2: Enlaces Rápidos */}
              <div>
                <EditableText
                  id="footer-links-title"
                  defaultContent="Enlaces Rápidos"
                  className="text-xl font-bold mb-4"
                  tag="h4"
                />
                <div className="space-y-2">
                  <EditableText
                    id="footer-link-1"
                    defaultContent="→ Servicios"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                  <EditableText
                    id="footer-link-2"
                    defaultContent="→ Sobre Nosotros"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                  <EditableText
                    id="footer-link-3"
                    defaultContent="→ Contacto"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                  <EditableText
                    id="footer-link-4"
                    defaultContent="→ Blog"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                </div>
              </div>

              {/* Columna 3: Contacto */}
              <div>
                <EditableText
                  id="footer-contact-title"
                  defaultContent="Contacto"
                  className="text-xl font-bold mb-4"
                  tag="h4"
                />
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                    <EditableText
                      id="footer-address"
                      defaultContent="Av. Principal 123, Edificio Corporativo, Piso 5, Quito, Ecuador"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-teal-400 flex-shrink-0" />
                    <EditableText
                      id="footer-phone"
                      defaultContent="+593 99 999 9999"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-teal-400 flex-shrink-0" />
                    <EditableText
                      id="footer-email"
                      defaultContent="info@goldlinecpa.com"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-teal-400 flex-shrink-0" />
                    <EditableText
                      id="footer-hours"
                      defaultContent="Lun - Vie: 9:00 AM - 6:00 PM"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Separador */}
            <div className="border-t border-gray-700 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <EditableText
                  id="footer-copyright"
                  defaultContent="© 2025 Goldline & Company CPA PC. Todos los derechos reservados."
                  className="text-sm text-gray-400"
                  tag="p"
                />
                <div className="flex gap-4">
                  <EditableText
                    id="footer-privacy"
                    defaultContent="Política de Privacidad"
                    className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                    tag="span"
                  />
                  <span className="text-gray-600">|</span>
                  <EditableText
                    id="footer-terms"
                    defaultContent="Términos de Servicio"
                    className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                    tag="span"
                  />
                </div>
              </div>
            </div>
          </div>
        </footer>
      </EditableColor>

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-40 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          ¿Necesitas ayuda? Escríbenos
        </span>
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
      </button>
    </div>
  );
}