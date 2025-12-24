import image_302c415f732441f310b3bfd949d1ce1801499d12 from 'figma:asset/302c415f732441f310b3bfd949d1ce1801499d12.png';
import image_13a5cc72f2244b5b7d94ab7f57d6ca11dd95b2ae from 'figma:asset/13a5cc72f2244b5b7d94ab7f57d6ca11dd95b2ae.png';
import { Phone, Mail, MapPin, Shield, CheckCircle, FileCheck, Users, Briefcase, TrendingUp, Award, BarChart3, FileText, Calendar, Clock, Zap, Target, Settings, Rocket, DollarSign, ChevronRight, Lightbulb, ChevronDown, Calculator, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState } from 'react';
import heroImage from 'figma:asset/79dea3c6983c75061544c4183165a77c72e1ea0b.png';
import { ExecutiveProForm } from '../forms/ExecutiveProForm';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

export function ExecutiveProPreview() {
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Datos del carrusel - Servicios Contables
  const carouselData = [
    {
      title: "Declaraciones de Impuestos",
      description: "Nos encargamos de todas tus declaraciones fiscales, tanto estatales como federales. Nuestro equipo de contadores certificados asegura que cumplas con todas las normativas y aproveches las deducciones disponibles para maximizar tus beneficios.",
      mainImage: "https://images.unsplash.com/photo-1762427354397-854a52e0ded7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBkb2N1bWVudHMlMjBmaW5hbmNpYWwlMjByZXBvcnRzJTIwZGVza3xlbnwxfHx8fDE3NjY0NTE3NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image1: "https://images.unsplash.com/photo-1762319021727-c73a939c4f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwY2FsY3VsYXRvciUyMHBhcGVyd29ya3xlbnwxfHx8fDE3NjY0NTE3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image2: "https://images.unsplash.com/photo-1744473119469-905016183836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhbmFseXNpcyUyMGNoYXJ0c3xlbnwxfHx8fDE3NjY0MDEyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image3: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBjb25mZXJlbmNlfGVufDF8fHx8MTc2NjQ1MTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image4: "https://images.unsplash.com/photo-1554224155-a1487473ffd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBmb3JtcyUyMHBhcGVyd29ya3xlbnwxfHx8fDE3NjY0NTE3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Contabilidad y Bookkeeping",
      description: "Mantenemos tus libros contables organizados y actualizados. Registramos cada transacción, conciliamos cuentas bancarias y generamos reportes financieros mensuales para que tengas control total de tus finanzas empresariales.",
      mainImage: "https://images.unsplash.com/photo-1646776174801-0d1918cb4d2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29ra2VlcGluZyUyMGxlZGdlciUyMG9mZmljZXxlbnwxfHx8fDE3NjY0NDk3MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image1: "https://images.unsplash.com/photo-1553484771-0a615f264d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwc29mdHdhcmUlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjY0NTE3Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image2: "https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjQ1MDg2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image3: "https://images.unsplash.com/photo-1618044733300-9472054094ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBzdGF0ZW1lbnQlMjByZXBvcnR8ZW58MXx8fHwxNzY2NDUxNzY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image4: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFjY291bnRpbmclMjBncmFwaHxlbnwxfHx8fDE3NjY0NTE3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Gestión de Nómina",
      description: "Procesamos la nómina de tus empleados de manera eficiente y puntual. Calculamos salarios, deducciones, impuestos sobre la nómina y generamos todos los reportes necesarios para cumplir con las regulaciones laborales y fiscales.",
      mainImage: "https://images.unsplash.com/photo-1634128222187-18eababc763d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXlyb2xsJTIwc2FsYXJ5JTIwZG9jdW1lbnRzfGVufDF8fHx8MTc2NjQ1MTc2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image1: "https://images.unsplash.com/photo-1765020553734-2c050ddb9494?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRhbnQlMjBtZWV0aW5nfGVufDF8fHx8MTc2NjQyMjk0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image2: "https://images.unsplash.com/photo-1589652739890-77a7733b8a23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhY2NvdW50YW50JTIwd29ya2luZ3xlbnwxfHx8fDE3NjY0NTE3NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image3: "https://images.unsplash.com/photo-1659241869140-3cb7cdff42fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGZpbmFuY2UlMjBsYXB0b3B8ZW58MXx8fHwxNzY2NDUxNzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image4: "https://images.unsplash.com/photo-1762151662378-f40e20901824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBjb25zdWx0YW50JTIwYWR2aXNvcnxlbnwxfHx8fDE3NjY0NTE3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Estados Financieros",
      description: "Preparamos estados financieros completos y precisos: balance general, estado de resultados y flujo de efectivo. Obtendrás información clara sobre la salud financiera de tu negocio para tomar decisiones estratégicas informadas.",
      mainImage: "https://images.unsplash.com/photo-1764231467854-db276777da58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMGRvY3VtZW50c3xlbnwxfHx8fDE3NjY0MDUxNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image1: "https://images.unsplash.com/photo-1574884280706-7342ca3d4231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhZHZpc29yJTIwY29uc3VsdGF0aW9ufGVufDF8fHx8MTc2NjQ1MTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image2: "https://images.unsplash.com/photo-1762427354251-f008b64dbc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwc3RyYXRlZ3klMjBwbGFubmluZ3xlbnwxfHx8fDE3NjY0NTE3NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image3: "https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMG9mZmljZXxlbnwxfHx8fDE3NjY0NDk3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image4: "https://images.unsplash.com/photo-1762341118954-d0ce391674d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY2Mzc0MzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Consultoría Tributaria Personalizada",
      description: "Recibe asesoramiento experto en planificación fiscal y estrategias para optimizar tu carga tributaria. Nuestros consultores certificados te guían para aprovechar beneficios fiscales y evitar problemas con las autoridades tributarias.",
      mainImage: "https://images.unsplash.com/photo-1765438864227-288900d09d26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMGNvbnN1bHRhbnR8ZW58MXx8fHwxNzY2NDQ5NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image1: "https://images.unsplash.com/photo-1762427354051-a9bdb181ae3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwcHJvZmVzc2lvbmFsJTIwb2ZmaWNlfGVufDF8fHx8MTc2NjQ0OTcxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image2: "https://images.unsplash.com/photo-1753955900083-b62ee8d97805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBwcmVwYXJhdGlvbiUyMGFjY291bnRhbnR8ZW58MXx8fHwxNzY2NDQ5NzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image3: "https://images.unsplash.com/photo-1763730512449-f1a505f432a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGZpbmFuY2lhbCUyMHN0YXRlbWVudHxlbnwxfHx8fDE3NjY0NDk3MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      image4: "https://images.unsplash.com/photo-1713947503588-8ff8196dc4a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50YW50JTIwbGFwdG9wJTIwd29ya2luZ3xlbnwxfHx8fDE3NjY0NDk3MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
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

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="h-12 flex items-center">
                <img src={logoSri} alt="SRi en línea" className="h-full w-auto object-contain" />
              </div>
              
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">Inicio</a>
              <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition-colors">Servicios</a>
              <a href="#nosotros" className="text-gray-700 hover:text-blue-600 transition-colors">Nosotros</a>
              <a href="#contacto" className="text-gray-700 hover:text-blue-600 transition-colors">Contacto</a>
              <a href="tel:+593999999999" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-block">
                Consulta Gratis
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Servicios Contables */}
      <section id="inicio" className="relative py-16 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMG9mZmljZXxlbnwxfHx8fDE3NjY0NDk3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/70"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Columna Izquierda - Texto */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Servicios Contables <span className="text-blue-300">Profesionales</span>
              </h1>
              <p className="text-lg text-gray-100 mb-6">
                Expertos en contabilidad, impuestos y finanzas para el éxito de tu negocio
              </p>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm text-white">+15 Años</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm text-white">Expertos CPA</span>
                </div>
              </div>
              {/* Trust badges */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-gray-600">Certificados</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-gray-600">Confiables</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-white/90 rounded-lg shadow-sm backdrop-blur-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-xs text-gray-600">Transparentes</span>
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

      {/* Servicios Contables Integrales Section */}
      <section id="nosotros" className="relative bg-white overflow-hidden p-[0px] m-[0px]">
        {/* Patrón de ondas en el fondo */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 400 800" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 100 Q 50 80, 100 100 T 200 100 T 300 100 T 400 100 V 0 H 0 Z" fill="#cbd5e1" opacity="0.3"/>
            <path d="M0 200 Q 50 180, 100 200 T 200 200 T 300 200 T 400 200 V 100 H 0 Z" fill="#cbd5e1" opacity="0.2"/>
            <path d="M0 300 Q 50 280, 100 300 T 200 300 T 300 300 T 400 300 V 200 H 0 Z" fill="#cbd5e1" opacity="0.15"/>
            <path d="M0 400 Q 50 380, 100 400 T 200 400 T 300 400 T 400 400 V 300 H 0 Z" fill="#cbd5e1" opacity="0.1"/>
            <path d="M0 500 Q 50 480, 100 500 T 200 500 T 300 500 T 400 500 V 400 H 0 Z" fill="#cbd5e1" opacity="0.08"/>
            <path d="M0 600 Q 50 580, 100 600 T 200 600 T 300 600 T 400 600 V 500 H 0 Z" fill="#cbd5e1" opacity="0.05"/>
            <path d="M0 700 Q 50 680, 100 700 T 200 700 T 300 700 T 400 700 V 600 H 0 Z" fill="#cbd5e1" opacity="0.03"/>
            <path d="M0 800 Q 50 780, 100 800 T 200 800 T 300 800 T 400 800 V 700 H 0 Z" fill="#cbd5e1" opacity="0.02"/>
          </svg>
        </div>

        <div className="container mx-auto px-[16px] relative z-10 py-[80px] pt-[80px] pr-[16px] pb-[20px] pl-[16px]">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Tu Aliado Financiero<br />de Confianza
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Con más de <span className="font-bold">15 años de experiencia</span>, ofrecemos 
                servicios de <span className="font-bold">contabilidad integral, planificación tributaria 
                y asesoría financiera</span> para empresas de todos los tamaños.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Nuestro equipo de <span className="font-bold">Contadores Públicos Certificados (CPA)</span> está 
                comprometido con la <span className="font-bold">precisión, transparencia y cumplimiento</span> de 
                todas las normativas fiscales.
              </p>
              <p className="text-gray-700 mb-6">
                ¡Enfócate en hacer crecer tu negocio mientras nosotros cuidamos tus finanzas!
              </p>
              <a href="https://wa.me/593999999999?text=Hola,%20me%20gustaría%20solicitar%20una%20cotización%20para%20servicios%20contables" target="_blank" rel="noopener noreferrer" className="bg-[#0f3d5c] text-white px-8 py-3 rounded-md hover:bg-[#0a2d44] transition-colors font-semibold uppercase tracking-wide inline-block">
                Solicita una Cotización
              </a>
            </div>
            <div className="relative flex justify-center">
              <ImageWithFallback 
                src={image_302c415f732441f310b3bfd949d1ce1801499d12} 
                alt="Professional Accounting Team"
                className="w-full h-full object-cover rounded-[0px] relative z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Principales 360° Section */}
      <section className="py-12 pb-48 bg-gradient-to-br from-[#2b7fbc] to-[#1e5a8e] text-white relative overflow-visible">
        {/* Patrón de líneas diagonales */}
        <div className="absolute inset-0 opacity-20 p-[0px] m-[0px]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="diagonal-lines" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="20" stroke="#1e5a8e" strokeWidth="15"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal-lines)"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <p className="text-sm mb-3 opacity-90">Servicios completos para tu tranquilidad</p>
            <h2 className="text-4xl lg:text-5xl font-bold">
              Soluciones Contables 360°
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto absolute left-1/2 -translate-x-1/2 w-full px-[16px] py-[0px]">
            {/* Contabilidad y Auditoría */}
            <div className="bg-white text-gray-800 rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2b7fbc] rounded-full flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#2b7fbc] mb-4">
                Contabilidad y Auditoría
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Mantenemos tus registros contables al día con precisión total. Realizamos 
                auditor��as internas para garantizar el cumplimiento normativo y detectar 
                oportunidades de mejora en tus procesos financieros.
              </p>
            </div>

            {/* Servicios Tributarios */}
            <div className="bg-white text-gray-800 rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2b7fbc] rounded-full flex items-center justify-center mb-6">
                <Calculator className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#2b7fbc] mb-4">
                Servicios Tributarios
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Preparamos y presentamos todas tus declaraciones de impuestos. Te ayudamos 
                a minimizar tu carga tributaria de manera legal mediante estrategias de 
                planificación fiscal personalizadas y actualizadas.
              </p>
            </div>

            {/* Consultoría Financiera */}
            <div className="bg-white text-gray-800 rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2b7fbc] rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#2b7fbc] mb-4">
                Consultoría Financiera
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Asesoramiento experto en análisis financiero, presupuestación, proyecciones 
                y toma de decisiones estratégicas. Te ayudamos a maximizar rentabilidad y 
                planificar el crecimiento sostenible de tu empresa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Servicios Detallados Section */}
      <section id="servicios" className="py-20 pt-64 bg-[rgb(255,255,255)]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-[#2b7fbc] text-sm mb-3">
                Conoce todo lo que hacemos por ti
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Servicios Especializados
              </h2>
            </div>

            {/* Content Grid */}
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Side - Info Card */}
              <div className="space-y-6 overflow-hidden">
                <div 
                  key={`content-${activeSlide}`}
                  className="animate-[slideInFromRight_0.3s_ease-out]"
                >
                  <h3 className="text-2xl font-bold text-[#2b7fbc] mb-4">
                    {currentSlide.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {currentSlide.description}
                  </p>
                  <a
                    href={`https://wa.me/593999999999?text=${encodeURIComponent(`Hola, me gustaría obtener más información sobre el servicio de ${currentSlide.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.031 1.956a9.961 9.961 0 0 0-8.554 15.017l-1.391 4.087 4.266-1.371a9.961 9.961 0 0 0 15.593-8.219 9.961 9.961 0 0 0-9.914-9.514zm5.813 14.127c-.255.716-1.261 1.311-2.081 1.485-.558.116-1.285.209-3.734-.802-3.131-1.293-5.133-4.459-5.289-4.664-.155-.205-1.273-1.691-1.273-3.226s.805-2.283 1.089-2.596c.283-.313.617-.391.823-.391.206 0 .411.001.591.011.19.01.444-.072.695.529.255.612.872 2.147.949 2.303.077.155.128.339.026.545-.103.205-.154.334-.308.513-.155.18-.326.401-.465.538-.155.155-.315.323-.135.634.18.311.799 1.323 1.718 2.145 1.183 1.058 2.179 1.387 2.487 1.542.308.156.487.131.668-.077.18-.209.771-.899 1.001-1.21.231-.311.462-.259.771-.155.308.103 1.964.926 2.302 1.094.339.169.565.257.642.401.078.144.078.822-.177 1.538z" fill="white"/>
                    </svg>
                    <span className="font-semibold">Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right Side - Images */}
              <div className="relative">
                <div className="flex gap-3 items-center justify-center">
                  {/* Image 1 (mainImage) */}
                  <div 
                    className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out ${
                      activeSlide === 0 
                        ? 'w-[320px] h-[300px]' 
                        : 'w-16 h-[300px] cursor-pointer hover:scale-105'
                    }`}
                    onClick={() => setActiveSlide(0)}
                  >
                    <ImageWithFallback 
                      src={currentSlide.mainImage}
                      alt="Declaraciones de Impuestos"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Image 2 (image1) */}
                  <div 
                    className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out ${
                      activeSlide === 1 
                        ? 'w-[320px] h-[300px]' 
                        : 'w-16 h-[300px] cursor-pointer hover:scale-105'
                    }`}
                    onClick={() => setActiveSlide(1)}
                  >
                    <ImageWithFallback 
                      src={currentSlide.image1}
                      alt="Contabilidad y Bookkeeping"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Image 3 (image2) */}
                  <div 
                    className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out ${
                      activeSlide === 2 
                        ? 'w-[320px] h-[300px]' 
                        : 'w-16 h-[300px] cursor-pointer hover:scale-105'
                    }`}
                    onClick={() => setActiveSlide(2)}
                  >
                    <ImageWithFallback 
                      src={currentSlide.image2}
                      alt="Gestión de Nómina"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Image 4 (image3) */}
                  <div 
                    className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out ${
                      activeSlide === 3 
                        ? 'w-[320px] h-[300px]' 
                        : 'w-16 h-[300px] cursor-pointer hover:scale-105'
                    }`}
                    onClick={() => setActiveSlide(3)}
                  >
                    <ImageWithFallback 
                      src={currentSlide.image3}
                      alt="Estados Financieros"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Image 5 (image4) */}
                  <div 
                    className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out ${
                      activeSlide === 4 
                        ? 'w-[320px] h-[300px]' 
                        : 'w-16 h-[300px] cursor-pointer hover:scale-105'
                    }`}
                    onClick={() => setActiveSlide(4)}
                  >
                    <ImageWithFallback 
                      src={currentSlide.image4}
                      alt="Consultoría Tributaria"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Navigation Arrows */}
                <div className="flex justify-center gap-4 mt-8">
                  <button 
                    onClick={handlePrevSlide}
                    className="w-12 h-12 rounded-full border-2 border-[#2b7fbc] text-[#2b7fbc] flex items-center justify-center hover:bg-[#2b7fbc] hover:text-white transition-all duration-300 hover:scale-110 active:scale-95"
                  >
                    <ChevronRight className="w-6 h-6 rotate-180" />
                  </button>
                  <button 
                    onClick={handleNextSlide}
                    className="w-12 h-12 rounded-full border-2 border-[#2b7fbc] text-[#2b7fbc] flex items-center justify-center hover:bg-[#2b7fbc] hover:text-white transition-all duration-300 hover:scale-110 active:scale-95"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academia de Formación Contable Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div className="space-y-6">
                <p className="text-[#2b7fbc] text-sm">
                  Academia ContaPro
                </p>
                
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Formación continua para tu crecimiento profesional
                </h2>
                
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Nuestra <span className="font-bold text-gray-900">Academia ContaPro</span> ofrece 
                    capacitación especializada en las últimas <span className="font-bold text-gray-900">normativas 
                    contables y tributarias</span>. Mantente actualizado con cambios en leyes fiscales, 
                    nuevas tecnologías contables y mejores prácticas del sector.
                  </p>
                  
                  <p>
                    Con <span className="font-bold text-gray-900">webinars mensuales, cursos en línea 
                    y certificaciones profesionales</span>, te ayudamos a fortalecer tus conocimientos 
                    y mantener tu <span className="font-bold text-gray-900">ventaja competitiva</span> en 
                    el mundo de los negocios.
                  </p>
                </div>
                
                {/* Call to action with icon */}
                <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#2b7fbc] rounded-lg flex items-center justify-center">
                      <Lightbulb className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      ¡Accede a recursos exclusivos y capacitación de primer nivel!
                    </p>
                  </div>
                </div>
                
                
              </div>
              
              {/* Right Side - Images */}
              <div className="relative">
                <div className="relative">
                  {/* Blue accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#2b7fbc] rounded-full"></div>
                  
                  {/* Images Grid */}
                  <div className="pl-8 grid grid-cols-2 gap-4">
                    {/* Bottom Left Image - Professional woman */}
                    <div className="col-span-2 rounded-2xl overflow-hidden shadow-xl -mt-12">
                      <ImageWithFallback 
                        src="https://images.unsplash.com/photo-1633114072859-7e8171f1bc95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzc3dvbWFuJTIwb2ZmaWNlJTIwbGFwdG9wfGVufDF8fHx8MTc2NjQ0OTExN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Professional businesswoman"
                        className="w-full h-[320px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-[#2b7fbc] text-sm mb-3">
                Resolvemos tus dudas
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Preguntas Frecuentes
              </h2>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-6 h-6 text-[#2b7fbc] flex-shrink-0 transition-transform duration-300 ${
                        expandedFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedFaq === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            
          </div>
        </div>
      </section>

      {/* Contact Section with Map */}
      <section id="contacto" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-[#2b7fbc] text-sm mb-3">
                Estamos aquí para ayudarte
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Contáctanos
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Left Column - Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Información de Contacto
                  </h3>
                  
                  {/* Contact Details */}
                  <div className="space-y-4">
                    {/* Phone */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#2b7fbc] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Teléfono</h4>
                        <p className="text-gray-600">+1 (555) 123-4567</p>
                        <p className="text-gray-600">+1 (555) 987-6543</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#2b7fbc] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                        <p className="text-gray-600">info@contapro.com</p>
                        <p className="text-gray-600">soporte@contapro.com</p>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#2b7fbc] rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Dirección</h4>
                        <p className="text-gray-600">123 Business Avenue, Suite 100</p>
                        <p className="text-gray-600">Miami, FL 33101, USA</p>
                      </div>
                    </div>

                    {/* Business Hours */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#2b7fbc] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Horario de Atención</h4>
                        <p className="text-gray-600">Lunes - Viernes: 9:00 AM - 6:00 PM</p>
                        <p className="text-gray-600">Sábados: 10:00 AM - 2:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">Síguenos en Redes Sociales</h4>
                  <div className="flex gap-4">
                    {/* Facebook */}
                    <a 
                      href="https://facebook.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#1877F2] rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>

                    {/* Twitter/X */}
                    <a 
                      href="https://twitter.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#000000] rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </a>

                    {/* LinkedIn */}
                    <a 
                      href="https://linkedin.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#0A66C2] rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>

                    {/* Instagram */}
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>

                    {/* WhatsApp */}
                    <a 
                      href="https://wa.me/15551234567" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </a>

                    {/* YouTube */}
                    <a 
                      href="https://youtube.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#FF0000] rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column - Map */}
              <div className="h-full min-h-[500px]">
                <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3592.344149796314!2d-80.19362!3d25.774173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b686e5c0e1e5%3A0x2c75a9cc2e056e69!2sDowntown%20Miami%2C%20Miami%2C%20FL%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '500px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de ContaPro"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-50 h-20 bg-[rgba(255,255,255,0)] rounded-lg flex items-center justify-center p-2">
                <img src={logoSri} alt="SRi Logo" className="w-full h-full object-contain" />
              </div>
               
              </div>
              <p className="text-sm text-blue-200">
                Tu socio en contabilidad y finanzas desde 2009
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Contabilidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Impuestos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Nómina</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auditoría</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Casos de Éxito</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Síguenos</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-blue-700 pt-8 text-center text-sm text-blue-300">
            <p>&copy; 2024 ContaPro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/593999999999?text=Hola,%20necesito%20información%20sobre%20sus%20servicios%20contables"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] hover:bg-[#20BD5A] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 group"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-9 h-9" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          ¿Necesitas ayuda?
        </span>
      </a>
    </div>
  );
}
