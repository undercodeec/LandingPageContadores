import { Star, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Google Logo SVG Component
const GoogleLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

const testimonials = [
  {
    id: 1,
    name: 'María González',
    role: 'Contadora Independiente',
    location: 'Quito',
    time: '2 semanas',
    rating: 5,
    quote: 'En solo 3 meses capté 12 clientes nuevos. Mi inversión se recuperó en el primer mes.',
    fullQuote: 'En solo 3 meses capté 12 clientes nuevos. Mi inversión se recuperó en el primer mes. El equipo de LandingPage.ec entendió perfectamente las necesidades de mi negocio contable y creó una página que realmente convierte visitantes en clientes. La integración con WhatsApp y el formulario de contacto funcionan perfectamente. Ahora recibo consultas todos los días y mi agenda está llena. Lo mejor es que no necesito conocimientos técnicos para mantenerla actualizada. Totalmente recomendado para cualquier contador que quiera crecer su cartera de clientes.',
    image: '👩‍💼',
    verified: true
  },
  {
    id: 2,
    name: 'Carlos Mendoza',
    role: 'Despacho Contable',
    location: 'Guayaquil',
    time: '1 mes',
    rating: 5,
    quote: 'Pasé de 8 a 23 clientes mensuales en 6 meses. El ROI fue de 500%. Mejor inversión.',
    fullQuote: 'Pasé de 8 a 23 clientes mensuales en 6 meses. El ROI fue de 500%. Mejor inversión que he hecho para mi despacho. Antes dependía únicamente de referencias y networking, pero con la landing page tengo un canal de captación que trabaja 24/7. La página se posiciona muy bien en Google para búsquedas locales de "contador en Guayaquil" y recibo leads calificados constantemente. El diseño profesional genera mucha confianza y los clientes potenciales ya llegan pre-vendidos. El soporte técnico es excelente y siempre están disponibles para cualquier ajuste.',
    image: '👨‍💼',
    verified: true
  },
  {
    id: 3,
    name: 'Ana Martínez',
    role: 'Consultoría Tributaria',
    location: 'Cuenca',
    time: '3 semanas',
    rating: 5,
    quote: 'Antes dependía solo de referidos. Ahora tengo un flujo constante de leads calificados.',
    fullQuote: 'Antes dependía solo de referidos. Ahora tengo un flujo constante de leads calificados. La landing page me ha permitido posicionarme como experta en consultoría tributaria en Cuenca. El diseño es moderno y transmite profesionalismo, exactamente lo que necesitaba para diferenciarse de la competencia. Me encanta que incluye calculadoras tributarias y recursos educativos que generan mucho valor. Los clientes aprecian tener toda la información clara antes de contactarme. He duplicado mis ingresos en solo 4 meses gracias a esta herramienta.',
    image: '👩‍💻',
    verified: true
  },
  {
    id: 4,
    name: 'Roberto Sánchez',
    role: 'Asesor Financiero',
    location: 'Quito',
    time: '1 semana',
    rating: 5,
    quote: 'La landing page es profesional y moderna. Mis clientes potenciales confían desde el primer contacto.',
    fullQuote: 'La landing page es profesional y moderna. Mis clientes potenciales confían desde el primer contacto. Lo que más me gusta es que el equipo se encargó de todo: diseño, contenido, optimización SEO y hasta las fotografías. No tuve que preocuparme por nada técnico. La página carga súper rápido y se ve perfecta en celular, que es donde la mayoría de mis clientes la encuentran. Las métricas de conversión son excelentes, aproximadamente 1 de cada 5 visitantes me contacta. Sin duda la mejor decisión para mi negocio.',
    image: '👨‍💼',
    verified: true
  },
  {
    id: 5,
    name: 'Patricia Vega',
    role: 'Contadora Pública',
    location: 'Ambato',
    time: '2 días',
    rating: 5,
    quote: 'Increíble servicio. El equipo entendió perfectamente mis necesidades y entregó un trabajo impecable.',
    fullQuote: 'Increíble servicio. El equipo entendió perfectamente mis necesidades y entregó un trabajo impecable. La atención al cliente es de primera, siempre respondieron rápido a todas mis dudas y sugerencias. Me ayudaron a estructurar mi oferta de servicios de manera clara y atractiva. La página incluye testimonios, casos de éxito y un blog que me ayuda a posicionarme como autoridad en temas contables. Ya he cerrado 3 clientes nuevos en las primeras semanas. La inversión se está pagando sola rápidamente.',
    image: '👩‍💼',
    verified: true
  },
  {
    id: 6,
    name: 'Luis Herrera',
    role: 'Auditor Independiente',
    location: 'Loja',
    time: '4 semanas',
    rating: 5,
    quote: 'Mi inversión se pagó sola en menos de 2 meses. Ahora tengo una herramienta que genera clientes constantemente.',
    fullQuote: 'Mi inversión se pagó sola en menos de 2 meses. Ahora tengo una herramienta que genera clientes constantemente. Como auditor independiente, necesitaba proyectar seriedad y profesionalismo, y la landing page lo logra perfectamente. Me han contactado empresas medianas y grandes que nunca hubieran sabido de mis servicios sin esta presencia digital. El formulario de contacto calificado me ahorra mucho tiempo al filtrar leads que realmente necesitan servicios de auditoría. Es como tener un vendedor trabajando 24/7 por mí. Altamente recomendado.',
    image: '👨‍💻',
    verified: true
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  // Toggle expanded state for a testimonial
  const toggleExpanded = (id: number) => {
    setExpandedIds(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  // Determinar cuántos testimonios mostrar según el ancho de pantalla
  const getItemsPerPage = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3; // Desktop
      if (window.innerWidth >= 768) return 2; // Tablet
    }
    return 1; // Mobile
  };

  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage());

  const maxIndex = Math.ceil(testimonials.length / itemsPerPage) - 1;

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex >= maxIndex ? 0 : prevIndex + 1));
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex <= 0 ? maxIndex : prevIndex - 1));
  };

  // Actualizar items por página cuando cambia el tamaño de ventana
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => setItemsPerPage(getItemsPerPage());
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // Autoplay functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [currentIndex, maxIndex]);

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-full text-yellow-700 font-semibold text-sm mb-6">
            ⭐ Historias de Éxito
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contadores que ya <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Generan Clientes</span> 24/7
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Resultados reales de profesionales contables ecuatorianos que transformaron su captación de clientes
          </p>
        </div>

        {/* Testimonials Carousel - Google Style */}
        <div className="mb-12 relative">
          <div className="overflow-hidden px-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleTestimonials.map((testimonial) => (
                  <div key={testimonial.id}>
                    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow">
                      {/* Header - Avatar, Name, Verified */}
                      <div className="flex items-center gap-3 mb-3">
                        {/* Avatar with verified badge */}
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                            {testimonial.image}
                          </div>
                          {testimonial.verified && (
                            <div className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5">
                              <GoogleLogo className="w-3 h-3" />
                            </div>
                          )}
                        </div>
                        
                        {/* Name and Time */}
                        <div className="flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                            {testimonial.verified && (
                              <GoogleLogo className="w-4 h-4" />
                            )}
                          </div>
                          <p className="text-xs text-gray-500">Hace {testimonial.time}</p>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>

                      {/* Review Text */}
                      <p className="text-sm text-gray-700 leading-relaxed mb-2">
                        {expandedIds.includes(testimonial.id) ? testimonial.fullQuote : testimonial.quote}
                      </p>

                      {/* Read more link */}
                      <button
                        className="text-xs text-gray-500 hover:text-gray-700 mt-1"
                        onClick={() => toggleExpanded(testimonial.id)}
                      >
                        {expandedIds.includes(testimonial.id) ? 'Leer menos' : 'Leer más'}
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border-2 border-gray-200 p-3 rounded-full shadow-lg hover:bg-teal-50 hover:border-teal-300 transition-all z-10"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border-2 border-gray-200 p-3 rounded-full shadow-lg hover:bg-teal-50 hover:border-teal-300 transition-all z-10"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(maxIndex + 1)].map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1);
                  setCurrentIndex(i);
                }}
                className={`h-2 rounded-full transition-all ${
                  i === currentIndex 
                    ? 'w-8 bg-teal-600' 
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir a grupo ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-teal-50 rounded-xl border border-teal-200">
            <p className="text-4xl font-bold text-teal-700 mb-2">98%</p>
            <p className="text-sm text-gray-700">Tasa de Satisfacción</p>
          </div>
          <div className="text-center p-6 bg-cyan-50 rounded-xl border border-cyan-200">
            <p className="text-4xl font-bold text-cyan-700 mb-2">150+</p>
            <p className="text-sm text-gray-700">Contadores Activos</p>
          </div>
          <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-4xl font-bold text-blue-700 mb-2">3x</p>
            <p className="text-sm text-gray-700">Crecimiento Promedio</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6 text-lg">
            ¿Listo para ser el próximo caso de éxito?
          </p>
          <a
            href="#pricing"
            className="inline-block px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all uppercase"
          >
            Empieza Tu Transformación Hoy
          </a>
        </div>
      </div>
    </section>
  );
}