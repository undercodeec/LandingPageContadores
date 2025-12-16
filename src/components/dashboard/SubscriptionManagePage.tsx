import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Calendar,
  AlertCircle,
  Download,
  Plus,
  Sparkles,
  Check
} from 'lucide-react';

export function SubscriptionManagePage() {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // No active subscription initially
  const subscription = null;
  const paymentMethods: any[] = [];
  const invoices: any[] = [];

  const handleCancelSubscription = () => {
    console.log('Canceling subscription...');
    setShowCancelModal(false);
    alert('Tu suscripción será cancelada al final del período de facturación actual');
  };

  const handleUpgrade = (newPlan: string) => {
    console.log('Upgrading to:', newPlan);
    setShowUpgradeModal(false);
    alert(`Actualizando a plan ${newPlan}...`);
  };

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
            {/* No Active Plan */}
            <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-teal-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                No tienes un plan activo
              </h2>
              <p className="text-gray-600 mb-6">
                Elige el plan perfecto para tus necesidades y empieza a crear landing pages profesionales
              </p>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <Sparkles size={20} />
                Ver Planes Disponibles
              </Link>
            </div>

            {/* Features Preview */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">Plan Express</h3>
                <p className="text-2xl font-bold text-teal-600 mb-3">$150</p>
                <p className="text-sm text-gray-600 mb-4">Pago único</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>Plantilla automática</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>Entrega en minutos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>Chatbot IA incluido</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-cyan-300 rounded-xl p-6 relative">
                <div className="absolute -top-3 right-4 bg-cyan-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Plan Premium</h3>
                <p className="text-2xl font-bold text-cyan-600 mb-3">$500-1500</p>
                <p className="text-sm text-gray-600 mb-4">Personalizado</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span>Diseño personalizado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span>10-30 minutos entrega</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span>Soporte prioritario</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-gray-50 border border-gray-200 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">Plan Custom</h3>
                <p className="text-2xl font-bold text-gray-800 mb-3">$2000+</p>
                <p className="text-sm text-gray-600 mb-4">A medida</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-gray-700 flex-shrink-0 mt-0.5" />
                    <span>Diseño custom 100%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-gray-700 flex-shrink-0 mt-0.5" />
                    <span>Funcionalidades avanzadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-gray-700 flex-shrink-0 mt-0.5" />
                    <span>Consultoría incluida</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Empty States for Other Sections */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* No Payment Methods */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Métodos de Pago</h3>
                  <Link 
                    to="/pricing"
                    className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Agregar
                  </Link>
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

        {/* Upgrade Modal */}
        {showUpgradeModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="font-bold text-gray-900 mb-4">Cambiar de Plan</h3>
              <div className="space-y-3 mb-6">
                <button
                  onClick={() => handleUpgrade('Express')}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-teal-600 transition-all text-left"
                >
                  <p className="font-semibold text-gray-900">Plan Express</p>
                  <p className="text-sm text-gray-600">$150 USD / pago único</p>
                </button>
                <button
                  onClick={() => handleUpgrade('Custom')}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-teal-600 transition-all text-left"
                >
                  <p className="font-semibold text-gray-900">Plan Custom</p>
                  <p className="text-sm text-gray-600">$2000-5000 USD / proyecto</p>
                </button>
              </div>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
