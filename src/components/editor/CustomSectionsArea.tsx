import { useState, useCallback } from 'react';
import { Plus, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { ColumnLayoutSelector, ColumnLayout } from './ColumnLayoutSelector';
import { CustomSection } from './CustomSection';
import { DraggableSection } from './DraggableSection';

interface Section {
  id: string;
  layout: ColumnLayout;
}

export function CustomSectionsArea() {
  const { editMode } = useTemplateEditor();
  const [sections, setSections] = useState<Section[]>([]);
  const [showLayoutSelector, setShowLayoutSelector] = useState(false);

  const handleAddSection = () => {
    setShowLayoutSelector(true);
  };

  const handleLayoutSelect = (layout: ColumnLayout) => {
    const newSection: Section = {
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      layout
    };

    setSections(prev => [...prev, newSection]);
    setShowLayoutSelector(false);
  };

  const handleDeleteSection = (sectionId: string) => {
    setSections(prev => prev.filter(s => s.id !== sectionId));
  };

  const moveSection = useCallback((dragIndex: number, hoverIndex: number) => {
    setSections((prevSections) => {
      // Validar que los índices sean válidos
      if (dragIndex < 0 || dragIndex >= prevSections.length || 
          hoverIndex < 0 || hoverIndex >= prevSections.length) {
        return prevSections;
      }
      
      const newSections = [...prevSections];
      const [movedSection] = newSections.splice(dragIndex, 1);
      
      // Validar que la sección movida exista
      if (!movedSection) {
        return prevSections;
      }
      
      newSections.splice(hoverIndex, 0, movedSection);
      return newSections;
    });
  }, []);

  // En modo edición, siempre renderizar (incluso si no hay secciones) para mantener estructura de drag
  if (!editMode && sections.length === 0) return null;

  return (
    <div className="py-8">
      {/* Botón para agregar sección (solo en modo edición) */}
      {editMode && (
        <div className="max-w-7xl mx-auto px-4">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleAddSection}
            className="w-full py-8 border-4 border-dashed border-purple-300 hover:border-purple-500 bg-purple-50/50 hover:bg-purple-100/50 rounded-xl transition-all group flex flex-col items-center justify-center gap-3"
          >
            <div className="w-16 h-16 bg-purple-500 group-hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors shadow-lg">
              <Plus size={32} className="text-white" />
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-purple-700 group-hover:text-purple-900">
                Agregar Sección Personalizada
              </p>
              <p className="text-sm text-purple-600 mt-1">
                Haz clic para seleccionar una estructura de columnas tipo Elementor
              </p>
            </div>
          </motion.button>
        </div>
      )}

      {/* Secciones personalizadas */}
      <div className="max-w-7xl mx-auto px-4 space-y-4 mt-4">
        <AnimatePresence>
          {sections.map((section, index) => {
            // Validar que la sección exista
            if (!section || !section.id) return null;
            
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <DraggableSection
                  id={section.id}
                  index={index}
                  onMove={moveSection}
                  sectionName={`Sección Personalizada ${index + 1}`}
                >
                  <CustomSection
                    sectionId={section.id}
                    layout={section.layout}
                    onDelete={() => handleDeleteSection(section.id)}
                  />
                </DraggableSection>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Información útil cuando no hay secciones */}
      {editMode && sections.length === 0 && (
        <div className="max-w-7xl mx-auto px-4 mt-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <LayoutGrid className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-blue-900 mb-2">💡 Sistema de Edición Tipo Elementor</h3>
                <p className="text-blue-800 text-sm mb-2">
                  Puedes agregar secciones personalizadas con diferentes estructuras de columnas:
                </p>
                <ul className="text-blue-700 text-sm space-y-1 list-disc list-inside">
                  <li>Selecciona estructura de columnas (1, 2, 3 o 4 columnas)</li>
                  <li>Agrega texto, imágenes o videos en cada columna</li>
                  <li>Edita el contenido directamente con doble clic</li>
                  <li>Elimina secciones cuando ya no las necesites</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de selección de layout */}
      <AnimatePresence>
        {showLayoutSelector && (
          <ColumnLayoutSelector
            onSelect={handleLayoutSelect}
            onClose={() => setShowLayoutSelector(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}