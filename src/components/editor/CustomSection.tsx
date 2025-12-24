import { useState, useEffect } from 'react';
import { X, Plus, Type, Image as ImageIcon, Video, GripVertical, MoveHorizontal, Trash2, Upload, Link as LinkIcon } from 'lucide-react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { motion, AnimatePresence } from 'motion/react';
import { ColumnLayout } from './ColumnLayoutSelector';

interface Column {
  id: string;
  width: string;
  widgets: Widget[];
}

interface Widget {
  id: string;
  type: 'text' | 'image' | 'video';
  content: string;
  borderRadius?: number; // Border radius en píxeles para imágenes
}

interface CustomSectionProps {
  sectionId: string;
  layout: ColumnLayout;
  onDelete: () => void;
}

// Función para comprimir imágenes
const compressImage = (file: File, maxSizeMB: number = 2): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        // Reducir tamaño si es muy grande
        const maxDimension = 1920;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = (height / width) * maxDimension;
            width = maxDimension;
          } else {
            width = (width / height) * maxDimension;
            height = maxDimension;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        
        // Comprimir con calidad variable
        let quality = 0.9;
        let result = canvas.toDataURL('image/jpeg', quality);
        
        // Reducir calidad hasta que el tamaño sea aceptable
        while (result.length > maxSizeMB * 1024 * 1024 * 1.37 && quality > 0.1) {
          quality -= 0.1;
          result = canvas.toDataURL('image/jpeg', quality);
        }
        
        resolve(result);
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

// Función para convertir URL de YouTube a formato embed
const convertYouTubeUrl = (url: string): string => {
  // Ya es formato embed
  if (url.includes('youtube.com/embed/')) return url;
  
  // Formato watch
  const watchMatch = url.match(/youtube\.com\/watch\?v=([^&]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  
  // Formato corto
  const shortMatch = url.match(/youtu\.be\/([^?]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  
  return url;
};

// Función para validar y convertir video a base64
const processVideo = (file: File, maxSizeMB: number = 10): Promise<string> => {
  return new Promise((resolve, reject) => {
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSizeMB) {
      reject(new Error(`El video es muy grande (${sizeMB.toFixed(1)}MB). Máximo: ${maxSizeMB}MB`));
      return;
    }
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
};

const getColumnWidths = (layout: ColumnLayout): string[] => {
  switch (layout) {
    case '1-column': return ['100%'];
    case '2-columns-equal': return ['50%', '50%'];
    case '2-columns-left': return ['66.666%', '33.333%'];
    case '2-columns-right': return ['33.333%', '66.666%'];
    case '3-columns': return ['33.333%', '33.333%', '33.333%'];
    case '4-columns': return ['25%', '25%', '25%', '25%'];
    default: return ['100%'];
  }
};

export function CustomSection({ sectionId, layout, onDelete }: CustomSectionProps) {
  const { editMode, updateSectionContent, changes } = useTemplateEditor();
  const widths = getColumnWidths(layout);
  
  // Intentar cargar las columnas desde el contexto primero
  const savedSection = changes.sections.find(s => s.id === sectionId);
  const initialColumns = savedSection?.columns || widths.map((width, idx) => ({
    id: `col-${sectionId}-${idx}`,
    width,
    widgets: []
  }));
  
  const [columns, setColumns] = useState<Column[]>(initialColumns);

  const [hoveredColumn, setHoveredColumn] = useState<string | null>(null);
  
  // Estados para drag and drop de columnas
  const [draggedColumnIndex, setDraggedColumnIndex] = useState<number | null>(null);
  const [dragOverColumnIndex, setDragOverColumnIndex] = useState<number | null>(null);
  
  // Estados para modales de carga de archivos
  const [showImageModal, setShowImageModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [currentEditingWidget, setCurrentEditingWidget] = useState<{ columnId: string; widgetId: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // ✅ Función helper para sincronizar cambios con el contexto
  const syncToContext = (updatedColumns: Column[]) => {
    updateSectionContent(sectionId, updatedColumns);
    
    // Log detallado para debugging
    const totalWidgets = updatedColumns.reduce((sum, col) => sum + col.widgets.length, 0);
    console.log('%c📦 CAMBIO DETECTADO: Contenido de Sección Actualizado', 'color: #8b5cf6; font-weight: bold; font-size: 14px;');
    console.log('  🆔 Section ID:', sectionId);
    console.log('  📊 Total de columnas:', updatedColumns.length);
    console.log('  🎨 Total de widgets:', totalWidgets);
    console.log('  💾 Guardado en contexto');
  };

  const addWidget = (columnId: string, type: 'text' | 'image' | 'video') => {
    setColumns(prev => {
      const updated = prev.map(col => {
        if (col.id === columnId) {
          const newWidget: Widget = {
            id: `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type,
            content: type === 'text' 
              ? 'Haz doble clic para editar este texto...' 
              : type === 'image'
              ? 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop'
              : 'https://www.youtube.com/embed/dQw4w9WgXcQ'
          };
          return { ...col, widgets: [...col.widgets, newWidget] };
        }
        return col;
      });
      syncToContext(updated);
      return updated;
    });
  };

  const removeWidget = (columnId: string, widgetId: string) => {
    setColumns(prev => {
      const updated = prev.map(col => {
        if (col.id === columnId) {
          return { ...col, widgets: col.widgets.filter(w => w.id !== widgetId) };
        }
        return col;
      });
      syncToContext(updated);
      return updated;
    });
  };

  const updateWidgetContent = (columnId: string, widgetId: string, content: string) => {
    setColumns(prev => {
      const updated = prev.map(col => {
        if (col.id === columnId) {
          return {
            ...col,
            widgets: col.widgets.map(w => w.id === widgetId ? { ...w, content } : w)
          };
        }
        return col;
      });
      syncToContext(updated);
      return updated;
    });
  };

  const updateWidgetBorderRadius = (columnId: string, widgetId: string, borderRadius: number) => {
    setColumns(prev => {
      const updated = prev.map(col => {
        if (col.id === columnId) {
          return {
            ...col,
            widgets: col.widgets.map(w => w.id === widgetId ? { ...w, borderRadius } : w)
          };
        }
        return col;
      });
      syncToContext(updated);
      return updated;
    });
  };

  // Handlers para carga de imágenes
  const handleImageFileUpload = async (file: File) => {
    if (!currentEditingWidget) return;
    
    try {
      setIsLoading(true);
      setLoadingMessage('Comprimiendo imagen...');
      const compressedImage = await compressImage(file);
      updateWidgetContent(currentEditingWidget.columnId, currentEditingWidget.widgetId, compressedImage);
      setShowImageModal(false);
      setCurrentEditingWidget(null);
    } catch (error) {
      alert('Error al procesar la imagen: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleImageUrlSubmit = (url: string) => {
    if (!currentEditingWidget || !url) return;
    updateWidgetContent(currentEditingWidget.columnId, currentEditingWidget.widgetId, url);
    setShowImageModal(false);
    setCurrentEditingWidget(null);
  };

  // Handlers para carga de videos
  const handleVideoFileUpload = async (file: File) => {
    if (!currentEditingWidget) return;
    
    try {
      setIsLoading(true);
      setLoadingMessage('Cargando video...');
      const videoData = await processVideo(file);
      updateWidgetContent(currentEditingWidget.columnId, currentEditingWidget.widgetId, videoData);
      setShowVideoModal(false);
      setCurrentEditingWidget(null);
    } catch (error) {
      alert('Error al procesar el video: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleVideoUrlSubmit = (url: string) => {
    if (!currentEditingWidget || !url) return;
    const embedUrl = convertYouTubeUrl(url);
    updateWidgetContent(currentEditingWidget.columnId, currentEditingWidget.widgetId, embedUrl);
    setShowVideoModal(false);
    setCurrentEditingWidget(null);
  };

  // Handlers para drag and drop de columnas
  const handleColumnDragStart = (index: number) => (e: React.DragEvent) => {
    if (!editMode || columns.length <= 1) return;
    setDraggedColumnIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('column-index', index.toString());
    
    // Imagen fantasma invisible
    const dragImage = document.createElement('div');
    dragImage.style.opacity = '0';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleColumnDragOver = (index: number) => (e: React.DragEvent) => {
    if (!editMode || draggedColumnIndex === null || draggedColumnIndex === index) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumnIndex(index);
  };

  const handleColumnDragLeave = (e: React.DragEvent) => {
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !(e.currentTarget as HTMLElement).contains(relatedTarget)) {
      setDragOverColumnIndex(null);
    }
  };

  const handleColumnDrop = (index: number) => (e: React.DragEvent) => {
    if (!editMode || draggedColumnIndex === null || draggedColumnIndex === index) return;
    e.preventDefault();
    
    // Intercambiar columnas
    setColumns(prev => {
      const updated = [...prev];
      const [draggedColumn] = updated.splice(draggedColumnIndex, 1);
      updated.splice(index, 0, draggedColumn);
      syncToContext(updated);
      return updated;
    });
    
    setDraggedColumnIndex(null);
    setDragOverColumnIndex(null);
  };

  const handleColumnDragEnd = () => {
    setDraggedColumnIndex(null);
    setDragOverColumnIndex(null);
  };

  // Clases para efectos visuales de drag de columnas
  const getColumnDragClasses = (index: number, baseClasses: string) => {
    let classes = baseClasses;
    
    if (!editMode) return classes;
    
    // Si estamos arrastrando esta columna
    if (draggedColumnIndex === index) {
      classes += ' opacity-50 scale-95 cursor-grabbing';
    }
    // Si se puede soltar aquí
    else if (draggedColumnIndex !== null && dragOverColumnIndex === index) {
      classes += ' ring-4 ring-blue-500 ring-opacity-50 bg-blue-50 scale-105';
    }
    // Si está en modo edición pero no arrastrando y hay más de una columna
    else if (draggedColumnIndex === null && columns.length > 1) {
      classes += ' cursor-grab hover:ring-2 hover:ring-blue-300';
    }
    
    return classes;
  };

  return (
    <div className={`relative ${editMode ? 'bg-white border-2 border-dashed border-gray-300 rounded-lg p-6 my-4' : 'bg-transparent my-0'}`}>
      {/* Header de la sección */}
      {editMode && (
        <div className="absolute -top-3 left-4 flex items-center gap-2 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
          <GripVertical size={12} />
          Sección Personalizada
          <button
            onClick={onDelete}
            className="ml-2 w-5 h-5 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
            title="Eliminar sección"
          >
            <Trash2 size={10} />
          </button>
        </div>
      )}

      {/* Indicador de ayuda para drag de columnas */}
      {editMode && !draggedColumnIndex && columns.length > 1 && (
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-4 py-2 rounded-lg shadow-md border border-blue-200">
            <MoveHorizontal size={18} className="animate-pulse" />
            <span className="text-sm font-medium">Arrastra columnas para reordenar</span>
          </div>
        </div>
      )}

      {/* Indicador mientras se arrastra una columna */}
      {draggedColumnIndex !== null && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg shadow-2xl animate-bounce">
            <div className="flex items-center gap-3">
              <MoveHorizontal size={24} className="animate-pulse" />
              <span className="font-bold text-lg">
                Suelta en otra columna para intercambiar
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Columnas */}
      <div className={`flex ${editMode ? 'gap-4' : 'gap-6'}`}>
        {columns.map((column, index) => (
          <div
            key={column.id}
            style={{ width: column.width }}
            className={`relative transition-all ${
              editMode 
                ? `border-2 rounded-lg p-4 ${hoveredColumn === column.id ? 'border-purple-400 bg-purple-50' : 'border-gray-200 bg-gray-50'}` 
                : 'border-0 p-0 bg-transparent'
            }`}
            onMouseEnter={() => editMode && setHoveredColumn(column.id)}
            onMouseLeave={() => editMode && setHoveredColumn(null)}
            draggable={editMode && columns.length > 1}
            onDragStart={handleColumnDragStart(index)}
            onDragOver={handleColumnDragOver(index)}
            onDragLeave={handleColumnDragLeave}
            onDrop={handleColumnDrop(index)}
            onDragEnd={handleColumnDragEnd}
          >
            {/* Botones para agregar widgets */}
            {editMode && hoveredColumn === column.id && column.widgets.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <p className="text-xs text-gray-500 mb-3 text-center">Agregar contenido:</p>
                <button
                  onClick={() => addWidget(column.id, 'text')}
                  className="w-full px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  <Type size={16} />
                  Texto
                </button>
                <button
                  onClick={() => addWidget(column.id, 'image')}
                  className="w-full px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  <ImageIcon size={16} />
                  Imagen
                </button>
                <button
                  onClick={() => addWidget(column.id, 'video')}
                  className="w-full px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center gap-2 text-sm transition-colors"
                >
                  <Video size={16} />
                  Video
                </button>
              </motion.div>
            )}

            {/* Widgets de la columna */}
            <div className="space-y-3">
              {column.widgets.map((widget) => (
                <div key={widget.id} className="relative group">
                  {/* Botón eliminar widget */}
                  {editMode && (
                    <button
                      onClick={() => removeWidget(column.id, widget.id)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center shadow-lg"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}

                  {/* Contenido del widget */}
                  {widget.type === 'text' && (
                    <div
                      contentEditable={editMode}
                      suppressContentEditableWarning
                      onBlur={(e) => updateWidgetContent(column.id, widget.id, e.currentTarget.textContent || '')}
                      className={editMode 
                        ? 'p-3 bg-white rounded border border-gray-200 min-h-[60px] focus:outline-none focus:ring-2 focus:ring-purple-500'
                        : 'p-0 bg-transparent border-0 min-h-0'
                      }
                    >
                      {widget.content}
                    </div>
                  )}

                  {widget.type === 'image' && (
                    <div className="relative">
                      <img
                        src={widget.content}
                        alt="Widget"
                        style={{
                          borderRadius: widget.borderRadius ? `${widget.borderRadius}px` : '0px'
                        }}
                        className={editMode 
                          ? 'w-full h-auto border border-gray-200'
                          : 'w-full h-auto border-0'
                        }
                      />
                      {editMode && (
                        <>
                          <button
                            onClick={() => {
                              setCurrentEditingWidget({ columnId: column.id, widgetId: widget.id });
                              setShowImageModal(true);
                            }}
                            className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm"
                          >
                            Cambiar Imagen
                          </button>
                          {/* Control de border radius */}
                          <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <label className="text-xs font-semibold text-gray-700 block mb-1">
                              Bordes: {widget.borderRadius || 0}px
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={widget.borderRadius || 0}
                              onChange={(e) => updateWidgetBorderRadius(column.id, widget.id, parseInt(e.target.value))}
                              className="w-32 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-500"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {widget.type === 'video' && (
                    <div className="relative aspect-video">
                      {widget.content.startsWith('data:') ? (
                        <video
                          src={widget.content}
                          style={{
                            borderRadius: widget.borderRadius ? `${widget.borderRadius}px` : '0px'
                          }}
                          className={editMode 
                            ? 'w-full h-full border border-gray-200'
                            : 'w-full h-full border-0'
                          }
                          controls
                        />
                      ) : (
                        <iframe
                          src={widget.content}
                          style={{
                            borderRadius: widget.borderRadius ? `${widget.borderRadius}px` : '0px'
                          }}
                          className={editMode 
                            ? 'w-full h-full border border-gray-200'
                            : 'w-full h-full border-0'
                          }
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )}
                      {editMode && (
                        <>
                          <button
                            onClick={() => {
                              setCurrentEditingWidget({ columnId: column.id, widgetId: widget.id });
                              setShowVideoModal(true);
                            }}
                            className="absolute top-2 right-2 bg-black/70 text-white px-3 py-2 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Cambiar Video
                          </button>
                          {/* Control de border radius */}
                          <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <label className="text-xs font-semibold text-gray-700 block mb-1">
                              Bordes: {widget.borderRadius || 0}px
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={widget.borderRadius || 0}
                              onChange={(e) => updateWidgetBorderRadius(column.id, widget.id, parseInt(e.target.value))}
                              className="w-32 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Botón para agregar más widgets si ya hay contenido */}
            {editMode && hoveredColumn === column.id && column.widgets.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 flex gap-2"
              >
                <button
                  onClick={() => addWidget(column.id, 'text')}
                  className="flex-1 px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs flex items-center justify-center gap-1"
                  title="Agregar texto"
                >
                  <Type size={12} />
                </button>
                <button
                  onClick={() => addWidget(column.id, 'image')}
                  className="flex-1 px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs flex items-center justify-center gap-1"
                  title="Agregar imagen"
                >
                  <ImageIcon size={12} />
                </button>
                <button
                  onClick={() => addWidget(column.id, 'video')}
                  className="flex-1 px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs flex items-center justify-center gap-1"
                  title="Agregar video"
                >
                  <Video size={12} />
                </button>
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Modal de carga de imagen */}
      <AnimatePresence>
        {showImageModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] p-4" onClick={() => setShowImageModal(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg shadow-2xl max-w-lg w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Cambiar Imagen</h3>
                <button
                  onClick={() => setShowImageModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {isLoading ? (
                <div className="py-12 text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
                  <p className="text-gray-600">{loadingMessage}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Opción 1: Subir archivo */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-green-500 transition-colors">
                    <label className="cursor-pointer block">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleImageFileUpload(file);
                        }}
                        className="hidden"
                      />
                      <div className="text-center">
                        <Upload className="mx-auto mb-3 text-green-500" size={40} />
                        <p className="font-semibold text-gray-700 mb-1">Subir Imagen Local</p>
                        <p className="text-xs text-gray-500">Máximo 2MB - Se comprimirá automáticamente</p>
                      </div>
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="text-sm text-gray-500">O</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                  </div>

                  {/* Opción 2: URL */}
                  <div className="border-2 border-gray-300 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <LinkIcon className="text-blue-500" size={24} />
                      <p className="font-semibold text-gray-700">URL de Imagen</p>
                    </div>
                    <input
                      type="url"
                      placeholder="https://ejemplo.com/imagen.jpg"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none mb-3"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleImageUrlSubmit((e.target as HTMLInputElement).value);
                        }
                      }}
                    />
                    <button
                      onClick={(e) => {
                        const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                        handleImageUrlSubmit(input.value);
                      }}
                      className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                    >
                      Usar URL
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal de carga de video */}
      <AnimatePresence>
        {showVideoModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[1000] p-4" onClick={() => setShowVideoModal(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg shadow-2xl max-w-lg w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Cambiar Video</h3>
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {isLoading ? (
                <div className="py-12 text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
                  <p className="text-gray-600">{loadingMessage}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Opción 1: URL de YouTube */}
                  <div className="border-2 border-gray-300 rounded-lg p-6 bg-red-50">
                    <div className="flex items-center gap-3 mb-3">
                      <Video className="text-red-500" size={24} />
                      <p className="font-semibold text-gray-700">YouTube URL</p>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">Pega el enlace de cualquier video de YouTube</p>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none mb-3"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleVideoUrlSubmit((e.target as HTMLInputElement).value);
                        }
                      }}
                    />
                    <button
                      onClick={(e) => {
                        const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                        handleVideoUrlSubmit(input.value);
                      }}
                      className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                      Usar YouTube
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="text-sm text-gray-500">O</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                  </div>

                  {/* Opción 2: Subir archivo de video */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-purple-500 transition-colors">
                    <label className="cursor-pointer block">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleVideoFileUpload(file);
                        }}
                        className="hidden"
                      />
                      <div className="text-center">
                        <Upload className="mx-auto mb-3 text-purple-500" size={40} />
                        <p className="font-semibold text-gray-700 mb-1">Subir Video Local</p>
                        <p className="text-xs text-gray-500">Máximo 10MB - Formatos: MP4, WebM, OGG</p>
                      </div>
                    </label>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}