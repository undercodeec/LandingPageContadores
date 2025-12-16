import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  CreditCard,
  Lock,
  ArrowLeft,
  Check,
  AlertCircle,
  Loader2
} from 'lucide-react';

// Simulated Stripe card element (in production, use @stripe/react-stripe-js)
function CardElement({ onChange }: { onChange: (valid: boolean) => void }) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  useEffect(() => {
    // Simple validation
    const isValid = cardNumber.length === 19 && expiry.length === 5 && cvc.length === 3;
    onChange(isValid);
  }, [cardNumber, expiry, cvc, onChange]);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Número de Tarjeta
        </label>
        <div className="relative">
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Fecha de Expiración
          </label>
          <input
            type="text"
            value={expiry}
            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
            placeholder="MM/AA"
            maxLength={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CVC
          </label>
          <input
            type="text"
            value={cvc}
            onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 3))}
            placeholder="123"
            maxLength={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>
    </div>
  );
}

const planDetails: Record<string, any> = {
  express: {
    name: 'Express',
    price: 150,
    billingPeriod: 'pago único',
    features: ['1 sitio web', 'Plantillas prediseñadas', 'Diseño responsivo', 'Soporte por email']
  },
  premium: {
    name: 'Premium',
    price: 800,
    billingPeriod: 'mensual',
    features: ['Hasta 5 sitios', 'Diseño personalizado', 'Analytics completo', 'Soporte prioritario']
  },
  custom: {
    name: 'Custom',
    price: 3000,
    billingPeriod: 'proyecto',
    features: ['Sitios ilimitados', 'Diseño único', 'Desarrollo a medida', 'Gestor dedicado']
  }
};

export function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'payphone'>('stripe');
  const [isCardValid, setIsCardValid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  
  // Get plan info from navigation state
  const planId = location.state?.planId || 'premium';
  const customPrice = location.state?.price;
  const plan = planDetails[planId];
  const finalPrice = customPrice || plan.price;

  // Billing info
  const [billingInfo, setBillingInfo] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    country: 'Ecuador',
    city: '',
    address: '',
    postalCode: ''
  });

  const tax = finalPrice * 0.12; // 12% IVA Ecuador
  const total = finalPrice + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (paymentMethod === 'stripe' && !isCardValid) {
      setError('Por favor completa los datos de la tarjeta');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // In production, this would call Stripe API or PayPhone API
      console.log('Processing payment...', {
        planId,
        price: finalPrice,
        method: paymentMethod,
        billingInfo
      });

      // Redirect to success page
      navigate('/checkout/success', {
        state: {
          planId,
          planName: plan.name,
          price: finalPrice,
          total
        }
      });
    }, 2000);
  };

  if (!user) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-4"
          >
            <ArrowLeft size={20} />
            Volver a Planes
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Finalizar Compra</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Billing Information */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Información de Facturación
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      value={billingInfo.fullName}
                      onChange={(e) => setBillingInfo({ ...billingInfo, fullName: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={billingInfo.email}
                      onChange={(e) => setBillingInfo({ ...billingInfo, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      País
                    </label>
                    <select
                      value={billingInfo.country}
                      onChange={(e) => setBillingInfo({ ...billingInfo, country: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option>Ecuador</option>
                      <option>Colombia</option>
                      <option>Perú</option>
                      <option>Otro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ciudad
                    </label>
                    <input
                      type="text"
                      value={billingInfo.city}
                      onChange={(e) => setBillingInfo({ ...billingInfo, city: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección
                  </label>
                  <input
                    type="text"
                    value={billingInfo.address}
                    onChange={(e) => setBillingInfo({ ...billingInfo, address: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </form>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Método de Pago
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === 'stripe'
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">Tarjeta de Crédito</span>
                    {paymentMethod === 'stripe' && (
                      <Check className="text-teal-600" size={20} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 text-left">Visa, Mastercard, Amex</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('payphone')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === 'payphone'
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">PayPhone</span>
                    {paymentMethod === 'payphone' && (
                      <Check className="text-teal-600" size={20} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 text-left">Solo Ecuador</p>
                </button>
              </div>

              {/* Stripe Card Form */}
              {paymentMethod === 'stripe' && (
                <div>
                  <CardElement onChange={setIsCardValid} />
                  
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
                    <Lock className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                    <div>
                      <p className="text-sm font-medium text-blue-900">
                        Pago seguro con Stripe
                      </p>
                      <p className="text-xs text-blue-700 mt-1">
                        Tus datos están protegidos con encriptación SSL de nivel bancario
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* PayPhone Instructions */}
              {paymentMethod === 'payphone' && (
                <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                  <h4 className="font-semibold text-teal-900 mb-2">
                    Pago con PayPhone
                  </h4>
                  <ol className="text-sm text-teal-800 space-y-1 list-decimal list-inside">
                    <li>Serás redirigido a PayPhone para completar el pago</li>
                    <li>Escanea el código QR con tu app de PayPhone</li>
                    <li>Confirma el pago en tu teléfono</li>
                    <li>Regresarás automáticamente aquí</li>
                  </ol>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isProcessing || (paymentMethod === 'stripe' && !isCardValid)}
              className="w-full py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Procesando Pago...
                </>
              ) : (
                <>
                  <Lock size={20} />
                  Pagar ${total.toFixed(2)}
                </>
              )}
            </button>

            <p className="text-xs text-center text-gray-500">
              Al completar la compra, aceptas nuestros{' '}
              <Link to="/terms" className="text-teal-600 hover:underline">
                Términos y Condiciones
              </Link>{' '}
              y{' '}
              <Link to="/privacy" className="text-teal-600 hover:underline">
                Política de Privacidad
              </Link>
            </p>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Resumen del Pedido
              </h2>

              {/* Plan Details */}
              <div className="mb-6 p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg border border-teal-200">
                <h3 className="font-bold text-gray-900 mb-1">
                  Plan {plan.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Facturación {plan.billingPeriod}
                </p>
                <ul className="space-y-2">
                  {plan.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="text-teal-600 flex-shrink-0 mt-0.5" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-medium">${finalPrice.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-gray-700">
                  <span>IVA (12%)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-teal-600">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">USD</p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-gray-200 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="text-green-600 flex-shrink-0" size={18} />
                  <span>Garantía de reembolso 30 días</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="text-green-600 flex-shrink-0" size={18} />
                  <span>Soporte técnico incluido</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Check className="text-green-600 flex-shrink-0" size={18} />
                  <span>Cancela cuando quieras</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
