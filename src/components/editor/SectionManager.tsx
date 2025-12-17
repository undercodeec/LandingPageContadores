import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ColumnLayoutSelector, ColumnLayout } from './ColumnLayoutSelector';
import { CustomSection } from './CustomSection';

interface Section {
  id: string;
  layout: ColumnLayout;
}

export function SectionManager() {
  const [sections, setSections] = useState<Section[]>([]);
  const [showLayoutSelector, setShowLayoutSelector] = useState(false);
  const [insertPosition, setInsertPosition] = useState<number | null>(null);

  const handleAddSection = (position: number) => {
    setInsertPosition(position);
    setShowLayoutSelector(true);
  };

  const handleLayoutSelect = (layout: ColumnLayout) => {
    if (insertPosition === null) return;

    const newSection: Section = {
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      layout
    };

    setSections(prev => {
      const newSections = [...prev];
      newSections.splice(insertPosition, 0, newSection);
      return newSections;
    });

    setShowLayoutSelector(false);
    setInsertPosition(null);
  };

  const handleDeleteSection = (sectionId: string) => {
    setSections(prev => prev.filter(s => s.id !== sectionId));
  };

  return (
    <>
      {/* Secciones personalizadas */}
      <div className="space-y-4">
        {sections.map((section, index) => (
          <div key={section.id}>
            <CustomSection
              sectionId={section.id}
              layout={section.layout}
              onDelete={() => handleDeleteSection(section.id)}
            />
          </div>
        ))}
      </div>

      {/* Modal de selección de layout */}
      <AnimatePresence>
        {showLayoutSelector && (
          <ColumnLayoutSelector
            onSelect={handleLayoutSelect}
            onClose={() => {
              setShowLayoutSelector(false);
              setInsertPosition(null);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// Exportar helper para que otros componentes puedan usarlo
export function useSectionManager() {
  return {
    SectionManagerComponent: SectionManager
  };
}
