import { useState, useMemo } from 'react';
import { Send, Trash2, Plus, Type, Mail, Phone, Hash, MessageSquare } from 'lucide-react';
import { EditableText } from '../editor/EditableText';
import { EditableButton } from '../editor/EditableButton';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import type { FormField } from '../../contexts/TemplateEditorContext';

interface GenericContactFormProps {
  formId: string;
}

// Campos por defecto
const DEFAULT_FIELDS: FormField[] = [
  {
    id: 'field-nombre',
    type: 'text',
    label: 'Nombre completo *',
    placeholder: 'Ej: Juan Pérez',
    required: true,
    name: 'nombre'
  },
  {
    id: 'field-email',
    type: 'email',
    label: 'Email *',
    placeholder: 'Ej: juan@ejemplo.com',
    required: true,
    name: 'email'
  },
  {
    id: 'field-telefono',
    type: 'tel',
    label: 'Teléfono *',
    placeholder: 'Ej: +593 99 999 9999',
    required: true,
    name: 'telefono'
  },
  {
    id: 'field-direccion',
    type: 'text',
    label: 'Dirección',
    placeholder: 'Ej: Av. 12 de Octubre, Quito',
    required: false,
    name: 'direccion'
  },
  {
    id: 'field-mensaje',
    type: 'textarea',
    label: 'Mensaje *',
    placeholder: 'Escribe tu mensaje aquí...',
    required: true,
    name: 'mensaje'
  }
];

// Tipos de campos disponibles
const FIELD_TYPES = [
  { type: 'text' as const, icon: Type, label: 'Texto', placeholder: 'Ingresa texto...' },
  { type: 'email' as const, icon: Mail, label: 'Email', placeholder: 'email@ejemplo.com' },
  { type: 'tel' as const, icon: Phone, label: 'Teléfono', placeholder: '+593 99 999 9999' },
  { type: 'number' as const, icon: Hash, label: 'Número', placeholder: '123' },
  { type: 'textarea' as const, icon: MessageSquare, label: 'Mensaje', placeholder: 'Escribe aquí...' }
];

export function GenericContactForm({ formId }: GenericContactFormProps) {
  const { editMode, getFormFields, addFormField, removeFormField } = useTemplateEditor();
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [fieldsInitialized, setFieldsInitialized] = useState(false);
  const [showFieldTypeSelector, setShowFieldTypeSelector] = useState(false);

  // Obtener campos del contexto
  const contextFields = getFormFields(formId);
  
  // Inicializar campos en el contexto si está vacío (solo una vez)
  const fields = useMemo(() => {
    if (contextFields.length === 0 && !fieldsInitialized) {
      // Inicializar campos por defecto en el contexto
      DEFAULT_FIELDS.forEach(field => {
        addFormField(formId, {
          type: field.type,
          label: field.label,
          placeholder: field.placeholder,
          required: field.required,
          name: field.name
        });
      });
      setFieldsInitialized(true);
      return DEFAULT_FIELDS;
    }
    return contextFields.length > 0 ? contextFields : DEFAULT_FIELDS;
  }, [contextFields, fieldsInitialized, formId, addFormField]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📧 Formulario enviado:', formData);
    alert('¡Formulario enviado con éxito!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRemoveField = (fieldId: string) => {
    console.log('🗑️ Eliminando campo:', fieldId);
    // Asegurarse de que hay campos en el contexto antes de eliminar
    if (contextFields.length === 0) {
      console.warn('⚠️ No hay campos en el contexto. Inicializando primero...');
      DEFAULT_FIELDS.forEach(field => {
        addFormField(formId, {
          type: field.type,
          label: field.label,
          placeholder: field.placeholder,
          required: field.required,
          name: field.name
        });
      });
      // Esperar un tick para que se actualice el contexto
      setTimeout(() => {
        removeFormField(formId, fieldId);
      }, 0);
    } else {
      removeFormField(formId, fieldId);
    }
  };

  const handleAddFieldOfType = (fieldType: typeof FIELD_TYPES[number]) => {
    console.log('➕ Agregando campo de tipo:', fieldType.type);
    addFormField(formId, {
      type: fieldType.type,
      label: `${fieldType.label} Nuevo`,
      placeholder: fieldType.placeholder,
      required: false,
      name: `campo_${fieldType.type}_${Date.now()}`
    });
    setShowFieldTypeSelector(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Título del formulario */}
      <div className="mb-6">
        <h3 className="text-2xl text-gray-900 mb-2">
          <EditableText 
            id={`${formId}-title`} 
            defaultContent="Contáctanos" 
          />
        </h3>
        <p className="text-gray-600">
          <EditableText 
            id={`${formId}-subtitle`} 
            defaultContent="Completa el formulario y nos pondremos en contacto contigo" 
            tag="span"
          />
        </p>
      </div>

      {/* Campos dinámicos */}
      {fields.map((field) => (
        <div key={field.id} className="relative group">
          {/* Icono de eliminar - Solo en modo edición */}
          {editMode && (
            <button
              type="button"
              onClick={() => handleRemoveField(field.id)}
              className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded"
              title="Eliminar campo"
            >
              <Trash2 size={16} className="text-red-600" />
            </button>
          )}

          <div>
            <label htmlFor={`${formId}-${field.name}`} className="block text-sm text-gray-700 mb-2">
              <EditableText 
                id={`${formId}-label-${field.id}`} 
                defaultContent={field.label} 
                tag="span"
              />
            </label>
            
            {field.type === 'textarea' ? (
              <textarea
                id={`${formId}-${field.name}`}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required={field.required}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder={field.placeholder}
              />
            ) : (
              <input
                type={field.type}
                id={`${formId}-${field.name}`}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required={field.required}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                placeholder={field.placeholder}
              />
            )}
          </div>
        </div>
      ))}

      {/* Selector de tipo de campo - Solo en modo edición */}
      {editMode && (
        <div className="space-y-2">
          {!showFieldTypeSelector ? (
            <button
              type="button"
              onClick={() => setShowFieldTypeSelector(true)}
              className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-all flex items-center justify-center gap-2 text-gray-600 hover:text-pink-600"
            >
              <Plus size={18} />
              <span>Agregar Campo</span>
            </button>
          ) : (
            <div className="space-y-2">
              <div className="text-sm text-gray-700 font-medium px-2">Selecciona el tipo de campo:</div>
              <div className="grid grid-cols-5 gap-2">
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
                onClick={() => setShowFieldTypeSelector(false)}
                className="w-full py-2 text-sm text-gray-500 hover:text-gray-700"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      )}

      {/* Botón de envío */}
      <EditableButton
        id={`${formId}-submit-button`}
        defaultColor="#ec4899"
        defaultBorderRadius="8px"
        className="w-full text-white py-3 px-6 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <EditableText 
          id={`${formId}-button-text`} 
          defaultContent="Enviar Mensaje" 
          tag="span"
        />
        <Send size={18} />
      </EditableButton>
    </form>
  );
}