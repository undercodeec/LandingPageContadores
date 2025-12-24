import { useState, useRef, useEffect } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Upload, Check, X, Image as ImageIcon } from 'lucide-react';

interface EditableServiceImageProps {
  id: string;
  defaultUrl: string;
  alt: string;
  className?: string;
  allowResize?: boolean; // Nueva prop para habilitar resize
}

export function EditableServiceImage({ 
  id, 
  defaultUrl, 
  alt, 
  className = '',
  allowResize = true // Por defecto habilitado para servicios
}: EditableServiceImageProps) {
  const { editMode, getServiceImageUrl, updateServiceImage, getServiceImageSize, updateServiceImageSize } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [useUrlMethod, setUseUrlMethod] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeCorner, setResizeCorner] = useState<'nw' | 'ne' | 'sw' | 'se' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const startPosRef = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const aspectRatioRef = useRef(1);

  const imageUrl = getServiceImageUrl(id, defaultUrl);
  const imageSize = getServiceImageSize(id);

  useEffect(() => {
    // Calcular aspect ratio cuando la imagen carga
    if (imageRef.current && imageRef.current.complete) {
      aspectRatioRef.current = imageRef.current.naturalWidth / imageRef.current.naturalHeight;
    }
  }, [imageUrl, previewUrl]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar que sea imagen
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido');
      return;
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5MB');
      return;
    }

    setSelectedFile(file);

    // Crear preview
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target?.result as string;
      img.onload = () => {
        aspectRatioRef.current = img.width / img.height;
      };
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setUrlInput(url);
    if (url.trim()) {
      setPreviewUrl(url);
      setSelectedFile(null);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleSave = () => {
    if (previewUrl) {
      updateServiceImage(id, previewUrl, selectedFile || undefined);
      setIsEditing(false);
      setPreviewUrl(null);
      setSelectedFile(null);
      setUrlInput('');
      setUseUrlMethod(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setPreviewUrl(null);
    setSelectedFile(null);
    setUrlInput('');
    setUseUrlMethod(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStartEdit = () => {
    if (!editMode || isResizing) return;
    setIsEditing(true);
  };

  const handleResizeStart = (e: React.MouseEvent, corner: 'nw' | 'ne' | 'sw' | 'se') => {
    e.stopPropagation();
    e.preventDefault();
    
    if (!imageRef.current || !allowResize) return;

    setIsResizing(true);
    setResizeCorner(corner);

    const rect = imageRef.current.getBoundingClientRect();
    startPosRef.current = {
      x: e.clientX,
      y: e.clientY,
      width: rect.width,
      height: rect.height
    };

    // Actualizar aspect ratio usando las dimensiones actuales
    if (imageRef.current.naturalWidth && imageRef.current.naturalHeight) {
      aspectRatioRef.current = imageRef.current.naturalWidth / imageRef.current.naturalHeight;
    } else {
      aspectRatioRef.current = rect.width / rect.height;
    }
  };

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing || !resizeCorner || !imageRef.current) return;

      const deltaX = e.clientX - startPosRef.current.x;
      const deltaY = e.clientY - startPosRef.current.y;

      let newWidth = startPosRef.current.width;

      // Calcular nuevo tamaño basado en la esquina
      switch (resizeCorner) {
        case 'se': // Esquina inferior derecha
          newWidth = startPosRef.current.width + deltaX;
          break;
        case 'sw': // Esquina inferior izquierda
          newWidth = startPosRef.current.width - deltaX;
          break;
        case 'ne': // Esquina superior derecha
          newWidth = startPosRef.current.width + deltaX;
          break;
        case 'nw': // Esquina superior izquierda
          newWidth = startPosRef.current.width - deltaX;
          break;
      }

      // Tamaño mínimo
      if (newWidth < 50) {
        newWidth = 50;
      }

      // Mantener aspect ratio
      const newHeight = newWidth / aspectRatioRef.current;

      // Aplicar nuevo tamaño directamente a los estilos
      imageRef.current.style.width = `${newWidth}px`;
      imageRef.current.style.height = `${newHeight}px`;
    };

    const handleMouseUp = () => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      
      // Guardar el nuevo tamaño en el contexto
      updateServiceImageSize(id, {
        width: rect.width,
        height: rect.height
      });

      setIsResizing(false);
      setResizeCorner(null);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, resizeCorner, id, updateServiceImageSize]);

  // Calcular estilo de la imagen - SOLO si allowResize está habilitado
  const imageStyle: React.CSSProperties = (allowResize && imageSize) ? {
    width: `${imageSize.width}px`,
    height: `${imageSize.height}px`
  } : {};

  if (!editMode) {
    return (
      <img 
        src={imageUrl} 
        alt={alt} 
        className={className}
        style={(allowResize && imageSize) ? imageStyle : undefined}
      />
    );
  }

  return (
    <div 
      ref={containerRef}
      className="relative inline-block group"
      style={{ display: 'inline-block' }}
    >
      {/* Image Display */}
      <img 
        ref={imageRef}
        src={previewUrl || imageUrl} 
        alt={alt} 
        className={`${className} ${editMode && !isResizing ? 'cursor-pointer' : ''} ${
          isEditing ? 'ring-2 ring-blue-500' : 'group-hover:ring-2 group-hover:ring-blue-300'
        } transition-all`}
        style={allowResize && imageSize ? imageStyle : undefined}
        onClick={handleStartEdit}
        onLoad={() => {
          if (imageRef.current) {
            aspectRatioRef.current = imageRef.current.naturalWidth / imageRef.current.naturalHeight;
          }
        }}
      />

      {/* Resize Handles - Solo visible cuando NO está editando */}
      {editMode && !isEditing && allowResize && (
        <>
          {/* Esquina superior izquierda */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'nw')}
            className="absolute -top-2 -left-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-nw-resize opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10 hover:scale-125"
            style={{ touchAction: 'none' }}
          />
          
          {/* Esquina superior derecha */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'ne')}
            className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-ne-resize opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10 hover:scale-125"
            style={{ touchAction: 'none' }}
          />
          
          {/* Esquina inferior izquierda */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'sw')}
            className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-sw-resize opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10 hover:scale-125"
            style={{ touchAction: 'none' }}
          />
          
          {/* Esquina inferior derecha */}
          <div
            onMouseDown={(e) => handleResizeStart(e, 'se')}
            className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-se-resize opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10 hover:scale-125"
            style={{ touchAction: 'none' }}
          />
        </>
      )}

      {/* Edit Overlay */}
      {editMode && !isEditing && !isResizing && (
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full pointer-events-none">
          <button
            onClick={handleStartEdit}
            className="px-3 py-1.5 bg-blue-500 text-white rounded-lg flex items-center gap-1.5 hover:bg-blue-600 transition-colors shadow-lg text-xs pointer-events-auto"
          >
            <Upload size={14} />
            Editar
          </button>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Edit Modal Overlay */}
      {isEditing && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={handleCancel}
          />
          
          {/* Modal */}
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-6 z-50 w-full max-w-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Cambiar imagen de servicio
            </h3>

            {/* Method Selection */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setUseUrlMethod(false)}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  !useUrlMethod 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                📁 Archivo Local
              </button>
              <button
                onClick={() => {
                  setUseUrlMethod(true);
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  useUrlMethod 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                🔗 URL
              </button>
            </div>

            {/* URL Method */}
            {useUrlMethod ? (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL de la imagen:
                </label>
                <input
                  type="text"
                  value={urlInput}
                  onChange={handleUrlChange}
                  placeholder="https://ejemplo.com/imagen.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            ) : (
              /* File Method */
              <div className="mb-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 rounded-lg transition-colors flex items-center justify-center gap-2 text-gray-700"
                >
                  <Upload size={20} />
                  {selectedFile ? selectedFile.name : 'Seleccionar imagen'}
                </button>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  JPG, PNG, GIF (máx. 5MB)
                </p>
              </div>
            )}

            {/* Preview */}
            {previewUrl && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vista previa:
                </label>
                <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
                  <img 
                    src={previewUrl} 
                    alt="Preview" 
                    className="w-16 h-16 object-contain"
                  />
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <X size={16} />
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={!previewUrl}
                className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Check size={16} />
                Guardar
              </button>
            </div>
          </div>
        </>
      )}

      {/* Indicador de redimensionamiento */}
      {isResizing && (
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold shadow-lg whitespace-nowrap z-20">
          Redimensionando... (mantiene proporción)
        </div>
      )}
    </div>
  );
}
