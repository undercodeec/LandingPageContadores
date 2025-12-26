import { Check, Mail, Package, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 'landing-page',
    badge: 'PRODUCTO ESTRELLA',
    badgeColor: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    price: '$180',
    priceDetail: 'USD',
    setup: 'Tu web lista en 2 minutos',
    title: 'LANDING PAGE PROFESIONAL',
    subtitle: 'Tu máquina automática de generar leads',
    description: 'Máquina automática de generar leads 24/7 que NUNCA deja de trabajar. Tu oficina digital está activa mientras duermes, convirtiendo visitantes en clientes potenciales constantemente.',
    features: [
      'Fórmula probada de conversión',
      'Diferenciación total frente a competidores',
      'Contacto instantáneo vía WhatsApp y formulario',
      'Hosting Premium incluido',
      'Dominio .com',
      'Diseño 100% Personalizado',
      'Copywriting Persuasivo que CONVIERTE',
    ],
    cta: 'Seleccionar Plan',
    guarantee: 'Tu página es TUYA para SIEMPRE. Sin compromisos permanentes. Solo resultados.',
    icon: Package,
    ctaColor: 'bg-gradient-to-r from-teal-600 to-cyan-600',
  },
  {
    id: 'email-corporativo',
    badge: 'COMPLEMENTO PERFECTO',
    badgeColor: 'bg-gradient-to-r from-blue-500 to-purple-500',
    price: '$39',
    priceDetail: 'USD/AÑO',
    priceSubtext: '$3.25/mes',
    setup: 'Configuración en menos de 24 horas',
    title: 'EMAIL PROFESIONAL CLIENTES PREMIUM',
    subtitle: 'Credibilidad instantánea para contadores exigentes',
    hookQuestion: '¿Por qué los mejores clientes NO responden a tu gmail?',
    description: 'Los clientes empresariales juzgan tu profesionalismo en segundos. Un correo corporativo es la diferencia entre ser percibido como un contador establecido o un principiante sin estructura. Proyecta seriedad desde el primer contacto.',
    features: [
      '5 cuentas corporativas con tu marca',
      'Tu marca en cada email enviado',
      'Organización total de comunicaciones',
      'Backup automático de información crítica',
      'Cifrado de seguridad empresarial',
      'Compatibilidad con todos tus dispositivos',
    ],
    cta: 'Seleccionar Plan',
    guarantee: 'Menos que un café al mes por una imagen profesional completa.',
    icon: Mail,
    ctaColor: 'bg-gradient-to-r from-blue-600 to-purple-600',
  },
  {
    id: 'paquete-completo',
    badge: 'MEJOR INVERSIÓN 🔥 AHORRA $19',
    badgeColor: 'bg-gradient-to-r from-red-500 to-pink-500',
    isPopular: true,
    price: '$200',
    priceDetail: 'USD',
    priceComparison: 'Vs $219 por separado',
    setup: 'Transformación digital completa',
    title: 'PRESENCIA DIGITAL PROFESIONAL TOTAL',
    subtitle: 'Web + Email - La combinación que multiplica tu captación de clientes',
    statistic: 'El 89% de ecuatorianos busca servicios en Google antes de contratar.',
    description: '¿Estás preparado para captar esas búsquedas o prefieres seguir dependiendo exclusivamente del boca a boca? Con esta solución integral, tienes presencia digital COMPLETA.',
    features: [
      'Landing Page Profesional ($180 valor)',
      '5 Emails corporativos ($39/año valor)',
      'Copywriting persuasivo',
      'Propuesta de valor única',
      'Hosting, dominio y mantenimiento técnico incluidos',
      'Máquina de generar clientes 24/7',
      'Credibilidad profesional instantánea',
      'Diferenciación total frente a competidores',
      'Renovación anual todo incluido',
    ],
    savingHighlight: {
      title: 'INVERSIÓN ESTRATÉGICA: $200 USD/AÑO',
      subtitle: 'Mejor precio que ofertas de competencia: 134-174 USD',
    },
    cta: 'Seleccionar Plan',
    guarantee: 'Inversión recuperable con solo 2-3 clientes nuevos al año.',
    icon: Sparkles,
    ctaColor: 'bg-gradient-to-r from-pink-600 to-purple-600',
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 uppercase">
            ELIGE TU NIVEL DE <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">TRANSFORMACIÓN</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Desde soluciones instantáneas hasta diseños completamente personalizados.<br />
            Escala según lo que necesites ahora.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className={`relative bg-white rounded-2xl border-2 transition-all hover:shadow-2xl ${
                  product.isPopular
                    ? 'border-pink-500 shadow-xl lg:scale-105'
                    : 'border-gray-200'
                }`}
              >
                {/* Badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-11/12">
                  <span className={`${product.badgeColor} text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg block text-center`}>
                    {product.badge}
                  </span>
                </div>

                <div className="p-6 pt-8">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-teal-600" />
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <p className="text-4xl font-bold text-gray-900">
                      {product.price}
                    </p>
                    <p className="text-sm text-gray-500">
                      {product.priceDetail}
                      {product.priceSubtext && <span className="ml-2">({product.priceSubtext})</span>}
                      {product.priceComparison && <span className="ml-2 text-red-600 font-semibold">{product.priceComparison}</span>}
                    </p>
                    <p className="text-xs text-teal-600 mt-1 font-medium">{product.setup}</p>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 italic">{product.subtitle}</p>

                  {/* Hook Question (if exists) */}
                  {product.hookQuestion && (
                    <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm font-semibold text-yellow-900">{product.hookQuestion}</p>
                    </div>
                  )}

                  {/* Statistic (if exists) */}
                  {product.statistic && (
                    <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-bold text-blue-900">{product.statistic}</p>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm text-gray-700 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2.5 mb-6">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Saving Highlight (if exists) */}
                  {product.savingHighlight && (
                    <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-300 rounded-lg">
                      <p className="text-sm font-bold text-green-900">{product.savingHighlight.title}</p>
                      <p className="text-xs text-green-700 mt-1">{product.savingHighlight.subtitle}</p>
                    </div>
                  )}

                  {/* CTA Button */}
                  <Link
                    to={`/dashboard/subscription?plan=${product.id}`}
                    className={`w-full py-3.5 ${product.ctaColor} text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all block text-center text-sm uppercase mb-4`}
                  >
                    {product.cta}
                  </Link>

                  {/* Guarantee */}
                  <p className="text-xs text-gray-500 text-center italic">
                    {product.guarantee}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            ¿Necesitas algo más específico para tu práctica contable?
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-teal-600 text-teal-700 rounded-lg font-semibold hover:bg-teal-50 transition-all"
          >
            Habla con un especialista
          </Link>
        </div>
      </div>
    </section>
  );
}