import { Zap, Palette, Crown, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    id: 1,
    icon: Zap,
    name: 'Plantilla Express',
    tagline: 'Perfecto para empezar',
    price: '$150',
    priceDetail: 'USD',
    time: '1-2 minutos',
    description: 'Selecciona tu plantilla favorita, personaliza el contenido y publica. Así de simple.',
    features: [
      'Chatbot IA integrado',
      'Formularios de contacto',
      'Analytics en tiempo real',
      'Optimizado para móviles',
      'Hosting incluido 1 año',
      'SSL y dominio gratis'
    ],
    color: 'purple',
    popular: true
  },
  {
    id: 2,
    icon: Palette,
    name: 'Diseño Personalizado',
    tagline: 'Tu marca, tu estilo',
    price: '$500',
    priceRange: ' - $1500',
    priceDetail: 'USD',
    time: '10-30 minutos',
    description: 'Adaptamos una plantilla premium con tus colores, logo y estructura única.',
    features: [
      'Todo de Express',
      'Diseño semi-personalizado',
      'Secciones adicionales ilimitadas',
      'Integración con APIs',
      'Soporte prioritario 24/7',
      'Revisiones incluidas'
    ],
    color: 'teal',
    popular: false
  },
  {
    id: 3,
    icon: Crown,
    name: 'Premium Custom',
    tagline: 'Diseño único desde cero',
    price: '$2000',
    priceRange: ' - $5000',
    priceDetail: 'USD',
    time: '1-2 días',
    description: 'Desarrollo completo a medida. Diseño exclusivo que refleja tu profesionalismo.',
    features: [
      'Todo de Personalizado',
      'Diseño 100% único',
      'Funcionalidades avanzadas',
      'Panel admin personalizado',
      'Consultoría estratégica',
      'Mantenimiento 6 meses gratis'
    ],
    color: 'slate',
    popular: false
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-teal-50 rounded-full text-teal-700 font-semibold text-sm mb-6">
            Planes Flexibles
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Elige el Plan que se Adapte a tu Negocio
          </h2>
          <p className="text-lg text-gray-600">
            Desde soluciones instantáneas hasta diseños completamente personalizados.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl border-2 p-8 transition-all ${
                  plan.popular
                    ? 'border-teal-500 shadow-xl scale-105'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-full text-sm font-bold shadow-lg">
                    🔥 Más Popular
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                  plan.color === 'purple' ? 'from-teal-500 to-cyan-500' :
                  plan.color === 'teal' ? 'from-cyan-500 to-blue-500' :
                  'from-slate-600 to-slate-800'
                } flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.tagline}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.priceRange && (
                      <span className="text-2xl font-bold text-gray-500">{plan.priceRange}</span>
                    )}
                    <span className="text-gray-600 text-sm ml-1">{plan.priceDetail}</span>
                  </div>
                  <div className="text-sm text-gray-600">⏱️ {plan.time} de setup</div>
                </div>

                {/* Description */}
                <p className="text-gray-700 mb-6 text-sm">{plan.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to="/register"
                  className={`w-full py-3 rounded-xl font-semibold transition-all text-center block ${
                    plan.popular
                      ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-white border-2 border-gray-300 text-gray-900 hover:border-gray-400'
                  }`}
                >
                  {plan.popular ? 'Comenzar Ahora' : 'Más Información'}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}