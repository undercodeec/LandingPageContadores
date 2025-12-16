import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    id: 1,
    question: '¿Cómo funciona el proceso de creación?',
    answer: 'Es muy simple: 1) Conversas con nuestro chatbot inteligente. 2) Recibes una propuesta personalizada. 3) Realizas el pago. 4) Tu landing page está lista en minutos con acceso completo a tu panel de administración.'
  },
  {
    id: 2,
    question: '¿Puedo editar mi landing page después?',
    answer: 'Absolutamente. Tendrás acceso completo a un panel intuitivo donde puedes editar textos, imágenes, información de contacto, servicios y más. La estructura base se mantiene para garantizar el diseño profesional.'
  },
  {
    id: 3,
    question: '¿Incluye hosting y dominio?',
    answer: 'Sí. Todos nuestros planes incluyen hosting rápido y seguro durante el primer año. También incluimos un subdominio gratis. Si deseas tu propio dominio (.com, .ec, etc.), podemos configurarlo sin costo adicional.'
  },
  {
    id: 4,
    question: '¿El diseño se ve profesional?',
    answer: 'Totalmente. Nuestras plantillas están diseñadas específicamente para contadores por diseñadores profesionales. Son responsivas, rápidas y transmiten confianza desde el primer segundo.'
  },
  {
    id: 5,
    question: '¿Qué soporte incluye?',
    answer: 'Plan Express incluye soporte vía email. Plan Personalizado incluye soporte prioritario. Plan Premium incluye soporte VIP con videollamadas de consultoría y asistencia en tiempo real.'
  },
  {
    id: 6,
    question: '¿Puedo cambiar de plantilla más adelante?',
    answer: 'Sí. Puedes cambiar de plantilla pagando solo la diferencia del plan. El cambio se realiza en 24 horas preservando todo tu contenido. También puedes hacer upgrade en cualquier momento.'
  }
];

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-teal-50 rounded-full text-teal-700 font-semibold text-sm mb-6">
            Preguntas Frecuentes
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            ¿Tienes Dudas?
          </h2>
          <p className="text-lg text-gray-600">
            Aquí respondemos las preguntas más comunes de nuestros clientes
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-teal-300 transition-all"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
                  {openId === faq.id ? (
                    <Minus className="w-4 h-4 text-teal-600" />
                  ) : (
                    <Plus className="w-4 h-4 text-teal-600" />
                  )}
                </div>
              </button>

              {openId === faq.id && (
                <div className="px-6 pb-4 pt-2">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center bg-teal-50 rounded-2xl p-8 border border-teal-200">
          <h3 className="text-xl font-bold text-gray-900 mb-2">¿Aún tienes preguntas?</h3>
          <p className="text-gray-600 mb-6">
            Nuestro equipo está listo para ayudarte. Escríbenos o chatea con nuestro asistente IA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
              Chatear Ahora
            </button>
            <Link to="/register" className="px-6 py-3 border-2 border-teal-300 text-teal-700 rounded-xl font-semibold hover:bg-teal-50 transition-all text-center">
              Crear Cuenta
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}