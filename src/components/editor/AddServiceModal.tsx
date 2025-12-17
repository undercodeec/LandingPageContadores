import { useState } from 'react';
import { X, Plus, Trash2, Upload } from 'lucide-react';
import { CustomService } from '../../contexts/TemplateEditorContext';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (service: Omit<CustomService, 'id'>) => void;
}

export function AddServiceModal({ isOpen, onClose, onSave }: AddServiceModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [items, setItems] = useState<string[]>(['']);

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar que sea una imagen
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona un archivo de imagen válido');
        return;
      }

      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen es muy grande. Por favor selecciona una imagen menor a 5MB');
        return;
      }

      setImageFile(file);
      
      // Crear preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      // Limpiar URL si había una
      setImageUrl('');
    }
  };

  const handleImageUrlChange = (value: string) => {
    setImageUrl(value);
    setImagePreview(value);
    // Limpiar archivo si había uno
    setImageFile(null);
  };

  const handleRemoveImage = () => {
    setImageUrl('');
    setImageFile(null);
    setImagePreview('');
  };

  const handleAddItem = () => {
    setItems([...items, '']);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const handleSave = () => {
    // Validar que al menos tenga nombre
    if (!name.trim()) {
      alert('Por favor ingresa un nombre para el servicio');
      return;
    }

    // Filtrar items vacíos
    const filteredItems = items.filter(item => item.trim() !== '');

    // Usar imagePreview (base64 si es archivo, URL si es URL)
    const finalImageUrl = imagePreview || undefined;

    onSave({
      name: name.trim(),
      description: description.trim(),
      imageUrl: finalImageUrl,
      items: filteredItems
    });

    // Resetear el formulario
    setName('');
    setDescription('');
    setImageUrl('');
    setImageFile(null);
    setImagePreview('');
    setItems(['']);
    onClose();
  };

  const handleCancel = () => {
    // Resetear el formulario
    setName('');
    setDescription('');
    setImageUrl('');
    setImageFile(null);
    setImagePreview('');
    setItems(['']);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#218089] to-[#134252] text-white p-6 rounded-t-2xl flex items-center justify-between">
          <h2 className="text-2xl font-bold">Agregar Nuevo Servicio</h2>
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Nombre del Servicio */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nombre del Servicio *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Asesoría Tributaria"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#218089] focus:ring-2 focus:ring-[#218089]/20 outline-none transition-all"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe brevemente este servicio..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#218089] focus:ring-2 focus:ring-[#218089]/20 outline-none transition-all resize-none"
            />
          </div>

          {/* Imagen - URL o Archivo Local */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Imagen del Servicio (opcional)
            </label>
            
            {/* Opción 1: URL de Imagen */}
            <div className="mb-3">
              <label className="block text-xs text-gray-600 mb-1">
                Opción 1: Ingresa URL de imagen
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => handleImageUrlChange(e.target.value)}
                placeholder="https://ejemplo.com/imagen.png"
                disabled={!!imageFile}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#218089] focus:ring-2 focus:ring-[#218089]/20 outline-none transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            {/* Separador */}
            <div className="flex items-center gap-3 my-3">
              <div className="flex-1 h-px bg-gray-300"></div>
              <span className="text-xs text-gray-500 font-semibold">O</span>
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>

            {/* Opción 2: Subir Archivo Local */}
            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Opción 2: Sube una imagen desde tu dispositivo
              </label>
              <div className="flex gap-2">
                <label 
                  className={`flex-1 px-4 py-3 border-2 border-dashed rounded-lg transition-all cursor-pointer ${
                    imageFile 
                      ? 'border-green-500 bg-green-50' 
                      : imageUrl 
                      ? 'border-gray-300 bg-gray-100 cursor-not-allowed' 
                      : 'border-[#218089] bg-[#218089]/5 hover:bg-[#218089]/10'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    disabled={!!imageUrl}
                    className="hidden"
                  />
                  <div className="flex items-center justify-center gap-2">
                    <Upload size={20} className={imageFile ? 'text-green-600' : 'text-[#218089]'} />
                    <span className={`text-sm font-semibold ${imageFile ? 'text-green-700' : 'text-gray-700'}`}>
                      {imageFile ? `✓ ${imageFile.name}` : 'Seleccionar imagen'}
                    </span>
                  </div>
                </label>
                
                {/* Botón para limpiar imagen */}
                {(imageFile || imageUrl) && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    title="Quitar imagen"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Formatos: JPG, PNG, GIF, SVG • Máximo 5MB
              </p>
            </div>

            {/* Vista previa de imagen */}
            {imagePreview && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg border-2 border-gray-200">
                <p className="text-xs text-gray-600 font-semibold mb-2">Vista previa:</p>
                <div className="flex items-center gap-3">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-20 h-20 object-contain rounded border border-gray-300"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200';
                    }}
                  />
                  <div className="flex-1">
                    {imageFile && (
                      <div className="text-xs space-y-1">
                        <p className="text-gray-700"><span className="font-semibold">Nombre:</span> {imageFile.name}</p>
                        <p className="text-gray-700"><span className="font-semibold">Tamaño:</span> {(imageFile.size / 1024).toFixed(2)} KB</p>
                        <p className="text-gray-700"><span className="font-semibold">Tipo:</span> {imageFile.type}</p>
                      </div>
                    )}
                    {imageUrl && !imageFile && (
                      <p className="text-xs text-gray-700"><span className="font-semibold">URL:</span> {imageUrl}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Lista de Items */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Características del Servicio
            </label>
            <div className="space-y-2">
              {items.map((item, index) => (
                <div key={index} className="flex gap-2">
                  <div className="flex items-center text-[#218089] font-bold">•</div>
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleItemChange(index, e.target.value)}
                    placeholder={`Característica ${index + 1}`}
                    className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#218089] focus:ring-2 focus:ring-[#218089]/20 outline-none transition-all"
                  />
                  {items.length > 1 && (
                    <button
                      onClick={() => handleRemoveItem(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={handleAddItem}
              className="mt-3 px-4 py-2 text-[#218089] hover:bg-[#218089]/10 rounded-lg transition-colors flex items-center gap-2 text-sm font-semibold"
            >
              <Plus size={16} />
              Agregar otra característica
            </button>
          </div>

          {/* Vista Previa */}
          <div className="border-t-2 border-gray-200 pt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Vista Previa
            </label>
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-6 text-white">
              <div className="flex flex-col items-center mb-4">
                {imagePreview ? (
                  <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-3">
                    <img
                      src={imagePreview}
                      alt={name}
                      className="w-12 h-12 object-contain"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200';
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-3">
                    <span className="text-3xl">📋</span>
                  </div>
                )}
                <h3 className="text-xl font-bold text-center">
                  {name || 'Nombre del Servicio'}
                </h3>
              </div>
              <p className="text-blue-100 text-center mb-3 text-sm">
                {description || 'Descripción del servicio...'}
              </p>
              {items.filter(item => item.trim()).length > 0 && (
                <ul className="space-y-1 text-sm">
                  {items.filter(item => item.trim()).map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-300 mt-0.5">•</span>
                      <span className="text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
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
            Guardar Servicio
          </button>
        </div>
      </div>
    </div>
  );
}