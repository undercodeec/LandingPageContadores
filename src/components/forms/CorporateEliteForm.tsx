import { useState, useMemo } from 'react';
import { ChevronLeft, Trash2, Plus, Type, Mail, Phone, Hash, MessageSquare, List } from 'lucide-react';
import { EditableText } from '../editor/EditableText';
import { EditableButton } from '../editor/EditableButton';
import { EditableElementWrapper } from '../editor/EditableElementWrapper';
import { WidgetRenderer } from '../editor/WidgetRenderer';
import { EditableSelect } from '../editor/EditableSelect';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import type { FormField } from '../../contexts/TemplateEditorContext';

interface FormData {
  [key: string]: string;
}

// Prefijo único para este formulario
const FORM_PREFIX = 'ce-form';

// Hook seguro para usar el contexto del editor (puede no estar disponible en preview)
function useSafeTemplateEditor() {
  try {
    return useTemplateEditor();
  } catch (error) {
    // Si no hay contexto disponible, retornar valores por defecto
    return {
      editMode: false,
      getFormFields: () => [],
      addFormField: () => {},
      removeFormField: () => {},
      getColor: (id: string, defaultValue: string) => defaultValue
    };
  }
}

// Campos por defecto para cada paso
const DEFAULT_STEP1_FIELDS: FormField[] = [
  {
    id: 'ce-field-tipo',
    type: 'select',
    label: 'Tipo de contribuyente *',
    placeholder: 'Selecciona una opción',
    required: true,
    name: 'tipoContribuyente',
    options: [
      { value: 'persona-natural', label: 'Persona Natural' },
      { value: 'sas', label: 'S.A.S' },
      { value: 'sa', label: 'S.A' },
      { value: 'otro', label: 'Otro' }
    ]
  },
  {
    id: 'ce-field-ciudad',
    type: 'text',
    label: 'Ciudad *',
    placeholder: 'Ej: Quito',
    required: true,
    name: 'ciudad'
  }
];

const DEFAULT_STEP2_FIELDS: FormField[] = [
  {
    id: 'ce-field-facturacion',
    type: 'select',
    label: 'Facturación mensual aproximada *',
    placeholder: 'Selecciona un rango',
    required: true,
    name: 'facturacionMensual',
    options: [
      { value: '0-5000', label: '$0 - $5,000' },
      { value: '5000-20000', label: '$5,000 - $20,000' },
      { value: '20000-50000', label: '$20,000 - $50,000' },
      { value: '50000-100000', label: '$50,000 - $100,000' },
      { value: '100000+', label: 'Más de $100,000' }
    ]
  }
];

const DEFAULT_STEP3_FIELDS: FormField[] = [
  {
    id: 'ce-field-empleados',
    type: 'select',
    label: '¿Tienes empleados? *',
    placeholder: 'Selecciona una opción',
    required: true,
    name: 'tieneEmpleados',
    options: [
      { value: 'no', label: 'No' },
      { value: '1-5', label: '1 - 5 empleados' },
      { value: '6-10', label: '6 - 10 empleados' },
      { value: '11-50', label: '11 - 50 empleados' },
      { value: '50+', label: 'Más de 50 empleados' }
    ]
  },
  {
    id: 'ce-field-iva',
    type: 'select',
    label: '¿Facturas con IVA? *',
    placeholder: 'Selecciona una opción',
    required: true,
    name: 'facturaIVA',
    options: [
      { value: 'si', label: 'Sí' },
      { value: 'no', label: 'No' },
      { value: 'aveces', label: 'A veces' }
    ]
  }
];

const DEFAULT_STEP4_FIELDS: FormField[] = [
  {
    id: 'ce-field-empresa',
    type: 'text',
    label: 'Empresa *',
    placeholder: 'Nombre de tu empresa',
    required: true,
    name: 'empresa'
  },
  {
    id: 'ce-field-ruc',
    type: 'text',
    label: 'RUC *',
    placeholder: '0000000000001',
    required: true,
    name: 'ruc'
  },
  {
    id: 'ce-field-correo',
    type: 'email',
    label: 'Correo electrónico *',
    placeholder: 'ejemplo@empresa.com',
    required: true,
    name: 'correo'
  },
  {
    id: 'ce-field-whatsapp',
    type: 'tel',
    label: 'WhatsApp *',
    placeholder: '0999999999',
    required: true,
    name: 'whatsapp'
  },
  {
    id: 'ce-field-conociste',
    type: 'select',
    label: '¿Cómo conociste a Yiska? *',
    placeholder: 'Selecciona una opción',
    required: true,
    name: 'conociste',
    options: [
      { value: 'google', label: 'Buscando en Google' },
      { value: 'tiktok', label: 'TikTok' },
      { value: 'instagram', label: 'Instagram' },
      { value: 'ludwig', label: 'Ludwig el Profesor' },
      { value: 'referido', label: 'Por un referido' },
      { value: 'bic', label: 'Informe BIC Ecuador' },
      { value: 'derecho', label: 'Derecho Ecuador' }
    ]
  }
];

