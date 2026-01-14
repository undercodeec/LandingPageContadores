import { useState, useRef, useEffect } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Upload, Check, X, Video as VideoIcon, Link as LinkIcon } from 'lucide-react';

interface EditableBackgroundVideoProps {
  id: string;
  defaultUrl: string;
  className?: string;
}

// Función para detectar y convertir URLs de YouTube
function getYouTubeEmbedUrl(url: string): string | null {
  // Patrones de URLs de YouTube
  const patterns = [
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/,
    /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]+)/,
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1&mute=1&loop=1&playlist=${match[1]}&controls=0&showinfo=0&rel=0&modestbranding=1`;
    }
  }

  return null;
}

// Función para detectar y convertir URLs de Vimeo
function getVimeoEmbedUrl(url: string): string | null {
  const patterns = [
    /(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(\d+)/,
    /(?:https?:\/\/)?player\.vimeo\.com\/video\/(\d+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return `https://player.vimeo.com/video/${match[1]}?autoplay=1&loop=1&muted=1&background=1&controls=0`;
    }
  }

  return null;
}

// Función para detectar y convertir URLs de Dailymotion
function getDailymotionEmbedUrl(url: string): string | null {
  const patterns = [
    /(?:https?:\/\/)?(?:www\.)?dailymotion\.com\/video\/([a-zA-Z0-9]+)/,
    /(?:https?:\/\/)?dai\.ly\/([a-zA-Z0-9]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return `https://www.dailymotion.com/embed/video/${match[1]}?autoplay=1&mute=1&controls=0&loop=1`;
    }
  }

  return null;
}

// Función para detectar si es una URL de video directo
function isDirectVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

