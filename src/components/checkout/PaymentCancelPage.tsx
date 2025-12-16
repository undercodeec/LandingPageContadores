import { Link } from 'react-router-dom';
import { XCircle, ArrowLeft, HelpCircle, Home } from 'lucide-react';

export function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Cancel Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          {/* Cancel Icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Pago Cancelado
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            No se ha realizado ningún cargo a tu tarjeta
          </p>

          {/* Information */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8 text-left">
            <h3 className="font-semibold text-yellow-900 mb-2">
              ¿Qué sucedió?
            </h3>
            <ul className="text-sm text-yellow-800 space-y-2">
              <li>• Has cancelado el proceso de pago</li>
              <li>• No se ha procesado ningún cargo</li>
              <li>• Puedes intentar nuevamente cuando quieras</li>
            </ul>
          </div>

          {/* Common Issues */}
          <div className="mb-8 text-left">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <HelpCircle size={20} />
              ¿Tuviste algún problema?
            </h3>
            <div className="space-y-3">
              <details className="bg-gray-50 rounded-lg p-4 cursor-pointer">
                <summary className="font-medium text-gray-900">
                  Tarjeta rechazada
                </summary>
                <p className="text-sm text-gray-600 mt-2">
                  Verifica que tu tarjeta tenga fondos suficientes y que los datos sean correctos. 
                  Contacta a tu banco si el problema persiste.
                </p>
              </details>

              <details className="bg-gray-50 rounded-lg p-4 cursor-pointer">
                <summary className="font-medium text-gray-900">
                  Error de conexión
                </summary>
                <p className="text-sm text-gray-600 mt-2">
                  Puede que hayas perdido la conexión a internet. Intenta nuevamente con una 
                  conexión estable.
                </p>
              </details>

              <details className="bg-gray-50 rounded-lg p-4 cursor-pointer">
                <summary className="font-medium text-gray-900">
                  Otro problema
                </summary>
                <p className="text-sm text-gray-600 mt-2">
                  Si tienes dudas o problemas técnicos, nuestro equipo de soporte está disponible 
                  24/7 para ayudarte.
                </p>
              </details>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link
              to="/pricing"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <ArrowLeft size={20} />
              Volver a Planes
            </Link>
            <Link
              to="/help"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
            >
              <HelpCircle size={20} />
              Contactar Soporte
            </Link>
          </div>

          {/* Alternative Payment Methods */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-left">
            <h4 className="font-semibold text-blue-900 mb-3">
              Métodos de Pago Alternativos
            </h4>
            <p className="text-sm text-blue-800 mb-4">
              Si tienes problemas con tarjeta de crédito, prueba:
            </p>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>• <strong>PayPhone:</strong> Para clientes en Ecuador</li>
              <li>• <strong>Transferencia bancaria:</strong> Contacta a ventas</li>
              <li>• <strong>PayPal:</strong> Disponible próximamente</li>
            </ul>
          </div>

          {/* Support */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              ¿Necesitas ayuda?{' '}
              <a href="mailto:soporte@landingpage.ec" className="text-teal-600 hover:underline font-medium">
                soporte@landingpage.ec
              </a>{' '}
              o llámanos al{' '}
              <a href="tel:+593999999999" className="text-teal-600 hover:underline font-medium">
                +593 99 999 9999
              </a>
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
