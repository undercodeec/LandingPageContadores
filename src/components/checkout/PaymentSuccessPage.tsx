import { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Download, ArrowRight, Home } from 'lucide-react';

export function PaymentSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const planName = location.state?.planName || 'Premium';
  const price = location.state?.price || 800;
  const total = location.state?.total || price * 1.12;

  useEffect(() => {
    // Simulate sending confirmation email
    console.log('Sending confirmation email...');
    
    // In production, trigger webhook to:
    // 1. Send confirmation email
    // 2. Activate subscription
    // 3. Grant access to features
    // 4. Create invoice
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            ¡Pago Exitoso!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Tu suscripción ha sido activada correctamente
          </p>

          {/* Order Details */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 mb-8 border border-teal-200">
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-sm text-gray-600 mb-1">Plan Seleccionado</p>
                <p className="font-bold text-gray-900">Plan {planName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 mb-1">Total Pagado</p>
                <p className="font-bold text-teal-600 text-xl">
                  ${total.toFixed(2)} USD
                </p>
              </div>
            </div>
          </div>

          {/* Confirmation Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-left">
            <p className="text-sm text-blue-900 mb-2">
              <strong>Confirmación enviada:</strong>
            </p>
            <p className="text-sm text-blue-800">
              Hemos enviado un email de confirmación con los detalles de tu compra y la factura. 
              Revisa tu bandeja de entrada y spam.
            </p>
          </div>

          {/* Next Steps */}
          <div className="mb-8 text-left">
            <h3 className="font-bold text-gray-900 mb-4">Próximos Pasos:</h3>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium text-gray-900">Accede a tu Dashboard</p>
                  <p className="text-sm text-gray-600">
                    Empieza a crear tus landing pages desde el panel de control
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium text-gray-900">Elige una Plantilla</p>
                  <p className="text-sm text-gray-600">
                    Selecciona el diseño que mejor se adapte a tu negocio
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium text-gray-900">Personaliza tu Sitio</p>
                  <p className="text-sm text-gray-600">
                    Añade tu contenido, colores y publica en minutos
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/dashboard"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Ir al Dashboard
              <ArrowRight size={20} />
            </Link>
            <button
              onClick={() => window.print()}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
            >
              <Download size={20} />
              Descargar Factura
            </button>
          </div>

          {/* Support */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              ¿Necesitas ayuda?{' '}
              <Link to="/help" className="text-teal-600 hover:underline font-medium">
                Contacta a soporte
              </Link>{' '}
              o visita nuestro{' '}
              <Link to="/docs" className="text-teal-600 hover:underline font-medium">
                centro de ayuda
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors"
          >
            <Home size={18} />
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
