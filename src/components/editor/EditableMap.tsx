import { useState } from 'react';
import { MapPin, X, Check } from 'lucide-react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

interface EditableMapProps {
  id: string;
  defaultUrl: string;
  className?: string;
  title?: string;
}

export function EditableMap({ 
  id, 
  defaultUrl, 
  className = '',
  title = 'Mapa de ubicación'
}: EditableMapProps) {
  const { editMode, updateText, getTextContent } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [tempUrl, setTempUrl] = useState('');
  
  // Obtener la URL guardada o usar la por defecto
  const currentUrl = getTextContent(id, defaultUrl);

  const handleEdit = () => {
    setTempUrl(currentUrl);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (tempUrl.trim()) {
      // Validar que sea una URL de Google Maps embed
      if (tempUrl.includes('google.com/maps/embed') || tempUrl.includes('iframe')) {
        // Extraer solo la URL si pegaron el iframe completo
        const urlMatch = tempUrl.match(/src="([^"]+)"/);
        const finalUrl = urlMatch ? urlMatch[1] : tempUrl;
        updateText(id, finalUrl);
      } else {
        updateText(id, tempUrl);
      }
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempUrl('');
    setIsEditing(false);
  };

  return (
    <div className="relative group w-full h-full">
      {/* Mapa */}
      <iframe
        src={currentUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
        className={className}
      />

      {/* Overlay de edición */}
      {editMode && !isEditing && (
        <div 
          className="absolute inset-0 bg-blue-500/0 hover:bg-blue-500/10 transition-all cursor-pointer flex items-center justify-center group-hover:border-2 group-hover:border-blue-500"
          onClick={handleEdit}
        >
          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
            <MapPin size={18} />
            <span className="text-sm font-medium">Editar Mapa</span>
          </div>
        </div>
      )}

      {/* Panel de edición */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="text-blue-600" size={20} />
                Editar Ubicación del Mapa
              </h3>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL de Google Maps Embed
                </label>
                <textarea
                  value={tempUrl}
                  onChange={(e) => setTempUrl(e.target.value)}
                  placeholder="Pega aquí la URL de Google Maps o el código iframe completo"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-2 font-medium">📍 ¿Cómo obtener la URL de Google Maps?</p>
                <ol className="text-xs text-gray-600 space-y-1 ml-4 list-decimal">
                  <li>Ve a <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google Maps</a></li>
                  <li>Busca tu dirección</li>
                  <li>Haz clic en el botón "Compartir"</li>
                  <li>Selecciona la pestaña "Insertar un mapa"</li>
                  <li>Copia el código HTML completo o solo la URL del src</li>
                  <li>Pégalo aquí arriba</li>
                </ol>
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium flex items-center gap-2"
                >
                  <Check size={18} />
                  Guardar Ubicación
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}