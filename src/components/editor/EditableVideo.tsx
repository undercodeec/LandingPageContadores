import { useState, useRef } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Upload, Check, X, Video as VideoIcon, Link as LinkIcon } from 'lucide-react';

interface EditableVideoProps {
  id: string;
  defaultUrl: string;
  className?: string;
}

export function EditableVideo({ 
  id, 
  defaultUrl, 
  className = ''
}: EditableVideoProps) {
  const { editMode, getVideoUrl, updateVideo } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const videoUrl = getVideoUrl(id, defaultUrl);

  // Convertir URLs de YouTube/Vimeo a formato embed
  const getEmbedUrl = (url: string): string => {
    // YouTube
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }
    
    // Vimeo
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return videoId ? `https://player.vimeo.com/video/${videoId}` : url;
    }
    
    return url;
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar que sea video
    if (!file.type.startsWith('video/')) {
      alert('Por favor selecciona un archivo de video válido');
      return;
    }

    // Validar tamaño (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      alert('El video no debe superar los 50MB');
      return;
    }

    // Crear preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setPreviewUrl(url);
      setSelectedFile(file);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUrl = () => {
    if (!urlInput.trim()) {
      alert('Por favor ingresa una URL válida');
      return;
    }

    const embedUrl = getEmbedUrl(urlInput.trim());
    updateVideo(id, embedUrl);
    setIsEditing(false);
    setUrlInput('');
  };

  const handleSaveFile = () => {
    if (previewUrl && selectedFile) {
      updateVideo(id, previewUrl, selectedFile);
      setIsEditing(false);
      setPreviewUrl(null);
      setSelectedFile(null);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setUrlInput('');
    setPreviewUrl(null);
    setSelectedFile(null);
    setUploadMethod('url');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOpenEdit = () => {
    if (!editMode) return;
    setIsEditing(true);
  };

  if (!editMode) {
    return (
      <div className={`relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden ${className}`}>
        {videoUrl ? (
          <iframe
            src={getEmbedUrl(videoUrl)}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-white">
            <p className="text-sm text-gray-400">Video no configurado</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden group">
      {/* Video Display */}
      {!isEditing && (
        <>
          {videoUrl ? (
            <iframe
              src={getEmbedUrl(videoUrl)}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-white">
              <p className="text-sm text-gray-400">Haz clic para agregar video</p>
            </div>
          )}

          {/* Edit Overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
              onClick={handleOpenEdit}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg"
            >
              <Upload size={18} />
              {videoUrl ? 'Cambiar Video' : 'Agregar Video'}
            </button>
          </div>
        </>
      )}

      {/* Edit Panel */}
      {isEditing && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center text-white p-6 z-20">
          <VideoIcon size={48} className="mb-4" />
          <h3 className="text-xl font-semibold mb-4">Editar Video</h3>

          {/* Method Selector */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setUploadMethod('url')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                uploadMethod === 'url' 
                  ? 'bg-white text-blue-600' 
                  : 'bg-white/20 hover:bg-white/30'
              }`}
            >
              <LinkIcon size={16} />
              URL (YouTube/Vimeo)
            </button>
            <button
              onClick={() => setUploadMethod('file')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                uploadMethod === 'file' 
                  ? 'bg-white text-blue-600' 
                  : 'bg-white/20 hover:bg-white/30'
              }`}
            >
              <Upload size={16} />
              Subir Archivo
            </button>
          </div>

          {/* URL Input */}
          {uploadMethod === 'url' && (
            <div className="w-full max-w-md space-y-3">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-400"
              />
              <p className="text-xs text-blue-100">
                Soporta YouTube, Vimeo y enlaces directos a videos
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleSaveUrl}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Check size={16} />
                  Guardar
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <X size={16} />
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {/* File Upload */}
          {uploadMethod === 'file' && (
            <div className="w-full max-w-md space-y-3">
              {!previewUrl ? (
                <>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors border-2 border-dashed border-white/40"
                  >
                    <Upload size={24} className="mx-auto mb-2" />
                    <span>Seleccionar Archivo de Video</span>
                  </button>
                  <p className="text-xs text-blue-100">
                    Formatos: MP4, WebM, MOV (máx 50MB)
                  </p>
                  <button
                    onClick={handleCancel}
                    className="w-full px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <div className="w-full aspect-video bg-black rounded-lg overflow-hidden">
                    <video src={previewUrl} controls className="w-full h-full" />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveFile}
                      className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <Check size={16} />
                      Guardar
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <X size={16} />
                      Cancelar
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
}