export function EditableBackgroundVideo({ 
  id, 
  defaultUrl, 
  className = ''
}: EditableBackgroundVideoProps) {
  const { editMode, getVideoUrl, updateVideo } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoUrl = getVideoUrl(id, defaultUrl);

  // Detectar el tipo de video
  const youtubeEmbedUrl = getYouTubeEmbedUrl(videoUrl);
  const vimeoEmbedUrl = getVimeoEmbedUrl(videoUrl);
  const dailymotionEmbedUrl = getDailymotionEmbedUrl(videoUrl);
  const isYouTube = !!youtubeEmbedUrl;
  const isVimeo = !!vimeoEmbedUrl;
  const isDailymotion = !!dailymotionEmbedUrl;
  const isDirectVideo = !isYouTube && !isVimeo && !isDailymotion && isDirectVideoUrl(videoUrl);

  // Log para depuración
  useEffect(() => {
    console.log('🎬 EditableBackgroundVideo - Estado:', { 
      id, 
      videoUrl, 
      defaultUrl, 
      editMode,
      isYouTube,
      isVimeo,
      isDailymotion,
      isDirectVideo,
      youtubeEmbedUrl,
      vimeoEmbedUrl,
      dailymotionEmbedUrl
    });
  }, [id, videoUrl, defaultUrl, editMode, isYouTube, isVimeo, isDailymotion, isDirectVideo, youtubeEmbedUrl, vimeoEmbedUrl, dailymotionEmbedUrl]);

  // Efecto para recargar el video cuando cambia la URL
  useEffect(() => {
    console.log('🔄 Video URL cambió:', { videoUrl, hasVideoRef: !!videoRef.current, isYouTube, isDirectVideo });
    if (videoRef.current && videoUrl && isDirectVideo) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        // Silenciar errores de autoplay
      });
    }
  }, [videoUrl, isYouTube, isDirectVideo]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar que sea video
    if (!file.type.startsWith('video/')) {
      alert('Por favor selecciona un archivo de video válido');
      return;
    }

    // Validar tamaño (max 100MB para videos de fondo)
    if (file.size > 100 * 1024 * 1024) {
      alert('El video no debe superar los 100MB');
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

    console.log('🎥 Guardando video URL:', { id, url: urlInput.trim() });
    updateVideo(id, urlInput.trim());
    setIsEditing(false);
    setUrlInput('');
    console.log('✅ Video URL guardada, panel cerrado');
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
      <>
        {isYouTube && youtubeEmbedUrl ? (
          <div className={className} style={{ overflow: 'hidden' }}>
            <iframe
              src={youtubeEmbedUrl}
              className="absolute"
              allow="autoplay; encrypted-media"
              style={{ 
                border: 'none', 
                pointerEvents: 'none',
                width: '300%',
                height: '300%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                objectFit: 'cover'
              }}
            />
          </div>
        ) : isVimeo && vimeoEmbedUrl ? (
          <div className={className} style={{ overflow: 'hidden' }}>
            <iframe
              src={vimeoEmbedUrl}
              className="absolute"
              allow="autoplay; encrypted-media"
              style={{ 
                border: 'none', 
                pointerEvents: 'none',
                width: '300%',
                height: '300%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                objectFit: 'cover'
              }}
            />
          </div>
        ) : isDailymotion && dailymotionEmbedUrl ? (
          <div className={className} style={{ overflow: 'hidden' }}>
            <iframe
              src={dailymotionEmbedUrl}
              className="absolute"
              allow="autoplay; encrypted-media"
              style={{ 
                border: 'none', 
                pointerEvents: 'none',
                width: '300%',
                height: '300%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                objectFit: 'cover'
              }}
            />
          </div>
        ) : isDirectVideo ? (
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            src={videoUrl}
            className={className}
            style={{ objectFit: 'cover' }}
          />
        ) : videoUrl ? (
          <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white p-8 text-center`}>
            <div>
              <VideoIcon size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-sm opacity-70">URL de video no soportada</p>
              <p className="text-xs opacity-50 mt-2">Use YouTube, Vimeo, Dailymotion o URLs directas (.mp4, .webm)</p>
            </div>
          </div>
        ) : (
          <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900`}></div>
        )}
      </>
    );
  }

  return (
    <div className="relative w-full h-full">
      {/* Video Display */}
      {!isEditing && (
        <>
          {isYouTube && youtubeEmbedUrl ? (
            <div className={className} style={{ overflow: 'hidden' }}>
              <iframe
                src={youtubeEmbedUrl}
                className="absolute"
                allow="autoplay; encrypted-media"
                style={{ 
                  border: 'none', 
                  pointerEvents: 'none',
                  width: '300%',
                  height: '300%',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  objectFit: 'cover'
                }}
              />
            </div>
          ) : isVimeo && vimeoEmbedUrl ? (
            <div className={className} style={{ overflow: 'hidden' }}>
              <iframe
                src={vimeoEmbedUrl}
                className="absolute"
                allow="autoplay; encrypted-media"
                style={{ 
                  border: 'none', 
                  pointerEvents: 'none',
                  width: '300%',
                  height: '300%',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  objectFit: 'cover'
                }}
              />
            </div>
          ) : isDailymotion && dailymotionEmbedUrl ? (
            <div className={className} style={{ overflow: 'hidden' }}>
              <iframe
                src={dailymotionEmbedUrl}
                className="absolute"
                allow="autoplay; encrypted-media"
                style={{ 
                  border: 'none', 
                  pointerEvents: 'none',
                  width: '300%',
                  height: '300%',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  objectFit: 'cover'
                }}
              />
            </div>
          ) : isDirectVideo ? (
            <video 
              ref={videoRef}
              autoPlay 
              loop 
              muted 
              playsInline
              src={videoUrl}
              className={className}
              style={{ objectFit: 'cover' }}
            />
          ) : videoUrl ? (
            <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white p-8 text-center`}>
              <div>
                <VideoIcon size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-sm opacity-70">URL de video no soportada</p>
                <p className="text-xs opacity-50 mt-2">Use YouTube, Vimeo, Dailymotion o URLs directas (.mp4, .webm)</p>
              </div>
            </div>
          ) : (
            <div className={`${className} bg-gradient-to-br from-gray-800 to-gray-900`}></div>
          )}

          {/* Edit Overlay */}
          <div className="absolute inset-0 bg-black/30 opacity-100 transition-opacity flex items-center justify-center z-10">
            <button
              onClick={handleOpenEdit}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg mt-[-60px] mr-[0px] mb-[0px] ml-[0px]"
            >
              <VideoIcon size={20} />
              {videoUrl ? 'Cambiar Video de Fondo' : 'Agregar Video de Fondo'}
            </button>
          </div>
        </>
      )}

      {/* Edit Panel - Fixed Full Screen */}
      {isEditing && (
        <div className="fixed inset-0 bg-gradient-to-br from-blue-600 to-blue-800 flex flex-col items-center justify-center text-white p-6 z-[9999]">
          <VideoIcon size={48} className="mb-4" />
          <h3 className="text-xl font-semibold mb-6">Editar Video de Fondo</h3>

          {/* Method Selector */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setUploadMethod('url')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                uploadMethod === 'url' 
                  ? 'bg-white text-blue-600' 
                  : 'bg-white/20 hover:bg-white/30'
              }`}
            >
              <LinkIcon size={16} />
              URL de Video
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
            <div className="w-full max-w-md space-y-4">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://youtube.com/... o https://ejemplo.com/video.mp4"
                className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-400 text-center"
              />
              <div className="text-xs text-blue-100 text-center space-y-1">
                <p className="font-semibold">✅ Formatos soportados:</p>
                <p>• URLs de YouTube (se convertirán automáticamente)</p>
                <p>• URLs de Vimeo (se convertirán automáticamente)</p>
                <p>• URLs de Dailymotion (se convertirán automáticamente)</p>
                <p>• URLs directas de video (.mp4, .webm, .ogg, .mov)</p>
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleSaveUrl}
                  className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Check size={18} />
                  Guardar
                </button>
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <X size={18} />
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {/* File Upload */}
          {uploadMethod === 'file' && (
            <div className="w-full max-w-md space-y-4">
              {!previewUrl ? (
                <>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-6 py-8 bg-white/20 hover:bg-white/30 rounded-lg transition-colors border-2 border-dashed border-white/40"
                  >
                    <Upload size={32} className="mx-auto mb-3" />
                    <span className="text-lg">Seleccionar Archivo de Video</span>
                  </button>
                  <p className="text-sm text-blue-100 text-center">
                    Formatos: MP4, WebM, MOV (máx 100MB)
                  </p>
                  <div className="flex justify-center">
                    <button
                      onClick={handleCancel}
                      className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors shadow-lg"
                    >
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                    <video src={previewUrl} controls className="w-full h-full" />
                  </div>
                  <p className="text-sm text-blue-100 text-center">
                    Vista previa (se reproducirá automáticamente en bucle)
                  </p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={handleSaveFile}
                      className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Check size={18} />
                      Guardar
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
                    >
                      <X size={18} />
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