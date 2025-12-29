import { useState, useCallback, useEffect } from 'react';
import { Phone, Mail, MapPin, Shield, CheckCircle, FileCheck, Users, Briefcase, TrendingUp, Award, BarChart3, FileText, Calendar, Clock, Zap, Target, Settings, Rocket, DollarSign, ChevronRight, Lightbulb, ChevronDown, Calculator, MessageCircle } from 'lucide-react';
import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { EditableColor } from '../editor/EditableColor';
import { DraggableSection } from '../editor/DraggableSection';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { ExecutiveProForm } from '../forms/ExecutiveProForm';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

type SectionKey = 'header' | 'hero' | 'carousel' | 'features' | 'process' | 'faq' | 'contact' | 'footer';

export function ExecutiveProEditable() {
  const { editMode, updateSectionOrder, changes } = useTemplateEditor();
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const [sectionOrder, setSectionOrder] = useState<SectionKey[]>([
    'header',
    'hero',
    'carousel',
    'features',
    'process',
    'faq',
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

  // Datos del carrusel - Servicios Contables
  const carouselData = [
    {
      title: "Declaraciones de Impuestos",
      description: "Nos encargamos de todas tus declaraciones fiscales, tanto estatales como federales. Nuestro equipo de contadores certificados asegura que cumplas con todas las normativas y aproveches las deducciones disponibles para maximizar tus beneficios.",
      mainImage: "https://images.unsplash.com/photo-1762427354397-854a52e0ded7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBkb2N1bWVudHMlMjBmaW5hbmNpYWwlMjByZXBvcnRzJTIwZGVza3xlbnwxfHx8fDE3NjY0NTE3NjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image1: "https://images.unsplash.com/photo-1762319021727-c73a939c4f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwY2FsY3VsYXRvciUyMHBhcGVyd29ya3xlbnwxfHx8fDE3NjY0NTE3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image2: "https://images.unsplash.com/photo-1744473119469-905016183836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhbmFseXNpcyUyMGNoYXJ0c3xlbnwxfHx8fDE3NjY0MDEyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image3: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBjb25mZXJlbmNlfGVufDF8fHx8MTc2NjQ1MTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      image4: "https://images.unsplash.com/photo-1554224155-a1487473ffd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBmb3JtcyUyMHBhcGVyd29ya3xlbnwxfHx8fDE3NjY0NTE3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Contabilidad y Bookkeeping",
      description: "Mantenemos tus libros contables organizados y actualizados. Registramos cada transacción, conciliamos cuentas bancarias y generamos reportes financieros mensuales para que tengas control total de tus finanzas empresariales.",
      mainImage: "https://images.unsplash.com/photo-1646776174801-0d1918cb4d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29ra2VlcGluZyUyMGxlZGdlciUyMG9mZmljZXxlbnwxfHx8fDE3NjY0NDk3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image1: "https://images.unsplash.com/photo-1553484771-0a615f264d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwc29mdHdhcmUlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjY0NTE3Njd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image2: "https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjQ1MDg2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      image3: "https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBzdGF0ZW1lbnQlMjByZXBvcnR8ZW58MXx8fHwxNzY2NDUxNzY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      image4: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFjY291bnRpbmclMjBncmFwaHxlbnwxfHx8fDE3NjY0NTE3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Gestión de Nómina",
      description: "Procesamos la nómina de tus empleados de manera eficiente y puntual. Calculamos salarios, deducciones, impuestos sobre la nómina y generamos todos los reportes necesarios para cumplir con las regulaciones laborales y fiscales.",
      mainImage: "https://images.unsplash.com/photo-1634128222187-18eababc763d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXlyb2xsJTIwc2FsYXJ5JTIwZG9jdW1lbnRzfGVufDF8fHx8MTc2NjQ1MTc2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      image1: "https://images.unsplash.com/photo-1765020553734-2c050ddb9494?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRhbnQlMjBtZWV0aW5nfGVufDF8fHx8MTc2NjQyMjk0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      image2: "https://images.unsplash.com/photo-1589652739890-77a7733b8a23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhY2NvdW50YW50JTIwd29ya2luZ3xlbnwxfHx8fDE3NjY0NTE3NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image3: "https://images.unsplash.com/photo-1659241869140-3cb7cdff42fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGZpbmFuY2UlMjBsYXB0b3B8ZW58MXx8fHwxNzY2NDUxNzcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      image4: "https://images.unsplash.com/photo-1762151662378-f40e20901824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBjb25zdWx0YW50JTIwYWR2aXNvcnxlbnwxfHx8fDE3NjY0NTE3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Estados Financieros",
      description: "Preparamos estados financieros completos y precisos: balance general, estado de resultados y flujo de efectivo. Obtendrás información clara sobre la salud financiera de tu negocio para tomar decisiones estratégicas informadas.",
      mainImage: "https://images.unsplash.com/photo-1764231467854-db276777da58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMGRvY3VtZW50c3xlbnwxfHx8fDE3NjY0MDUxNDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image1: "https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhZHZpc29yJTIwY29uc3VsdGF0aW9ufGVufDF8fHx8MTc2NjQ1MTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      image2: "https://images.unsplash.com/photo-1762427354251-f008b64dbc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwc3RyYXRlZ3klMjBwbGFubmluZ3xlbnwxfHx8fDE3NjY0NTE3NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image3: "https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMG9mZmljZXxlbnwxfHx8fDE3NjY0NDk3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image4: "https://images.unsplash.com/photo-1762341118954-d0ce391674d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY2Mzc0MzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Consultoría Tributaria Personalizada",
      description: "Recibe asesoramiento experto en planificación fiscal y estrategias para optimizar tu carga tributaria. Nuestros consultores certificados te guían para aprovechar beneficios fiscales y evitar problemas con las autoridades tributarias.",
      mainImage: "https://images.unsplash.com/photo-1765438864227-288900d09d26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMGNvbnN1bHRhbnR8ZW58MXx8fHwxNzY2NDQ5NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      image1: "https://images.unsplash.com/photo-1762427354051-a9bdb181ae3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwcHJvZmVzc2lvbmFsJTIwb2ZmaWNlfGVufDF8fHx8MTc2NjQ0OTcxNHww&ixlib=rb-4.1.0&q=80&w=1080",
      image2: "https://images.unsplash.com/photo-1753955900083-b62ee8d97805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBwcmVwYXJhdGlvbiUyMGFjY291bnRhbnR8ZW58MXx8fHwxNzY2NDQ5NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      image3: "https://images.unsplash.com/photo-1763730512449-f1a505f432a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGZpbmFuY2lhbCUyMHN0YXRlbWVudHxlbnwxfHx8fDE3NjY0NDk3MTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      image4: "https://images.unsplash.com/photo-1713947503588-8ff8196dc4a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50YW50JTIwbGFwdG9wJTIwd29ya2luZ3xlbnwxfHx8fDE3NjY0NDk3MTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  // Datos de FAQ
  const faqData = [
    {
      question: "¿Qué servicios contables ofrecen?",
      answer: "Ofrecemos una amplia gama de servicios contables que incluyen: declaraciones de impuestos estatales y federales, contabilidad y bookkeeping, gestión de nómina, preparación de estados financieros, consultoría tributaria, auditorías internas, y asesoramiento en planificación financiera. Nuestro equipo está capacitado para atender tanto a pequeños negocios como a empresas medianas."
    },
    {
      question: "¿Cómo pueden ayudarme a reducir mis impuestos?",
      answer: "Nuestros contadores certificados realizan un análisis detallado de tu situación fiscal para identificar todas las deducciones y créditos tributarios disponibles. Implementamos estrategias de planificación fiscal proactivas, te asesoramos sobre el mejor momento para realizar ciertas transacciones y te ayudamos a estructurar tu negocio de la manera más eficiente desde el punto de vista fiscal."
    },
    {
      question: "¿Con qué frecuencia recibiré reportes financieros?",
      answer: "La frecuencia de los reportes financieros se adapta a tus necesidades. Generalmente ofrecemos reportes mensuales que incluyen balance general, estado de resultados y análisis de flujo de efectivo. También podemos proporcionar reportes semanales o trimestrales según lo requieras. Además, tienes acceso 24/7 a nuestro portal en línea donde puedes consultar el estado de tus finanzas en tiempo real."
    },
    {
      question: "¿Están certificados los contadores?",
      answer: "Sí, nuestro equipo está compuesto por Contadores Públicos Certificados (CPA) con licencias vigentes y años de experiencia en el campo. Todos nuestros profesionales participan regularmente en programas de educación continua para mantenerse actualizados con los últimos cambios en leyes fiscales y normas contables."
    },
    {
      question: "¿Cuánto tiempo toma procesar mis impuestos?",
      answer: "El tiempo de procesamiento depende de la complejidad de tu situación fiscal. Para declaraciones individuales simples, generalmente tardamos de 3 a 5 días hábiles. Para negocios o casos más complejos con múltiples fuentes de ingresos, el proceso puede tomar de 7 a 10 días hábiles. Siempre trabajamos para presentar tus declaraciones antes de las fechas límite y te mantenemos informado durante todo el proceso."
    },
    {
      question: "¿Qué necesito para empezar a trabajar con ustedes?",
      answer: "Para comenzar, necesitarás proporcionarnos información básica sobre tu negocio o situación personal: identificación fiscal (EIN o SSN), estados de cuenta bancarios, registros de ingresos y gastos, declaraciones de impuestos anteriores (si las hay), y cualquier documentación relevante a tu actividad comercial. Programaremos una consulta inicial gratuita para entender tus necesidades y diseñar un plan de servicios personalizado."
    },
    {
      question: "¿Ofrecen soporte durante auditorías del IRS?",
      answer: "Absolutamente. Ofrecemos representación completa ante el IRS en caso de auditorías o disputas fiscales. Nuestros CPAs te acompañarán durante todo el proceso, prepararán toda la documentación necesaria, se comunicarán directamente con el IRS en tu nombre y trabajarán para resolver cualquier problema de la manera más favorable posible."
    },
    {
      question: "¿Sus servicios incluyen planificación financiera?",
      answer: "Sí, además de los servicios contables tradicionales, ofrecemos consultoría en planificación financiera empresarial. Esto incluye análisis de rentabilidad, proyecciones financieras, presupuestación, gestión de flujo de efectivo, y asesoramiento para decisiones de inversión o expansión. Nuestro objetivo es ser tu socio estratégico para el crecimiento sostenible de tu negocio."
    }
  ];

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? carouselData.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === carouselData.length - 1 ? 0 : prev + 1));
  };

  const currentSlide = carouselData[activeSlide];

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const renderSection = (sectionId: SectionKey, index: number) => {
    const sectionComponents: Record<SectionKey, JSX.Element> = {
      header: (
        <EditableColor id="ep-header-bg" defaultColor="#ffffff" type="background">
          <header className="sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4 md:px-6">
              <div className="flex items-center justify-between h-16 md:h-20">
                <div className="flex items-center gap-3">
                  <EditableImage
                      id="ep-logo"
                      defaultUrl={logoSri}
                      alt="Executive Pro Logo"
                      className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover"
                      maxWidth={200}
                      maxHeight={200}
                  />
                  <div>
                    <EditableText
                      id="ep-logo-text"
                      defaultContent="Executive Pro"
                      className="text-xl md:text-2xl text-blue-600"
                    />
                  </div>
                </div>
                <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
                  <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">
                    <EditableText id="ep-nav-inicio" defaultContent="Inicio" />
                  </a>
                  <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition-colors">
                    <EditableText id="ep-nav-servicios" defaultContent="Servicios" />
                  </a>
                  <a href="#nosotros" className="text-gray-700 hover:text-blue-600 transition-colors">
                    <EditableText id="ep-nav-nosotros" defaultContent="Nosotros" />
                  </a>
                  <a href="#contacto" className="text-gray-700 hover:text-blue-600 transition-colors">
                    <EditableText id="ep-nav-contacto" defaultContent="Contacto" />
                  </a>
                  <a href="#contacto" className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md">
                    <EditableText id="ep-nav-cta" defaultContent="Consulta Gratis" />
                  </a>
                </nav>
              </div>
            </div>
          </header>
        </EditableColor>
      ),
      hero: (
        <section id="inicio" className="relative py-16 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <EditableImage
              id="ep-hero-bg"
              defaultUrl="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMG9mZmljZXxlbnwxfHx8fDE3NjY0NDk3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Hero Background"
              className="w-full h-full object-cover"
              allowResize={true}
              maxWidth={1920}
              maxHeight={1080}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/70"></div>
          </div>
          
          {/* Content */}
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Columna Izquierda - Texto */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  <EditableText id="ep-hero-title1" defaultContent="Servicios Contables " />
                  <span className="text-blue-300">
                    <EditableText id="ep-hero-title2" defaultContent="Profesionales" />
                  </span>
                </h1>
                <p className="text-lg text-gray-100 mb-6">
                  <EditableText id="ep-hero-subtitle" defaultContent="Expertos en contabilidad, impuestos y finanzas para el éxito de tu negocio" />
                </p>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <span className="text-sm text-white">
                      <EditableText id="ep-hero-badge1" defaultContent="+15 Años" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <span className="text-sm text-white">
                      <EditableText id="ep-hero-badge2" defaultContent="Expertos CPA" />
                    </span>
                  </div>
                </div>
                {/* Trust badges */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-xs text-gray-600">
                      <EditableText id="ep-hero-trust1" defaultContent="Certificados" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-xs text-gray-600">
                      <EditableText id="ep-hero-trust2" defaultContent="Confiables" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-xs text-gray-600">
                      <EditableText id="ep-hero-trust3" defaultContent="Transparentes" />
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Columna Derecha - Formulario */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <ExecutiveProForm />
              </div>
            </div>
          </div>
        </section>
      ),
      carousel: (
        <EditableColor id="ep-carousel-bg" defaultColor="#f9fafb" type="background">
          <section id="servicios" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <EditableText id="ep-carousel-title" defaultContent="Nuestros Servicios Especializados" />
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  <EditableText id="ep-carousel-subtitle" defaultContent="Soluciones contables completas para todas tus necesidades empresariales" />
                </p>
              </div>

              {/* Carousel */}
              <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-8 p-8">
                    {/* Left - Text Content */}
                    <div className="flex flex-col justify-center">
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">
                        <EditableText id={`ep-slide-${activeSlide}-title`} defaultContent={currentSlide.title} />
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        <EditableText id={`ep-slide-${activeSlide}-desc`} defaultContent={currentSlide.description} />
                      </p>

                      {/* Navigation Buttons */}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={handlePrevSlide}
                          className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                        >
                          <ChevronRight className="w-6 h-6 rotate-180" />
                        </button>
                        <button
                          onClick={handleNextSlide}
                          className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-2">
                          {carouselData.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSlide(idx)}
                              className={`w-2 h-2 rounded-full transition-all ${
                                idx === activeSlide ? 'bg-blue-600 w-8' : 'bg-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right - Images Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <EditableImage
                          id={`ep-slide-${activeSlide}-main`}
                          defaultUrl={currentSlide.mainImage}
                          alt="Servicio principal"
                          className="w-full h-48 object-cover rounded-xl"
                          allowResize={true}
                          maxWidth={800}
                          maxHeight={400}
                        />
                      </div>
                      <EditableImage
                        id={`ep-slide-${activeSlide}-img1`}
                        defaultUrl={currentSlide.image1}
                        alt="Detalle 1"
                        className="w-full h-32 object-cover rounded-xl"
                        allowResize={true}
                        maxWidth={400}
                        maxHeight={300}
                      />
                      <EditableImage
                        id={`ep-slide-${activeSlide}-img2`}
                        defaultUrl={currentSlide.image2}
                        alt="Detalle 2"
                        className="w-full h-32 object-cover rounded-xl"
                        allowResize={true}
                        maxWidth={400}
                        maxHeight={300}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      features: (
        <EditableColor id="ep-features-bg" defaultColor="#ffffff" type="background">
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <EditableText id="ep-features-title" defaultContent="¿Por Qué Elegirnos?" />
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  <EditableText id="ep-features-subtitle" defaultContent="Experiencia, confiabilidad y resultados garantizados" />
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {[
                  { icon: Shield, title: 'Certificaciones Profesionales', desc: 'Contadores certificados (CPA) con licencias vigentes' },
                  { icon: Zap, title: 'Respuesta Rápida', desc: 'Atención prioritaria y soluciones ágiles' },
                  { icon: Target, title: 'Resultados Comprobados', desc: 'Miles de clientes satisfechos desde 2008' },
                  { icon: DollarSign, title: 'Optimización Fiscal', desc: 'Estrategias para maximizar tus beneficios' },
                  { icon: Clock, title: 'Disponibilidad 24/7', desc: 'Portal online para consultas en cualquier momento' },
                  { icon: Award, title: 'Garantía de Calidad', desc: 'Respaldamos nuestro trabajo al 100%' },
                ].map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div key={idx} className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all">
                      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        <EditableText id={`ep-feature-${idx}-title`} defaultContent={feature.title} />
                      </h3>
                      <p className="text-gray-600">
                        <EditableText id={`ep-feature-${idx}-desc`} defaultContent={feature.desc} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      process: (
        <EditableColor id="ep-process-bg" defaultColor="#eff6ff" type="background">
          <section className="py-20 bg-blue-50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <EditableText id="ep-process-title" defaultContent="Proceso Simple en 4 Pasos" />
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  <EditableText id="ep-process-subtitle" defaultContent="Trabajar con nosotros es fácil y directo" />
                </p>
              </div>

              <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {[
                  { icon: MessageCircle, title: 'Contacto Inicial', desc: 'Agenda una consulta gratuita' },
                  { icon: FileText, title: 'Evaluación', desc: 'Analizamos tu situación contable' },
                  { icon: Settings, title: 'Implementación', desc: 'Configuramos tus servicios' },
                  { icon: Rocket, title: 'Resultados', desc: 'Disfruta de finanzas organizadas' },
                ].map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="text-center">
                      <div className="relative mb-6">
                        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-blue-600 border-2 border-blue-600">
                          {idx + 1}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        <EditableText id={`ep-step-${idx}-title`} defaultContent={step.title} />
                      </h3>
                      <p className="text-gray-600">
                        <EditableText id={`ep-step-${idx}-desc`} defaultContent={step.desc} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      faq: (
        <EditableColor id="ep-faq-bg" defaultColor="#ffffff" type="background">
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  <EditableText id="ep-faq-title" defaultContent="Preguntas Frecuentes" />
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  <EditableText id="ep-faq-subtitle" defaultContent="Respuestas a las dudas más comunes" />
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-4">
                {faqData.map((faq, idx) => (
                  <div key={idx} className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-all">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-lg font-semibold text-gray-900">
                        <EditableText id={`ep-faq-${idx}-q`} defaultContent={faq.question} />
                      </span>
                      <ChevronDown
                        className={`w-6 h-6 text-blue-600 transition-transform ${
                          expandedFaq === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFaq === idx && (
                      <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                        <EditableText id={`ep-faq-${idx}-a`} defaultContent={faq.answer} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      contact: (
        <EditableColor id="ep-contact-bg" defaultColor="#1e40af" type="background">
          <section id="contacto" className="py-20 bg-blue-700 text-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  <EditableText id="ep-contact-title" defaultContent="¿Listo para Mejorar tus Finanzas?" />
                </h2>
                <p className="text-xl text-blue-100 mb-10">
                  <EditableText id="ep-contact-subtitle" defaultContent="Agenda una consulta gratuita hoy mismo" />
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:+593999999999"
                    className="px-10 py-5 bg-white text-blue-700 rounded-lg font-bold shadow-2xl hover:bg-gray-100 transition-all hover:scale-105 text-lg inline-block"
                  >
                    <EditableText id="ep-contact-cta1" defaultContent="Llamar Ahora" />
                  </a>
                  <a
                    href="https://wa.me/593999999999"
                    className="px-10 py-5 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-all text-lg inline-block"
                  >
                    <EditableText id="ep-contact-cta2" defaultContent="WhatsApp" />
                  </a>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                  <div>
                    <Phone className="w-8 h-8 mx-auto mb-3" />
                    <h4 className="font-bold mb-2">
                      <EditableText id="ep-contact-phone-title" defaultContent="Teléfono" />
                    </h4>
                    <p className="text-blue-100">
                      <EditableText id="ep-contact-phone" defaultContent="+593 99 999 9999" />
                    </p>
                  </div>
                  <div>
                    <Mail className="w-8 h-8 mx-auto mb-3" />
                    <h4 className="font-bold mb-2">
                      <EditableText id="ep-contact-email-title" defaultContent="Email" />
                    </h4>
                    <p className="text-blue-100">
                      <EditableText id="ep-contact-email" defaultContent="info@executivepro.ec" />
                    </p>
                  </div>
                  <div>
                    <MapPin className="w-8 h-8 mx-auto mb-3" />
                    <h4 className="font-bold mb-2">
                      <EditableText id="ep-contact-address-title" defaultContent="Ubicación" />
                    </h4>
                    <p className="text-blue-100">
                      <EditableText id="ep-contact-address" defaultContent="Quito, Ecuador" />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      footer: (
        <EditableColor id="ep-footer-bg" defaultColor="#111827" type="background">
          <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="ep-footer-col1-title" defaultContent="Servicios" />
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-service1" defaultContent="Declaraciones de Impuestos" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-service2" defaultContent="Contabilidad" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-service3" defaultContent="Nómina" /></a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="ep-footer-col2-title" defaultContent="Empresa" />
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-company1" defaultContent="Nosotros" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-company2" defaultContent="Equipo" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-company3" defaultContent="Testimonios" /></a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="ep-footer-col3-title" defaultContent="Legal" />
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-legal1" defaultContent="Privacidad" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-legal2" defaultContent="Términos" /></a></li>
                    <li><a href="#" className="hover:text-white transition-colors"><EditableText id="ep-footer-legal3" defaultContent="Cookies" /></a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4">
                    <EditableText id="ep-footer-col4-title" defaultContent="Contacto" />
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><EditableText id="ep-footer-contact-phone" defaultContent="+593 99 999 9999" /></li>
                    <li><EditableText id="ep-footer-contact-email" defaultContent="info@executivepro.ec" /></li>
                    <li><EditableText id="ep-footer-contact-location" defaultContent="Quito, Ecuador" /></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                <p><EditableText id="ep-footer-copyright" defaultContent="© 2024 Executive Pro. Todos los derechos reservados." tag="span" /></p>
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

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/593999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
}

export default ExecutiveProEditable;