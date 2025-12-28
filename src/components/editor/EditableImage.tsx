import { useState, useRef, useEffect } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Upload, Check, X, Image as ImageIcon } from 'lucide-react';

interface EditableImageProps {
  id: string;
  defaultUrl: string;
  alt: string;
  className?: string;
  maxWidth?: number;
  maxHeight?: number;
  allowResize?: boolean; // Nueva prop para habilitar resize
  isBackground?: boolean; // Nueva prop para imágenes de fondo que necesitan width/height 100%
}

export function EditableImage({ 
  id, 
  defaultUrl, 
  alt, 
  className = '',
  maxWidth,
  maxHeight,
  allowResize = false, // Por defecto deshabilitado
  isBackground = false // Por defecto false
}: EditableImageProps) {
  const { editMode, getImageUrl, updateImage, getImageSize, updateImageSize } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeCorner, setResizeCorner] = useState<'nw' | 'ne' | 'sw' | 'se' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const startPosRef = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const aspectRatioRef = useRef(1);

  const imageUrl = getImageUrl(id, defaultUrl);
  const imageSize = getImageSize(id);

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

    // Si hay límites de dimensiones, validar
    if (maxWidth || maxHeight) {
      const img = new Image();
      const reader = new FileReader();
      
      reader.onload = (e) => {
        img.src = e.target?.result as string;
        
        img.onload = () => {
          // Validar dimensiones
          if (maxWidth && img.width > maxWidth) {
            alert(`La imagen no debe superar ${maxWidth}px de ancho. Tu imagen tiene ${img.width}px.`);
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
          }
          
          if (maxHeight && img.height > maxHeight) {
            alert(`La imagen no debe superar ${maxHeight}px de alto. Tu imagen tiene ${img.height}px.`);
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
          }
          
          // Dimensiones válidas, guardar automáticamente
          const previewUrl = img.src;
          aspectRatioRef.current = img.width / img.height;
          updateImage(id, previewUrl, file);
          setIsEditing(false);
          setPreviewUrl(null);
          setSelectedFile(null);
        };
      };
      
      reader.readAsDataURL(file);
    } else {
      // Sin validación de dimensiones, guardar automáticamente
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target?.result as string;
        img.onload = () => {
          aspectRatioRef.current = img.width / img.height;
          updateImage(id, img.src, file);
          setIsEditing(false);
          setPreviewUrl(null);
          setSelectedFile(null);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (previewUrl && selectedFile) {
      updateImage(id, previewUrl, selectedFile);
      setIsEditing(false);
      setPreviewUrl(null);
      setSelectedFile(null);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setPreviewUrl(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOpenUpload = () => {
    if (!editMode || isResizing) return;
    fileInputRef.current?.click();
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
      updateImageSize(id, {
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
  }, [isResizing, resizeCorner, id, updateImageSize]);

  const handleResizeMove = (e: MouseEvent) => {
    // Esta función ya no se usa, se reemplazó por el useEffect
  };

  const handleResizeEnd = () => {
    // Esta función ya no se usa, se reemplazó por el useEffect
  };

  // Calcular estilo de la imagen
  // Si isBackground está activo y NO hay resize, no aplicar estilos inline para que w-full h-full funcione
  const imageStyle: React.CSSProperties = (!isBackground && allowResize && imageSize) ? {
    width: `${imageSize.width}px`,
    height: `${imageSize.height}px`
  } : {};

  if (!editMode) {
    return (
      <img 
        src={imageUrl} 
        alt={alt} 
        className={className}
        style={(!isBackground && allowResize && imageSize) ? imageStyle : undefined}
      />
    );
  }

  return (
    <div 
      ref={containerRef}
      className={isBackground ? "relative w-full h-full group" : "relative inline-block group"}
      style={isBackground ? undefined : { display: 'inline-block' }}
    >
      {/* Image Display */}
      <img 
        ref={imageRef}
        src={previewUrl || imageUrl} 
        alt={alt} 
        className={`${className} ${editMode && !isResizing ? 'cursor-pointer' : ''} ${
          isEditing ? 'ring-4 ring-blue-500 ring-offset-2' : 'hover:ring-2 hover:ring-blue-300'
        } transition-all`}
        style={imageStyle}
        onClick={handleOpenUpload}
        onLoad={() => {
          if (imageRef.current) {
            aspectRatioRef.current = imageRef.current.naturalWidth / imageRef.current.naturalHeight;
          }
        }}
      />

      {/* Resize Handles - Solo visible en modo edición y cuando NO está editando la imagen */}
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

      {/* Upload Overlay */}
      {editMode && !isEditing && !isResizing && (
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <button
              onClick={handleOpenUpload}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg"
            >
              <Upload size={18} />
              Cambiar Imagen
            </button>
          </div>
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

      {/* Edit Controls */}
      {isEditing && previewUrl && (
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white shadow-lg rounded-lg p-2 border border-gray-200 z-10">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors flex items-center gap-2"
          >
            <Check size={16} />
            Guardar Imagen
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors flex items-center gap-2"
          >
            <X size={16} />
            Cancelar
          </button>
        </div>
      )}

      {/* Upload Instructions */}
      {isEditing && !previewUrl && (
        <div className="absolute inset-0 bg-blue-500/90 flex flex-col items-center justify-center text-white p-4">
          <ImageIcon size={48} className="mb-2" />
          <p className="font-semibold mb-1">Selecciona una imagen</p>
          <p className="text-sm text-blue-100">
            Formatos: JPG, PNG, GIF (máx 5MB)
            {(maxWidth || maxHeight) && (
              <span className="block mt-1">
                Dimensiones máx: {maxWidth || '∞'}x{maxHeight || '∞'}px
              </span>
            )}
          </p>
          <button
            onClick={handleCancel}
            className="mt-4 px-3 py-1 bg-white/20 hover:bg-white/30 rounded transition-colors"
          >
            Cancelar
          </button>
        </div>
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