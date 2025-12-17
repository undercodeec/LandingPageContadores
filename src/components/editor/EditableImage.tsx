import { useState, useRef } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Upload, Check, X, Image as ImageIcon } from 'lucide-react';

interface EditableImageProps {
  id: string;
  defaultUrl: string;
  alt: string;
  className?: string;
  maxWidth?: number;
  maxHeight?: number;
}

export function EditableImage({ 
  id, 
  defaultUrl, 
  alt, 
  className = '',
  maxWidth,
  maxHeight
}: EditableImageProps) {
  const { editMode, getImageUrl, updateImage } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const imageUrl = getImageUrl(id, defaultUrl);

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
          
          // Dimensiones válidas, guardar
          setSelectedFile(file);
          setPreviewUrl(img.src);
        };
      };
      
      reader.readAsDataURL(file);
    } else {
      // Sin validación de dimensiones
      setSelectedFile(file);

      // Crear preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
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
    if (!editMode) return;
    fileInputRef.current?.click();
    setIsEditing(true);
  };

  if (!editMode) {
    return <img src={imageUrl} alt={alt} className={className} />;
  }

  return (
    <div className="relative group">
      {/* Image Display */}
      <img 
        src={previewUrl || imageUrl} 
        alt={alt} 
        className={`${className} ${editMode ? 'cursor-pointer' : ''} ${
          isEditing ? 'ring-4 ring-blue-500 ring-offset-2' : 'hover:ring-2 hover:ring-blue-300'
        } transition-all`}
        onClick={handleOpenUpload}
      />

      {/* Upload Overlay */}
      {editMode && !isEditing && (
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hidden">
          <button
            onClick={handleOpenUpload}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg"
          >
            <Upload size={18} />
            Cambiar Imagen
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
    </div>
  );
}