import { useState } from 'react';
import { Plus, Trash2, Type, Image as ImageIcon, Video, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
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
}

interface CustomSectionProps {
  sectionId: string;
  layout: ColumnLayout;
  onDelete: () => void;
}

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
  const { editMode } = useTemplateEditor();
  const widths = getColumnWidths(layout);
  
  const [columns, setColumns] = useState<Column[]>(() =>
    widths.map((width, idx) => ({
      id: `col-${sectionId}-${idx}`,
      width,
      widgets: []
    }))
  );

  const [hoveredColumn, setHoveredColumn] = useState<string | null>(null);

  const addWidget = (columnId: string, type: 'text' | 'image' | 'video') => {
    setColumns(prev => prev.map(col => {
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
    }));
  };

  const removeWidget = (columnId: string, widgetId: string) => {
    setColumns(prev => prev.map(col => {
      if (col.id === columnId) {
        return { ...col, widgets: col.widgets.filter(w => w.id !== widgetId) };
      }
      return col;
    }));
  };

  const updateWidgetContent = (columnId: string, widgetId: string, content: string) => {
    setColumns(prev => prev.map(col => {
      if (col.id === columnId) {
        return {
          ...col,
          widgets: col.widgets.map(w => w.id === widgetId ? { ...w, content } : w)
        };
      }
      return col;
    }));
  };

  return (
    <div className="relative bg-white border-2 border-dashed border-gray-300 rounded-lg p-6 my-4">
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

      {/* Columnas */}
      <div className="flex gap-4">
        {columns.map((column) => (
          <div
            key={column.id}
            style={{ width: column.width }}
            className={`relative border-2 rounded-lg p-4 transition-all ${
              hoveredColumn === column.id && editMode
                ? 'border-purple-400 bg-purple-50'
                : 'border-gray-200 bg-gray-50'
            }`}
            onMouseEnter={() => editMode && setHoveredColumn(column.id)}
            onMouseLeave={() => editMode && setHoveredColumn(null)}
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
                      className="p-3 bg-white rounded border border-gray-200 min-h-[60px] focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      {widget.content}
                    </div>
                  )}

                  {widget.type === 'image' && (
                    <div className="relative">
                      <img
                        src={widget.content}
                        alt="Widget"
                        className="w-full h-auto rounded border border-gray-200"
                      />
                      {editMode && (
                        <button
                          onClick={() => {
                            const newUrl = prompt('Ingresa la URL de la imagen:', widget.content);
                            if (newUrl) updateWidgetContent(column.id, widget.id, newUrl);
                          }}
                          className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-sm"
                        >
                          Cambiar Imagen
                        </button>
                      )}
                    </div>
                  )}

                  {widget.type === 'video' && (
                    <div className="relative aspect-video">
                      <iframe
                        src={widget.content}
                        className="w-full h-full rounded border border-gray-200"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      {editMode && (
                        <button
                          onClick={() => {
                            const newUrl = prompt('Ingresa la URL del video (YouTube embed):', widget.content);
                            if (newUrl) updateWidgetContent(column.id, widget.id, newUrl);
                          }}
                          className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          Cambiar Video
                        </button>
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
    </div>
  );
}
