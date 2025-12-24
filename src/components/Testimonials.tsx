import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'María González',
    role: 'Contadora Independiente',
    location: 'Quito, Ecuador',
    rating: 5,
    quote: 'En solo 3 meses capté 12 clientes nuevos. Mi inversión se recuperó en el primer mes. Ahora mi página trabaja mientras yo duermo.',
    results: '+12 clientes en 3 meses',
    image: '👩‍💼'
  },
  {
    id: 2,
    name: 'Carlos Mendoza',
    role: 'Despacho Contable',
    location: 'Guayaquil, Ecuador',
    rating: 5,
    quote: 'Pasé de 8 a 23 clientes mensuales en 6 meses. El ROI fue de 500%. Mejor inversión que he hecho para mi negocio.',
    results: '+15 clientes en 6 meses',
    image: '👨‍💼'
  },
  {
    id: 3,
    name: 'Ana Martínez',
    role: 'Consultoría Tributaria',
    location: 'Cuenca, Ecuador',
    rating: 5,
    quote: 'Antes dependía solo de referidos. Ahora tengo un flujo constante de leads calificados. Mi negocio creció 3x en un año.',
    results: 'Crecimiento 3x en 1 año',
    image: '👩‍💻'
  }
];

export function Testimonials() {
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

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all hover:border-teal-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4">
                <Quote className="w-8 h-8 text-teal-200" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 italic leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Results Badge */}
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-bold text-green-900 text-center">
                  ✅ {testimonial.results}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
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
