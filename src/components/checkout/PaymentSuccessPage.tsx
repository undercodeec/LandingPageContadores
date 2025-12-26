import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowRight, Download, Mail, Home } from 'lucide-react';

const PLANS = {
  'landing-page': {
    name: 'Landing Page Profesional',
    price: '$180 USD',
  },
  'email-corporativo': {
    name: 'Email Profesional Clientes Premium',
    price: '$39 USD/año',
  },
  'paquete-completo': {
    name: 'Presencia Digital Profesional Total',
    price: '$200 USD',
  },
};

export function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get('plan');
  const plan = planParam && PLANS[planParam as keyof typeof PLANS] 
    ? PLANS[planParam as keyof typeof PLANS] 
    : null;

  useEffect(() => {
    // Confetti animation or success tracking
    console.log('Payment successful for plan:', planParam);
  }, [planParam]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>

          {/* Success Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¡Pago Exitoso! 🎉
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Tu compra ha sido procesada correctamente
          </p>

          {/* Plan Details */}
          {plan && (
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200 rounded-xl p-6 mb-8">
              <p className="text-sm text-teal-700 mb-2 font-medium">Plan Adquirido:</p>
              <h2 className="text-2xl font-bold text-teal-900 mb-2">
                {plan.name}
              </h2>
              <p className="text-xl font-semibold text-teal-700">
                {plan.price}
              </p>
            </div>
          )}

          {/* What's Next */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
            <h3 className="font-bold text-gray-900 mb-4 text-center">¿Qué sigue ahora?</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 font-bold">1</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Revisa tu email</p>
                  <p className="text-sm text-gray-600">
                    Te enviamos la confirmación de compra y los siguientes pasos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 font-bold">2</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Nuestro equipo te contactará</p>
                  <p className="text-sm text-gray-600">
                    En las próximas 24 horas para iniciar el proceso
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-600 font-bold">3</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Accede a tu dashboard</p>
                  <p className="text-sm text-gray-600">
                    Gestiona tu proyecto desde tu panel de control
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Link
              to="/dashboard"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Home size={20} />
              Ir al Dashboard
            </Link>
            <Link
              to="/dashboard/subscription"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
            >
              Ver Suscripción
              <ArrowRight size={20} />
            </Link>
          </div>

          {/* Contact Support */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-600 mb-3">
              ¿Necesitas ayuda? Contáctanos
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
              <a
                href="mailto:soporte@landingpage.ec"
                className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium"
              >
                <Mail size={16} />
                soporte@landingpage.ec
              </a>
              <span className="hidden sm:inline text-gray-400">|</span>
              <a
                href="tel:+593999999999"
                className="text-teal-600 hover:text-teal-700 font-medium"
              >
                +593 99 999 9999
              </a>
            </div>
          </div>
        </div>

        {/* Download Invoice */}
        <div className="text-center mt-6">
          <button className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium">
            <Download size={18} />
            Descargar Factura (próximamente)
          </button>
        </div>
      </div>
    </div>
  );
}
