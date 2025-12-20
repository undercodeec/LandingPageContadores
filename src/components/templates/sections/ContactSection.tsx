import { MapPin, Phone, Mail, Plus, X, Building, Globe, Clock, Printer } from 'lucide-react';
import { EditableText } from '../../editor/EditableText';
import { EditableMap } from '../../editor/EditableMap';
import { EditableColor } from '../../editor/EditableColor';
import { DeletableSection } from '../../editor/DeletableSection';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';
import { useState } from 'react';

// Tipos de información de contacto disponibles
const contactTypes = [
  { value: 'address', label: 'Dirección', icon: MapPin, color: '#3b82f6' }, // blue-500
  { value: 'phone', label: 'Teléfono', icon: Phone, color: '#2563eb' }, // blue-600
  { value: 'email', label: 'Email', icon: Mail, color: '#3b82f6' }, // blue-500
  { value: 'fax', label: 'Fax', icon: Printer, color: '#60a5fa' }, // blue-400
  { value: 'office', label: 'Oficina', icon: Building, color: '#a855f7' }, // purple-500
  { value: 'website', label: 'Sitio Web', icon: Globe, color: '#22c55e' }, // green-500
  { value: 'hours', label: 'Horario', icon: Clock, color: '#f97316' }, // orange-500
];

interface ContactInfo {
  id: string;
  type: string;
  label: string;
  content: string;
  color?: string; // Color personalizable para el círculo
}

