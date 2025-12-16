import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, X, Sparkles, Zap, Crown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const plans = [
  {
    id: 'express',
    name: 'Express',
    description: 'Perfecto para empezar rápido',
    price: 150,
    billingPeriod: 'único',
    icon: Zap,
    color: 'blue',
    features: [
      { name: '1 sitio web', included: true },
      { name: 'Plantillas prediseñadas', included: true },
      { name: 'Diseño responsivo', included: true },
      { name: 'Formulario de contacto', included: true },
      { name: 'SEO básico', included: true },
      { name: 'Soporte por email', included: true },
      { name: 'Personalización avanzada', included: false },
      { name: 'Analytics detallado', included: false },
      { name: 'Dominio personalizado', included: false },
    ],
    popular: false
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Para negocios en crecimiento',
    priceFrom: 500,
    priceTo: 1500,
    price: 800, // Default price for checkout
    billingPeriod: 'mensual',
    icon: Crown,
    color: 'teal',
    features: [
      { name: 'Hasta 5 sitios web', included: true },
      { name: 'Diseño personalizado', included: true },
      { name: 'Múltiples páginas', included: true },
      { name: 'SEO avanzado', included: true },
      { name: 'Analytics completo', included: true },
      { name: 'Integración WhatsApp', included: true },
      { name: 'Dominio personalizado', included: true },
      { name: 'Soporte prioritario', included: true },
      { name: 'Editor visual avanzado', included: true },
    ],
    popular: true
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'Solución empresarial a medida',
    priceFrom: 2000,
    priceTo: 5000,
    price: 3000, // Default price for checkout
    billingPeriod: 'proyecto',
    icon: Sparkles,
    color: 'purple',
    features: [
      { name: 'Sitios ilimitados', included: true },
      { name: 'Diseño único desde cero', included: true },
      { name: 'Desarrollo a medida', included: true },
      { name: 'Integraciones personalizadas', included: true },
      { name: 'API y webhooks', included: true },
      { name: 'White label completo', included: true },
      { name: 'Capacitación del equipo', included: true },
      { name: 'Gestor de cuenta dedicado', included: true },
      { name: 'SLA garantizado', included: true },
    ],
    popular: false
  }
];

export function PricingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleSelectPlan = (planId: string, price: number) => {
    if (!user) {
      // Redirect to login if not authenticated
      navigate('/login', { state: { from: '/pricing', planId } });
    } else {
      // Go to checkout
      navigate('/checkout', { state: { planId, price } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
          <Link to="/" className="text-sm text-teal-600 hover:text-teal-700 mb-4 inline-block">
            ← Volver al inicio
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Planes y Precios
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Elige el plan perfecto para tu negocio. Todos incluyen hosting y soporte técnico.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        {/* Billing Toggle (for future use) */}
        {/* <div className="flex items-center justify-center mb-12">
          <div className="bg-white rounded-xl p-2 border border-gray-200 inline-flex gap-2">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Mensual
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Anual
              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                Ahorra 20%
              </span>
            </button>
          </div>
        </div> */}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl border-2 transition-all hover:shadow-2xl ${
                  plan.popular
                    ? 'border-teal-500 shadow-xl scale-105'
                    : 'border-gray-200'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      Más Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-${plan.color}-100 rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className={`w-7 h-7 text-${plan.color}-600`} />
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    {plan.priceFrom && plan.priceTo ? (
                      <div>
                        <p className="text-4xl font-bold text-gray-900">
                          ${plan.priceFrom.toLocaleString()} - ${plan.priceTo.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">USD / {plan.billingPeriod}</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-4xl font-bold text-gray-900">
                          ${plan.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">USD / {plan.billingPeriod}</p>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleSelectPlan(plan.id, plan.price)}
                    className={`w-full py-3 rounded-lg font-semibold transition-all mb-8 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.id === 'custom' ? 'Contactar Ventas' : 'Seleccionar Plan'}
                  </button>

                  {/* Features */}
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-gray-900 mb-3">
                      Incluye:
                    </p>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? 'text-gray-700' : 'text-gray-400'
                          }`}
                        >
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Signals */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">500+</div>
              <p className="text-gray-600">Clientes satisfechos</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">99.9%</div>
              <p className="text-gray-600">Uptime garantizado</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">24/7</div>
              <p className="text-gray-600">Soporte técnico</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Preguntas Frecuentes sobre Pagos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                q: '¿Qué métodos de pago aceptan?',
                a: 'Aceptamos tarjetas de crédito/débito (Visa, Mastercard, American Express) vía Stripe y transferencias bancarias locales vía PayPhone para clientes en Ecuador.'
              },
              {
                q: '¿Puedo cancelar en cualquier momento?',
                a: 'Sí, puedes cancelar tu suscripción en cualquier momento desde tu panel de control. No hay contratos de permanencia ni penalizaciones.'
              },
              {
                q: '¿Ofrecen garantía de reembolso?',
                a: 'Sí, ofrecemos garantía de reembolso de 30 días en todos los planes. Si no estás satisfecho, te devolvemos tu dinero.'
              },
              {
                q: '¿Los precios incluyen impuestos?',
                a: 'Los precios mostrados no incluyen IVA. El impuesto aplicable se calculará en el checkout según tu ubicación.'
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 mb-4">Métodos de pago aceptados</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="px-6 py-3 bg-white rounded-lg border border-gray-200 font-bold text-blue-600">
              VISA
            </div>
            <div className="px-6 py-3 bg-white rounded-lg border border-gray-200 font-bold text-orange-600">
              Mastercard
            </div>
            <div className="px-6 py-3 bg-white rounded-lg border border-gray-200 font-bold text-blue-800">
              American Express
            </div>
            <div className="px-6 py-3 bg-white rounded-lg border border-gray-200 font-bold text-teal-600">
              PayPhone
            </div>
            <div className="px-6 py-3 bg-white rounded-lg border border-gray-200">
              <span className="text-purple-600 font-bold">Stripe</span>
              <span className="text-xs text-gray-500 ml-2">Secure</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