// Tipos de campos disponibles
const FIELD_TYPES = [
  { type: 'text' as const, icon: Type, label: 'Texto', placeholder: 'Ingresa texto...' },
  { type: 'email' as const, icon: Mail, label: 'Email', placeholder: 'email@ejemplo.com' },
  { type: 'tel' as const, icon: Phone, label: 'Teléfono', placeholder: '+593 99 999 9999' },
  { type: 'number' as const, icon: Hash, label: 'Número', placeholder: '123' },
  { type: 'textarea' as const, icon: MessageSquare, label: 'Mensaje', placeholder: 'Escribe aquí...' },
  { type: 'select' as const, icon: List, label: 'Selección', placeholder: 'Selecciona...', options: [
    { value: 'opcion1', label: 'Opción 1' },
    { value: 'opcion2', label: 'Opción 2' }
  ]}
];

export function CorporateEliteForm() {
  const { editMode, getFormFields, addFormField, removeFormField, getColor } = useSafeTemplateEditor();
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({});
  const [fieldsInitialized, setFieldsInitialized] = useState({
    step1: false,
    step2: false,
    step3: false,
    step4: false
  });
  const [showFieldTypeSelector, setShowFieldTypeSelector] = useState<number | null>(null);

  // Función para obtener campos de un paso específico
  const getStepFields = (stepNumber: number) => {
    const stepId = `${FORM_PREFIX}-step${stepNumber}`;
    const contextFields = getFormFields(stepId);
    const defaultFields = stepNumber === 1 ? DEFAULT_STEP1_FIELDS :
                          stepNumber === 2 ? DEFAULT_STEP2_FIELDS :
                          stepNumber === 3 ? DEFAULT_STEP3_FIELDS :
                          DEFAULT_STEP4_FIELDS;
    const isInitialized = stepNumber === 1 ? fieldsInitialized.step1 :
                          stepNumber === 2 ? fieldsInitialized.step2 :
                          stepNumber === 3 ? fieldsInitialized.step3 :
                          fieldsInitialized.step4;

    if (contextFields.length === 0 && !isInitialized) {
      // Inicializar campos por defecto en el contexto
      defaultFields.forEach(field => {
        addFormField(stepId, {
          type: field.type,
          label: field.label,
          placeholder: field.placeholder,
          required: field.required,
          name: field.name,
          options: field.options
        });
      });
      
      // Marcar como inicializado
      setFieldsInitialized(prev => ({
        ...prev,
        [`step${stepNumber}` as keyof typeof prev]: true
      }));
      
      return defaultFields;
    }
    
    return contextFields.length > 0 ? contextFields : defaultFields;
  };

  // Obtener campos usando useMemo para evitar re-renders innecesarios
  const step1Fields = useMemo(() => getStepFields(1), [getFormFields, fieldsInitialized.step1]);
  const step2Fields = useMemo(() => getStepFields(2), [getFormFields, fieldsInitialized.step2]);
  const step3Fields = useMemo(() => getStepFields(3), [getFormFields, fieldsInitialized.step3]);
  const step4Fields = useMemo(() => getStepFields(4), [getFormFields, fieldsInitialized.step4]);

  const currentStepFields = step === 1 ? step1Fields :
                            step === 2 ? step2Fields :
                            step === 3 ? step3Fields :
                            step4Fields;

  // Obtener el color del botón para sincronizar con la barra de progreso
  const buttonColor = getColor('ce-form-submit-button-color', '#ec4899');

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

  // 🆕 Función para avanzar paso manualmente (para modo edición)
  const handleNextStep = (e: React.MouseEvent) => {
    // Solo funciona en modo edición y cuando se hace clic en el botón, no en el texto
    if (!editMode) return;
    
    const target = e.target as HTMLElement;
    // Si el click viene del EditableText (contenteditable), no hacer nada
    if (target.closest('[contenteditable="true"]')) {
      return;
    }
    
    e.preventDefault();
    e.stopPropagation();
    
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRemoveField = (fieldId: string) => {
    const stepId = `${FORM_PREFIX}-step${step}`;
    removeFormField(stepId, fieldId);
  };

  const handleAddFieldOfType = (fieldType: typeof FIELD_TYPES[number]) => {
    const stepId = `${FORM_PREFIX}-step${step}`;
    addFormField(stepId, {
      type: fieldType.type,
      label: `${fieldType.label} Nuevo`,
      placeholder: fieldType.placeholder,
      required: false,
      name: `campo_${fieldType.type}_${Date.now()}`,
      options: fieldType.options || []
    });
    setShowFieldTypeSelector(null);
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <EditableElementWrapper elementId="ce-form-success-title-wrapper" elementType="text">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            <EditableText id="ce-form-success-title" defaultContent="¡Gracias por enviar tus datos!" tag="span" />
          </h3>
        </EditableElementWrapper>
        <WidgetRenderer afterElementId="ce-form-success-title-wrapper" />
        
        <EditableElementWrapper elementId="ce-form-success-subtitle-wrapper" elementType="text">
          <EditableText id="ce-form-success-subtitle" defaultContent="Un contador se pondrá en contacto contigo lo antes posible." tag="p" className="text-gray-600" />
        </EditableElementWrapper>
        <WidgetRenderer afterElementId="ce-form-success-subtitle-wrapper" />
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
            <EditableElementWrapper elementId="ce-form-step1-title-wrapper" elementType="text">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                <EditableText id="ce-form-step1-title" defaultContent="Empecemos" tag="span" />
              </h3>
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step1-title-wrapper" />
            
            <EditableElementWrapper elementId="ce-form-step1-subtitle-wrapper" elementType="text">
              <EditableText id="ce-form-step1-subtitle" defaultContent="Este proceso te tomará menos de 1 minuto" tag="p" className="text-sm text-gray-600 mb-4" />
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step1-subtitle-wrapper" />
          </>
        )}
        {step === 2 && (
          <>
            <EditableElementWrapper elementId="ce-form-step2-title-wrapper" elementType="text">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                <EditableText id="ce-form-step2-title" defaultContent="Facturación" tag="span" />
              </h3>
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step2-title-wrapper" />
            
            <EditableElementWrapper elementId="ce-form-step2-subtitle-wrapper" elementType="text">
              <EditableText id="ce-form-step2-subtitle" defaultContent="Queremos entender el tamaño de tu operación" tag="p" className="text-sm text-gray-600 mb-4" />
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step2-subtitle-wrapper" />
          </>
        )}
        {step === 3 && (
          <>
            <EditableElementWrapper elementId="ce-form-step3-title-wrapper" elementType="text">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                <EditableText id="ce-form-step3-title" defaultContent="Operación" tag="span" />
              </h3>
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step3-title-wrapper" />
            
            <EditableElementWrapper elementId="ce-form-step3-subtitle-wrapper" elementType="text">
              <EditableText id="ce-form-step3-subtitle" defaultContent="Esto nos ayuda a asignarte el contador correcto" tag="p" className="text-sm text-gray-600 mb-4" />
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step3-subtitle-wrapper" />
          </>
        )}
        {step === 4 && (
          <>
            <EditableElementWrapper elementId="ce-form-step4-title-wrapper" elementType="text">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                <EditableText id="ce-form-step4-title" defaultContent="Datos finales" tag="span" />
              </h3>
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step4-title-wrapper" />
            
            <EditableElementWrapper elementId="ce-form-step4-subtitle-wrapper" elementType="text">
              <EditableText id="ce-form-step4-subtitle" defaultContent="Te contactaremos con una propuesta clara" tag="p" className="text-sm text-gray-600 mb-4" />
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="ce-form-step4-subtitle-wrapper" />
          </>
        )}

        {/* Progress bar */}
        <div className="flex gap-2 mb-4">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-colors ${
                s > step ? 'bg-gray-200' : ''
              }`}
              style={s <= step ? { 
                background: `linear-gradient(to right, ${buttonColor}, ${buttonColor}dd)` 
              } : undefined}
            />
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <form onSubmit={handleNext} className="space-y-4">
        {/* Renderizado dinámico de campos */}
        {currentStepFields.map((field) => (
          <div key={field.id} className="relative group">
            {/* Icono de eliminar - Solo en modo edición */}
            {editMode && (
              <button
                type="button"
                onClick={() => handleRemoveField(field.id)}
                className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded z-10"
                title="Eliminar campo"
              >
                <Trash2 size={16} className="text-red-600" />
              </button>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <EditableText 
                  id={`${FORM_PREFIX}-label-${field.id}`} 
                  defaultContent={field.label} 
                  tag="span"
                />
              </label>
              
              {field.type === 'select' ? (
                <EditableSelect
                  id={`${FORM_PREFIX}-select-${field.id}`}
                  defaultOptions={field.options || []}
                  value={formData[field.name] || ''}
                  onChange={(value) => handleChange(field.name, value)}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              ) : field.type === 'textarea' ? (
                <textarea
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                  placeholder={field.placeholder}
                />
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                  maxLength={field.name === 'ruc' ? 13 : undefined}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder={field.placeholder}
                />
              )}
              
              {/* Hint especial para RUC y WhatsApp */}
              {field.name === 'ruc' && formData[field.name] && (
                <p className="text-xs text-gray-500 mt-1">{formData[field.name].length} / 13</p>
              )}
              {field.name === 'whatsapp' && (
                <EditableElementWrapper elementId="ce-form-whatsapp-hint-wrapper" elementType="text">
                  <EditableText id="ce-form-whatsapp-hint" defaultContent="Ejemplo: 0999999999" tag="p" className="text-xs text-gray-500 mt-1" />
                </EditableElementWrapper>
              )}
            </div>
          </div>
        ))}

        {/* Selector de tipo de campo - Solo en modo edición */}
        {editMode && (
          <div className="space-y-2">
            {showFieldTypeSelector !== step ? (
              <button
                type="button"
                onClick={() => setShowFieldTypeSelector(step)}
                className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-all flex items-center justify-center gap-2 text-gray-600 hover:text-pink-600"
              >
                <Plus size={18} />
                <span>Agregar Campo</span>
              </button>
            ) : (
              <div className="space-y-2">
                <div className="text-sm text-gray-700 font-medium px-2">Selecciona el tipo de campo:</div>
                <div className="grid grid-cols-6 gap-2">
                  {FIELD_TYPES.map((fieldType) => {
                    const Icon = fieldType.icon;
                    return (
                      <button
                        key={fieldType.type}
                        type="button"
                        onClick={() => handleAddFieldOfType(fieldType)}
                        className="flex flex-col items-center gap-2 p-3 border-2 border-gray-300 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-all text-gray-700 hover:text-pink-600"
                        title={`Agregar campo de ${fieldType.label}`}
                      >
                        <Icon size={24} />
                        <span className="text-xs">{fieldType.label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setShowFieldTypeSelector(null)}
                  className="w-full py-2 text-sm text-gray-500 hover:text-gray-700"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        )}

        {/* Submit Button */}
        <EditableElementWrapper elementId="ce-form-button-wrapper" elementType="button" disableAddMenu={true}>
          <div className="relative group/button">
            <EditableButton
              id="ce-form-submit-button"
              defaultColor="#ec4899"
              defaultBorderRadius="8px"
              className="w-full py-3 text-white font-semibold transition-all shadow-md hover:shadow-lg"
              onClick={handleNextStep}
            >
              {step < 4 ? (
                <EditableText id="ce-form-button-next" defaultContent="Siguiente" tag="span" />
              ) : (
                <EditableText id="ce-form-button-submit" defaultContent="Enviar" tag="span" />
              )}
            </EditableButton>
            
            {/* 💡 Tooltip informativo - Solo en modo edición */}
            {editMode && step < 4 && (
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover/button:opacity-100 transition-opacity pointer-events-none z-20">
                <div className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded shadow-lg whitespace-nowrap">
                  💡 Haz clic en el botón (no en el texto) para ver el siguiente paso
                </div>
              </div>
            )}
          </div>
        </EditableElementWrapper>
        <WidgetRenderer afterElementId="ce-form-button-wrapper" />
      </form>
    </div>
  );
}