export function ContactSection() {
  const { editMode } = useTemplateEditor();
  
  // Estado inicial con los 3 campos por defecto
  const [contactInfoList, setContactInfoList] = useState<ContactInfo[]>([
    {
      id: 'contact-1',
      type: 'address',
      label: 'Dirección',
      content: 'Av. Principal 123, Edificio Corporativo, Piso 5, Oficina 501, Quito, Ecuador'
    },
    {
      id: 'contact-2',
      type: 'phone',
      label: 'Teléfono',
      content: '+593 99 999 9999'
    },
    {
      id: 'contact-3',
      type: 'email',
      label: 'Email',
      content: 'info@goldlinecpa.com'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newContactType, setNewContactType] = useState('phone');
  const [newContactLabel, setNewContactLabel] = useState('');
  const [newContactContent, setNewContactContent] = useState('');
  const [newContactColor, setNewContactColor] = useState('');

  // Función para agregar nuevo campo
  const handleAddContact = () => {
    const selectedType = contactTypes.find(t => t.value === newContactType);
    if (!newContactLabel || !newContactContent) return;

    const newContact: ContactInfo = {
      id: `contact-${Date.now()}`,
      type: newContactType,
      label: newContactLabel,
      content: newContactContent,
      color: newContactColor || selectedType?.color
    };

    setContactInfoList([...contactInfoList, newContact]);
    setShowAddModal(false);
    setNewContactLabel('');
    setNewContactContent('');
    setNewContactColor('');
  };

  // Función para eliminar campo
  const handleDeleteContact = (id: string) => {
    if (contactInfoList.length <= 1) {
      alert('Debe mantener al menos un campo de contacto');
      return;
    }
    setContactInfoList(contactInfoList.filter(c => c.id !== id));
  };

  // Función para actualizar contenido
  const handleUpdateContent = (id: string, newContent: string) => {
    setContactInfoList(contactInfoList.map(c => 
      c.id === id ? { ...c, content: newContent } : c
    ));
  };

  return (
    <DeletableSection sectionId="contact-section" sectionName="Contacto">
      <section id="contacto" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <EditableText
              id="contact-title"
              defaultContent="Contáctanos"
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              tag="h2"
            />
            <EditableText
              id="contact-subtitle"
              defaultContent="Estamos aquí para ayudarle con todas sus necesidades contables y tributarias. No dude en ponerse en contacto con nosotros."
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              tag="p"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="flex items-center justify-between mb-6">
                  <EditableText
                    id="contact-info-title"
                    defaultContent="Información de Contacto"
                    tag="h3"
                    className="text-gray-900"
                  />
                  
                  {/* Botón para agregar más campos - solo visible en modo edición */}
                  {editMode && (
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-semibold"
                      title="Agregar información de contacto"
                    >
                      <Plus size={16} />
                      <span>Agregar</span>
                    </button>
                  )}
                </div>
                
                {/* Campos de contacto dinámicos */}
                <div className="space-y-6">
                  {contactInfoList.map((contactInfo, index) => {
                    const typeConfig = contactTypes.find(t => t.value === contactInfo.type) || contactTypes[0];
                    const IconComponent = typeConfig.icon;
                    const defaultColor = contactInfo.color || typeConfig.color;
                    
                    return (
                      <div key={contactInfo.id} className={`flex items-start gap-4 ${index !== contactInfoList.length - 1 ? 'mb-6' : ''} relative group`}>
                        <EditableColor
                          id={`${contactInfo.id}-circle-color`}
                          defaultColor={defaultColor}
                          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </EditableColor>
                        <div className="flex-1">
                          <EditableText
                            id={`${contactInfo.id}-label`}
                            defaultContent={contactInfo.label}
                            tag="h4"
                            className="text-gray-900 mb-1"
                          />
                          <EditableText
                            id={`${contactInfo.id}-content`}
                            defaultContent={contactInfo.content}
                            className="text-gray-600 whitespace-pre-line"
                            tag="p"
                          />
                        </div>
                        
                        {/* Botón eliminar - solo visible en modo edición y al hacer hover */}
                        {editMode && (
                          <button
                            onClick={() => handleDeleteContact(contactInfo.id)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Eliminar este campo"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-[600px]">
              <EditableMap
                id="contact-map"
                defaultUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
                className="w-full h-full"
                title="Ubicación de Goldline & Company"
              />
            </div>
          </div>
        </div>

        {/* Modal para agregar nueva información de contacto */}
        {showAddModal && editMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4" onClick={() => setShowAddModal(false)}>
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Agregar Información de Contacto</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                {/* Selector de tipo */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de Información
                  </label>
                  <select
                    value={newContactType}
                    onChange={(e) => {
                      setNewContactType(e.target.value);
                      const selected = contactTypes.find(t => t.value === e.target.value);
                      setNewContactLabel(selected?.label || '');
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    {contactTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Etiqueta personalizada */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Etiqueta
                  </label>
                  <input
                    type="text"
                    value={newContactLabel}
                    onChange={(e) => setNewContactLabel(e.target.value)}
                    placeholder="Ej: Teléfono Principal"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>

                {/* Contenido */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Información
                  </label>
                  <textarea
                    value={newContactContent}
                    onChange={(e) => setNewContactContent(e.target.value)}
                    placeholder="Ingrese la información de contacto..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  />
                </div>

                {/* Color personalizado */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Color del Círculo (opcional)
                  </label>
                  <input
                    type="color"
                    value={newContactColor || '#3b82f6'}
                    onChange={(e) => setNewContactColor(e.target.value)}
                    className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Si no selecciona un color, se usará el color predeterminado del tipo.
                  </p>
                </div>

                {/* Vista previa */}
                {newContactLabel && newContactContent && (
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-600 mb-2">VISTA PREVIA:</p>
                    <div className="flex items-start gap-3">
                      {(() => {
                        const typeConfig = contactTypes.find(t => t.value === newContactType);
                        const IconComponent = typeConfig?.icon || Phone;
                        const previewColor = newContactColor || typeConfig?.color || '#3b82f6';
                        return (
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: previewColor }}
                          >
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                        );
                      })()}
                      <div>
                        <h4 className="font-semibold text-gray-900">{newContactLabel}</h4>
                        <p className="text-sm text-gray-600 whitespace-pre-line">{newContactContent}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Botones */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAddContact}
                    disabled={!newContactLabel || !newContactContent}
                    className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </DeletableSection>
  );
}