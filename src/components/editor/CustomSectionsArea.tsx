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
  const { editMode, changes, addSection, removeSection, reorderSections } = useTemplateEditor();
  const [showLayoutSelector, setShowLayoutSelector] = useState(false);

  // Usar las secciones del contexto en lugar de estado local
  const sections = changes.sections;

  const handleAddSection = () => {
    setShowLayoutSelector(true);
  };

  const handleLayoutSelect = (layout: ColumnLayout) => {
    // Usar addSection del contexto para que se detecte el cambio
    addSection({
      layout,
      position: sections.length // Posición al final
    });
    setShowLayoutSelector(false);
  };

  const handleDeleteSection = (sectionId: string) => {
    // Usar removeSection del contexto para que se detecte el cambio
    removeSection(sectionId);
  };

  const moveSection = useCallback((dragIndex: number, hoverIndex: number) => {
    // Usar reorderSections del contexto para persistir el cambio
    reorderSections(dragIndex, hoverIndex);
  }, [reorderSections]);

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
                className="mt-16 first:mt-4"
              >
                <DraggableSection
                  id={section.id}
                  index={index}
                  onMove={moveSection}
                  sectionName={`Sección Personalizada ${index + 1}`}
                  dragType="custom-section"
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