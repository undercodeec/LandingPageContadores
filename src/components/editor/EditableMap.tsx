import { useState } from 'react';
import { MapPin, X, Check, AlertCircle } from 'lucide-react';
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
  const [error, setError] = useState('');
  
  // Obtener la URL guardada o usar la por defecto
  const currentUrl = getTextContent(id, defaultUrl);

  /**
   * Convierte URLs de Google Maps a formato embed
   * Acepta múltiples formatos:
   * 1. URL normal: https://www.google.com/maps/place/...
   * 2. URL corta: https://goo.gl/maps/...
   * 3. URL de compartir: https://maps.app.goo.gl/...
   * 4. Código iframe completo
   * 5. URL embed directa
   */
  const convertToEmbedUrl = (input: string): string | null => {
    try {
      setError('');
      const trimmedInput = input.trim();

      // Si ya es una URL embed válida, devolverla
      if (trimmedInput.includes('google.com/maps/embed')) {
        console.log('✅ URL embed detectada directamente');
        return trimmedInput;
      }

      // Si pegaron un iframe completo, extraer el src
      if (trimmedInput.includes('<iframe')) {
        const srcMatch = trimmedInput.match(/src=["']([^"']+)["']/);
        if (srcMatch && srcMatch[1]) {
          console.log('✅ URL extraída de iframe:', srcMatch[1]);
          return srcMatch[1];
        }
      }

      // Convertir URLs normales de Google Maps a embed
      let url: URL;
      
      try {
        url = new URL(trimmedInput);
      } catch {
        // Si no es una URL válida, intentar agregarle https://
        url = new URL('https://' + trimmedInput);
      }

      // Caso 1: URL de lugar específico (google.com/maps/place/...)
      if (url.pathname.includes('/place/')) {
        const placeMatch = url.pathname.match(/\/place\/([^/]+)/);
        if (placeMatch) {
          const placeName = placeMatch[1];
          const embedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(placeName)}`;
          console.log('✅ Convertida URL de lugar a embed:', embedUrl);
          return embedUrl;
        }
      }

      // Caso 2: URL con coordenadas (@lat,lng)
      if (url.pathname.includes('/@')) {
        const coordMatch = url.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        if (coordMatch) {
          const lat = coordMatch[1];
          const lng = coordMatch[2];
          const embedUrl = `https://www.google.com/maps/embed/v1/view?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&center=${lat},${lng}&zoom=15`;
          console.log('✅ Convertida URL con coordenadas a embed:', embedUrl);
          return embedUrl;
        }
      }

      // Caso 3: URL corta o de compartir (goo.gl o maps.app.goo.gl)
      if (url.hostname.includes('goo.gl') || url.hostname.includes('maps.app.goo.gl')) {
        // Para URLs cortas, usamos un fallback genérico
        // En producción, el backend podría expandir estas URLs
        console.log('⚠️ URL corta detectada, se necesita expandir en el backend');
        setError('Por favor, usa la URL completa de Google Maps en lugar de la versión corta.');
        return null;
      }

      // Caso 4: URL de búsqueda (google.com/maps/search/...)
      if (url.pathname.includes('/search/')) {
        const searchMatch = url.pathname.match(/\/search\/([^/]+)/);
        if (searchMatch) {
          const searchQuery = decodeURIComponent(searchMatch[1]);
          const embedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(searchQuery)}`;
          console.log('✅ Convertida URL de búsqueda a embed:', embedUrl);
          return embedUrl;
        }
      }

      // Si no pudimos convertir, mostrar error
      setError('No se pudo procesar esta URL. Por favor, usa el botón "Compartir → Insertar mapa" en Google Maps.');
      return null;

    } catch (error) {
      console.error('❌ Error al procesar URL:', error);
      setError('URL inválida. Por favor, verifica que sea una URL de Google Maps.');
      return null;
    }
  };

  const handleEdit = () => {
    setTempUrl(currentUrl);
    setError('');
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!tempUrl.trim()) {
      setError('Por favor, ingresa una URL de Google Maps.');
      return;
    }

    const embedUrl = convertToEmbedUrl(tempUrl);
    
    if (embedUrl) {
      updateText(id, embedUrl);
      
      // Log detallado del cambio
      console.log('%c🗺️ CAMBIO DETECTADO: Mapa Actualizado', 'color: #8b5cf6; font-weight: bold; font-size: 14px;');
      console.log('  📍 ID:', id);
      console.log('  🔗 URL Original:', tempUrl);
      console.log('  🌐 URL Embed:', embedUrl);
      console.log('  💾 Guardado en contexto');
      
      setIsEditing(false);
      setTempUrl('');
      setError('');
    }
  };

  const handleCancel = () => {
    setTempUrl('');
    setError('');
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
                  URL de Google Maps
                </label>
                <textarea
                  value={tempUrl}
                  onChange={(e) => {
                    setTempUrl(e.target.value);
                    setError(''); // Limpiar error al escribir
                  }}
                  placeholder="Ejemplo: https://www.google.com/maps/place/..."
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                    error ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  rows={4}
                />
                {error && (
                  <div className="mt-2 flex items-start gap-2 text-red-600 text-sm">
                    <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-900 mb-3 font-semibold flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  ¿Cómo obtener la URL de Google Maps?
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-gray-700 mb-1">📌 Método Recomendado (URL Embed):</p>
                    <ol className="text-xs text-gray-600 space-y-1 ml-4 list-decimal">
                      <li>Ve a <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-700">Google Maps</a></li>
                      <li>Busca tu dirección o lugar</li>
                      <li>Haz clic en el botón <strong>"Compartir"</strong></li>
                      <li>Selecciona la pestaña <strong>"Insertar un mapa"</strong></li>
                      <li>Copia el código HTML completo (incluye &lt;iframe&gt;)</li>
                      <li>Pégalo aquí y se extraerá automáticamente la URL</li>
                    </ol>
                  </div>
                  
                  <div className="border-t border-blue-200 pt-2">
                    <p className="text-xs font-medium text-gray-700 mb-1">🔗 Método Alternativo (URL Normal):</p>
                    <ol className="text-xs text-gray-600 space-y-1 ml-4 list-decimal">
                      <li>Busca tu ubicación en Google Maps</li>
                      <li>Copia la URL completa desde la barra de direcciones</li>
                      <li>Pégala aquí (se convertirá automáticamente a formato embed)</li>
                    </ol>
                    <p className="text-xs text-amber-600 mt-2 italic">⚠️ Nota: Algunas URLs cortas pueden no funcionar correctamente.</p>
                  </div>
                </div>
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
