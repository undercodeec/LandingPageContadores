import { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Calendar,
  AlertCircle,
  Download,
  Plus,
  Sparkles,
  Check,
  Mail,
  Package,
  ArrowRight,
  ShoppingCart
} from 'lucide-react';

// Plan definitions matching PricingSection
const PLANS = {
  'landing-page': {
    id: 'landing-page',
    name: 'Landing Page Profesional',
    price: 180,
    priceText: '$180',
    priceDetail: 'USD',
    badge: 'PRODUCTO ESTRELLA',
    badgeColor: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    description: 'Tu máquina automática de generar leads',
    features: [
      'Fórmula probada de conversión',
      'Diferenciación total frente a competidores',
      'Contacto instantáneo vía WhatsApp y formulario',
      'Hosting Premium incluido',
      'Dominio .com',
      'Diseño 100% Personalizado',
      'Copywriting Persuasivo que CONVIERTE',
    ],
    icon: Package,
    color: 'from-teal-600 to-cyan-600',
  },
  'email-corporativo': {
    id: 'email-corporativo',
    name: 'Email Profesional Clientes Premium',
    price: 39,
    priceText: '$39',
    priceDetail: 'USD/AÑO',
    priceSubtext: '$3.25/mes',
    badge: 'COMPLEMENTO PERFECTO',
    badgeColor: 'bg-gradient-to-r from-blue-500 to-purple-500',
    description: 'Credibilidad instantánea para contadores exigentes',
    features: [
      '5 cuentas corporativas con tu marca',
      'Tu marca en cada email enviado',
      'Organización total de comunicaciones',
      'Backup automático de información crítica',
      'Cifrado de seguridad empresarial',
      'Compatibilidad con todos tus dispositivos',
    ],
    icon: Mail,
    color: 'from-blue-600 to-purple-600',
  },
  'paquete-completo': {
    id: 'paquete-completo',
    name: 'Presencia Digital Profesional Total',
    price: 200,
    priceText: '$200',
    priceDetail: 'USD',
    priceComparison: 'Vs $219 por separado',
    badge: 'MEJOR INVERSIÓN 🔥 AHORRA $19',
    badgeColor: 'bg-gradient-to-r from-red-500 to-pink-500',
    description: 'Web + Email - La combinación que multiplica tu captación',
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
    icon: Sparkles,
    color: 'from-pink-600 to-purple-600',
  },
};

export function SubscriptionManagePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  // No active subscription initially
  const subscription = null;
  const paymentMethods: any[] = [];
  const invoices: any[] = [];

  // Detect plan from URL parameter
  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam && PLANS[planParam as keyof typeof PLANS]) {
      setSelectedPlan(planParam);
    }
  }, [searchParams]);

  const handleCancelSubscription = () => {
    console.log('Canceling subscription...');
    setShowCancelModal(false);
    alert('Tu suscripción será cancelada al final del período de facturación actual');
  };

  const handleProceedToCheckout = () => {
    if (selectedPlan) {
      navigate(`/checkout?plan=${selectedPlan}`);
    }
  };

  const handleClearSelection = () => {
    setSelectedPlan(null);
    navigate('/dashboard/subscription');
  };

  const currentPlan = selectedPlan ? PLANS[selectedPlan as keyof typeof PLANS] : null;

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Suscripción y Facturación
          </h1>
          <p className="text-gray-600">
            Gestiona tu plan, métodos de pago y facturas
          </p>
        </div>

        {subscription === null ? (
          /* Empty State - No Subscription */
          <div className="max-w-4xl mx-auto">
            {/* Selected Plan Card or No Plan Message */}
            {currentPlan ? (
              <div className="bg-white rounded-xl border-2 border-teal-500 shadow-xl p-8 mb-6">
                {/* Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`${currentPlan.badgeColor} text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg`}>
                    {currentPlan.badge}
                  </span>
                  <button
                    onClick={handleClearSelection}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Cambiar plan
                  </button>
                </div>

                {/* Plan Header */}
                <div className="flex items-start gap-6 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${currentPlan.color.replace('from-', 'from-').replace('to-', 'to-').replace(/\d+/g, '100')} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    {currentPlan.icon && <currentPlan.icon className="w-8 h-8 text-teal-600" />}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">
                      {currentPlan.name}
                    </h2>
                    <p className="text-gray-600 mb-4">{currentPlan.description}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-gray-900">
                        {currentPlan.priceText}
                      </span>
                      <span className="text-lg text-gray-500">
                        {currentPlan.priceDetail}
                      </span>
                      {currentPlan.priceSubtext && (
                        <span className="text-sm text-gray-500">
                          ({currentPlan.priceSubtext})
                        </span>
                      )}
                      {currentPlan.priceComparison && (
                        <span className="text-sm text-red-600 font-semibold">
                          {currentPlan.priceComparison}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h3 className="font-bold text-gray-900 mb-4">Incluye:</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {currentPlan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleProceedToCheckout}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r ${currentPlan.color} text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all`}
                  >
                    <ShoppingCart size={20} />
                    Proceder al Pago
                  </button>
                  <Link
                    to="/#pricing"
                    className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                  >
                    Ver Otros Planes
                  </Link>
                </div>

                {/* Info Banner */}
                <div className="mt-6 bg-teal-50 border border-teal-200 rounded-lg p-4">
                  <p className="text-sm text-teal-800">
                    <strong>Próximo paso:</strong> Completa la información de facturación para finalizar tu compra de forma segura.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  No tienes un plan activo
                </h2>
                <p className="text-gray-600 mb-6">
                  Revisa los planes disponibles y elige el que mejor se adapte a tus necesidades
                </p>
                <Link
                  to="/#pricing"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Sparkles size={20} />
                  Ver Planes Disponibles
                </Link>
              </div>
            )}

            {/* Empty States for Other Sections */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* No Payment Methods */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Métodos de Pago</h3>
                </div>
                <div className="text-center py-8">
                  <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">
                    No tienes métodos de pago guardados
                  </p>
                </div>
              </div>

              {/* No Invoices */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Historial de Facturas</h3>
                </div>
                <div className="text-center py-8">
                  <Download className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">
                    No tienes facturas disponibles
                  </p>
                </div>
              </div>
            </div>

            {/* Support Section */}
            <div className="mt-6 bg-teal-50 border border-teal-200 rounded-xl p-6">
              <h3 className="font-bold text-teal-900 mb-2">¿Tienes Preguntas?</h3>
              <p className="text-sm text-teal-800 mb-4">
                Nuestro equipo está disponible para ayudarte a elegir el mejor plan para tu negocio.
              </p>
              <div className="flex gap-4">
                <a
                  href="mailto:billing@landingpage.ec"
                  className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                >
                  billing@landingpage.ec
                </a>
                <span className="text-gray-400">|</span>
                <a
                  href="tel:+593999999999"
                  className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                >
                  +593 99 999 9999
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Active Subscription View - Will be shown when user has a subscription */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* This section will be implemented when user subscribes */}
            <div className="lg:col-span-2">
              <p className="text-gray-500">Subscription details will appear here</p>
            </div>
          </div>
        )}

        {/* Cancel Modal */}
        {showCancelModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    ¿Cancelar Suscripción?
                  </h3>
                  <p className="text-sm text-gray-600">
                    Perderás acceso a todas las funcionalidades premium.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                >
                  No, Mantener Plan
                </button>
                <button
                  onClick={handleCancelSubscription}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
                >
                  Sí, Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
