import { useState } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Plus, Type, Image, X, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export function WidgetPanel() {
  const { editMode, changes, removeWidget } = useTemplateEditor();
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  if (!editMode) return null;

  return (
    <>
      {/* Widgets List Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isPanelOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-20 right-0 w-80 h-[calc(100vh-5rem)] bg-white shadow-2xl border-l border-gray-200 z-[35] overflow-hidden"
        style={{ willChange: 'transform' }}
      >
        <div className="h-full overflow-y-auto">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
            <h3 className="font-bold text-gray-900">Widgets Agregados</h3>
            <button
              onClick={() => setIsPanelOpen(false)}
              className="w-8 h-8 hover:bg-gray-100 rounded-lg flex items-center justify-center transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-4 space-y-3">
            {changes.widgets.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Plus size={48} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No hay widgets agregados</p>
                <p className="text-xs mt-1">Usa el modo Elementor para agregar</p>
              </div>
            ) : (
              changes.widgets.map((widget) => (
                <div
                  key={widget.id}
                  className="bg-gray-50 rounded-lg p-3 border border-gray-200 hover:border-purple-300 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {widget.type === 'text' ? (
                        <Type size={16} className="text-blue-500" />
                      ) : (
                        <Image size={16} className="text-green-500" />
                      )}
                      <span className="font-semibold text-sm text-gray-900">
                        {widget.type === 'text' ? 'Texto' : 'Imagen'}
                      </span>
                    </div>
                    <button
                      onClick={() => removeWidget(widget.id)}
                      className="w-7 h-7 bg-red-100 hover:bg-red-200 text-red-600 rounded flex items-center justify-center transition-colors"
                      title="Eliminar widget"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600 truncate">
                    {widget.type === 'text' 
                      ? widget.content.substring(0, 50) + '...'
                      : 'Imagen personalizada'
                    }
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </motion.div>

      {/* Toggle Panel Button */}
      {!isPanelOpen && changes.widgets.length > 0 && (
        <motion.button
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          onClick={() => setIsPanelOpen(true)}
          className="fixed top-24 right-0 bg-purple-500 text-white px-3 py-2 rounded-l-lg shadow-lg hover:bg-purple-600 transition-colors z-[35]"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">{changes.widgets.length}</span>
            <Plus size={16} />
          </div>
        </motion.button>
      )}
    </>
  );
}
