import { useState } from 'react';
import { X, Phone, Mail, MapPin, Building, Globe, Clock, Printer } from 'lucide-react';

export interface CustomContactInfo {
  id: string;
  type: 'phone' | 'email' | 'address' | 'website' | 'hours' | 'fax';
  icon: string;
  title: string;
  lines: string[];
}

interface AddContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contact: Omit<CustomContactInfo, 'id'>) => void;
  prefix?: string; // Para prefijo de independencia (mm-, ce-, etc.)
}

const contactTypes = [
  { value: 'phone', label: 'Teléfono', icon: Phone, defaultTitle: 'Teléfono', defaultIcon: 'Phone' },
  { value: 'email', label: 'Email', icon: Mail, defaultTitle: 'Email', defaultIcon: 'Mail' },
  { value: 'address', label: 'Dirección', icon: MapPin, defaultTitle: 'Dirección', defaultIcon: 'MapPin' },
  { value: 'website', label: 'Sitio Web', icon: Globe, defaultTitle: 'Sitio Web', defaultIcon: 'Globe' },
  { value: 'hours', label: 'Horario', icon: Clock, defaultTitle: 'Horario de Atención', defaultIcon: 'Clock' },
  { value: 'fax', label: 'Fax', icon: Printer, defaultTitle: 'Fax', defaultIcon: 'Printer' },
] as const;

export function AddContactModal({ isOpen, onClose, onSave, prefix = '' }: AddContactModalProps) {
  const [type, setType] = useState<'phone' | 'email' | 'address' | 'website' | 'hours' | 'fax'>('phone');
  const [title, setTitle] = useState('Teléfono');
  const [lines, setLines] = useState<string[]>(['']);

  const handleTypeChange = (newType: typeof type) => {
    setType(newType);
    const typeInfo = contactTypes.find(t => t.value === newType);
    if (typeInfo) {
      setTitle(typeInfo.defaultTitle);
    }
  };

  const handleAddLine = () => {
    setLines([...lines, '']);
  };

  const handleRemoveLine = (index: number) => {
    if (lines.length > 1) {
      setLines(lines.filter((_, i) => i !== index));
    }
  };

  const handleLineChange = (index: number, value: string) => {
    const newLines = [...lines];
    newLines[index] = value;
    setLines(newLines);
  };

  const handleSave = () => {
    // Validar que al menos tenga una línea con contenido
    const filteredLines = lines.filter(line => line.trim() !== '');
    if (filteredLines.length === 0) {
      alert('Por favor ingresa al menos una línea de información');
      return;
    }

    const typeInfo = contactTypes.find(t => t.value === type);
    
    onSave({
      type,
      icon: typeInfo?.defaultIcon || 'Phone',
      title: title.trim() || typeInfo?.defaultTitle || 'Información',
      lines: filteredLines
    });

    // Resetear el formulario
    setType('phone');
    setTitle('Teléfono');
    setLines(['']);
    onClose();
  };

  const handleCancel = () => {
    // Resetear el formulario
    setType('phone');
    setTitle('Teléfono');
    setLines(['']);
    onClose();
  };

  if (!isOpen) return null;

  const selectedTypeInfo = contactTypes.find(t => t.value === type);
  const IconComponent = selectedTypeInfo?.icon || Phone;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#218089] to-[#134252] text-white p-6 rounded-t-2xl flex items-center justify-between">
          <h2 className="text-2xl font-bold">Agregar Información de Contacto</h2>
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Tipo de Contacto */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Tipo de Información *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {contactTypes.map((contactType) => {
                const TypeIcon = contactType.icon;
                return (
                  <button
                    key={contactType.value}
                    onClick={() => handleTypeChange(contactType.value)}
                    className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
                      type === contactType.value
                        ? 'border-[#218089] bg-[#218089]/10 text-[#218089]'
                        : 'border-gray-300 hover:border-[#218089]/50 text-gray-600'
                    }`}
                  >
                    <TypeIcon size={24} />
                    <span className="text-sm font-semibold">{contactType.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Título */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Título de la Sección *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Teléfono Principal"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#218089] focus:ring-2 focus:ring-[#218089]/20 outline-none transition-all"
            />
          </div>

          {/* Líneas de Información */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Información {type === 'phone' && '(números)'}
              {type === 'email' && '(correos)'}
              {type === 'address' && '(dirección)'}
              {type === 'website' && '(URL)'}
              {type === 'hours' && '(horarios)'}
              {type === 'fax' && '(números)'}
            </label>
            <div className="space-y-2">
              {lines.map((line, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type={type === 'email' ? 'email' : type === 'website' ? 'url' : 'text'}
                    value={line}
                    onChange={(e) => handleLineChange(index, e.target.value)}
                    placeholder={
                      type === 'phone' ? '+593 99 999 9999' :
                      type === 'email' ? 'correo@ejemplo.com' :
                      type === 'address' ? index === 0 ? 'Calle principal' : index === 1 ? 'Edificio, piso' : 'Ciudad, país' :
                      type === 'website' ? 'https://ejemplo.com' :
                      type === 'hours' ? 'Lunes - Viernes: 8:00 AM - 6:00 PM' :
                      'Número de fax'
                    }
                    className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#218089] focus:ring-2 focus:ring-[#218089]/20 outline-none transition-all"
                  />
                  {lines.length > 1 && (
                    <button
                      onClick={() => handleRemoveLine(index)}
                      className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Eliminar línea"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={handleAddLine}
              className="mt-3 px-4 py-2 text-[#218089] hover:bg-[#218089]/10 rounded-lg transition-colors text-sm font-semibold"
            >
              + Agregar otra línea
            </button>
          </div>

          {/* Vista Previa */}
          <div className="border-t-2 border-gray-200 pt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Vista Previa
            </label>
            <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#218089] rounded-lg flex items-center justify-center">
                  <IconComponent className="size-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg mb-1 text-[#134252] font-semibold">
                    {title || 'Título'}
                  </h4>
                  {lines.filter(line => line.trim()).map((line, index) => (
                    <p key={index} className="text-gray-600">
                      {line || `Línea ${index + 1}`}
                    </p>
                  ))}
                  {lines.filter(line => line.trim()).length === 0 && (
                    <p className="text-gray-400 italic">Sin información</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 p-6 rounded-b-2xl flex gap-3 justify-end border-t border-gray-200">
          <button
            onClick={handleCancel}
            className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-gradient-to-r from-[#218089] to-[#134252] text-white rounded-lg hover:shadow-lg transition-all font-semibold"
          >
            Agregar Información
          </button>
        </div>
      </div>
    </div>
  );
}