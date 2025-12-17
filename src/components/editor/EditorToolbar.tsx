import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Edit3, Eye, Save, RotateCcw, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function EditorToolbar() {
  const { editMode, toggleEditMode, saveChanges, resetChanges, changes } = useTemplateEditor();

  const hasChanges = 
    Object.keys(changes.texts).length > 0 || 
    Object.keys(changes.images).length > 0 || 
    changes.widgets.length > 0 ||
    changes.deletedSections.length > 0 ||
    changes.deletedElements.length > 0;

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg z-50"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left Side - Mode Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Edit3 size={20} />
            <h2 className="font-bold text-lg">Editor de Plantilla</h2>
          </div>
          
          <button
            onClick={toggleEditMode}
            className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              editMode 
                ? 'bg-white text-purple-600 hover:bg-purple-50' 
                : 'bg-purple-700 hover:bg-purple-800'
            }`}
          >
            {editMode ? (
              <>
                <Eye size={16} />
                Vista Previa
              </>
            ) : (
              <>
                <Edit3 size={16} />
                Modo Edición
              </>
            )}
          </button>
        </div>

        {/* Center - Change Counter */}
        <AnimatePresence>
          {hasChanges && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <span className="font-semibold">{Object.keys(changes.texts).length}</span>
                  <span className="text-purple-100">textos</span>
                </div>
                <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold">{Object.keys(changes.images).length}</span>
                  <span className="text-purple-100">imágenes</span>
                </div>
                <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold">{changes.widgets.length}</span>
                  <span className="text-purple-100">widgets</span>
                </div>
                <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold">{changes.deletedSections.length}</span>
                  <span className="text-purple-100">secciones eliminadas</span>
                </div>
                <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                <div className="flex items-center gap-1">
                  <span className="font-semibold">{changes.deletedElements.length}</span>
                  <span className="text-purple-100">elementos eliminados</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Side - Action Buttons */}
        <div className="flex items-center gap-3">
          {hasChanges && (
            <>
              <button
                onClick={resetChanges}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg font-semibold transition-all flex items-center gap-2 border border-red-300/30"
              >
                <RotateCcw size={16} />
                Resetear
              </button>
              
              <button
                onClick={saveChanges}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                <Save size={16} />
                Guardar Cambios
              </button>
            </>
          )}
          
          {!hasChanges && (
            <div className="flex items-center gap-2 text-green-300">
              <CheckCircle size={18} />
              <span className="text-sm">Sin cambios pendientes</span>
            </div>
          )}
        </div>
      </div>

      {/* Edit Mode Indicator */}
      <AnimatePresence>
        {editMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-blue-500/20 border-t border-blue-400/30"
          >
            <div className="max-w-7xl mx-auto px-4 py-2">
              <p className="text-sm text-center text-blue-100">
                🎨 <strong>Modo Edición Activo:</strong> Haz clic en cualquier texto o imagen para editarlo. 
                Usa el botón <strong>+</strong> para agregar widgets.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}