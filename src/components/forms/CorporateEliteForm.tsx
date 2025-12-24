import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

interface FormData {
  // Step 1
  tipoContribuyente: string;
  ciudad: string;
  // Step 2
  facturacionMensual: string;
  // Step 3
  tieneEmpleados: string;
  facturaIVA: string;
  // Step 4
  empresa: string;
  ruc: string;
  correo: string;
  whatsapp: string;
  conociste: string;
}

export function CorporateEliteForm() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    tipoContribuyente: '',
    ciudad: '',
    facturacionMensual: '',
    tieneEmpleados: '',
    facturaIVA: '',
    empresa: '',
    ruc: '',
    correo: '',
    whatsapp: '',
    conociste: ''
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Submit form
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">¡Gracias por enviar tus datos!</h3>
        <p className="text-gray-600">Un contador se pondrá en contacto contigo lo antes posible.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        {step > 1 && (
          <button
            onClick={handleBack}
            className="flex items-center gap-1 text-gray-600 hover:text-pink-600 transition-colors mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Atrás</span>
          </button>
        )}
        
        {step === 1 && (
          <>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Empecemos</h3>
            <p className="text-sm text-gray-600 mb-4">Este proceso te tomará menos de 1 minuto</p>
          </>
        )}
        {step === 2 && (
          <>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Facturación</h3>
            <p className="text-sm text-gray-600 mb-4">Queremos entender el tamaño de tu operación</p>
          </>
        )}
        {step === 3 && (
          <>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Operación</h3>
            <p className="text-sm text-gray-600 mb-4">Esto nos ayuda a asignarte el contador correcto</p>
          </>
        )}
        {step === 4 && (
          <>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Datos finales</h3>
            <p className="text-sm text-gray-600 mb-4">Te contactaremos con una propuesta clara</p>
          </>
        )}

        {/* Progress bar */}
        <div className="flex gap-2 mb-4">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-gradient-to-r from-pink-500 to-pink-600' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <form onSubmit={handleNext} className="space-y-4">
        {/* Step 1: Empecemos */}
        {step === 1 && (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tipo de contribuyente *
              </label>
              <select
                required
                value={formData.tipoContribuyente}
                onChange={(e) => updateFormData('tipoContribuyente', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Selecciona una opción</option>
                <option value="persona-natural">Persona Natural</option>
                <option value="sas">S.A.S</option>
                <option value="sa">S.A</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ciudad *
              </label>
              <input
                type="text"
                required
                value={formData.ciudad}
                onChange={(e) => updateFormData('ciudad', e.target.value)}
                placeholder="Ej: Quito"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>
          </>
        )}

        {/* Step 2: Facturación */}
        {step === 2 && (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Facturación mensual aproximada *
              </label>
              <select
                required
                value={formData.facturacionMensual}
                onChange={(e) => updateFormData('facturacionMensual', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Selecciona un rango</option>
                <option value="0-5000">$0 - $5,000</option>
                <option value="5000-20000">$5,000 - $20,000</option>
                <option value="20000-50000">$20,000 - $50,000</option>
                <option value="50000-100000">$50,000 - $100,000</option>
                <option value="100000+">Más de $100,000</option>
              </select>
            </div>
          </>
        )}

        {/* Step 3: Operación */}
        {step === 3 && (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ¿Tienes empleados? *
              </label>
              <select
                required
                value={formData.tieneEmpleados}
                onChange={(e) => updateFormData('tieneEmpleados', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Selecciona una opción</option>
                <option value="no">No</option>
                <option value="1-5">1 - 5 empleados</option>
                <option value="6-10">6 - 10 empleados</option>
                <option value="11-50">11 - 50 empleados</option>
                <option value="50+">Más de 50 empleados</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ¿Facturas con IVA? *
              </label>
              <select
                required
                value={formData.facturaIVA}
                onChange={(e) => updateFormData('facturaIVA', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Selecciona una opción</option>
                <option value="si">Sí</option>
                <option value="no">No</option>
                <option value="aveces">A veces</option>
              </select>
            </div>
          </>
        )}

        {/* Step 4: Datos finales */}
        {step === 4 && (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Empresa *
              </label>
              <input
                type="text"
                required
                value={formData.empresa}
                onChange={(e) => updateFormData('empresa', e.target.value)}
                placeholder="Nombre de tu empresa"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                RUC *
              </label>
              <input
                type="text"
                required
                value={formData.ruc}
                onChange={(e) => updateFormData('ruc', e.target.value)}
                placeholder="0000000000001"
                maxLength={13}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">{formData.ruc.length} / 13</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Correo electrónico *
              </label>
              <input
                type="email"
                required
                value={formData.correo}
                onChange={(e) => updateFormData('correo', e.target.value)}
                placeholder="ejemplo@empresa.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={formData.whatsapp}
                onChange={(e) => updateFormData('whatsapp', e.target.value)}
                placeholder="0999999999"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Ejemplo: 0999999999</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ¿Cómo conociste a Yiska? *
              </label>
              <select
                required
                value={formData.conociste}
                onChange={(e) => updateFormData('conociste', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Selecciona una opción</option>
                <option value="google">Buscando en Google</option>
                <option value="tiktok">TikTok</option>
                <option value="instagram">Instagram</option>
                <option value="ludwig">Ludwig el Profesor</option>
                <option value="referido">Por un referido</option>
                <option value="bic">Informe BIC Ecuador</option>
                <option value="derecho">Derecho Ecuador</option>
              </select>
            </div>
          </>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
        >
          {step < 4 ? 'Siguiente' : 'Enviar'}
        </button>
      </form>
    </div>
  );
}
