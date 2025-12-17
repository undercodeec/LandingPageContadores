import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { EditableSection } from './EditableSection';
import { ColumnLayoutSelector, ColumnLayout } from './ColumnLayoutSelector';
import { CustomSection } from './CustomSection';

interface Section {
  id: string;
  layout: ColumnLayout;
  type: 'custom';
}

interface ElementorStyleEditorProps {
  children: React.ReactNode;
  sectionId: string;
}

export function ElementorStyleEditor({ children, sectionId }: ElementorStyleEditorProps) {
  const [customSections, setCustomSections] = useState<Section[]>([]);
  const [showLayoutSelector, setShowLayoutSelector] = useState(false);
  const [insertPosition, setInsertPosition] = useState<'above' | 'below' | null>(null);

  const handleAddSectionAbove = () => {
    setInsertPosition('above');
    setShowLayoutSelector(true);
  };

  const handleAddSectionBelow = () => {
    setInsertPosition('below');
    setShowLayoutSelector(true);
  };

  const handleLayoutSelect = (layout: ColumnLayout) => {
    const newSection: Section = {
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      layout,
      type: 'custom'
    };

    if (insertPosition === 'above') {
      setCustomSections(prev => [newSection, ...prev]);
    } else if (insertPosition === 'below') {
      setCustomSections(prev => [...prev, newSection]);
    }

    setShowLayoutSelector(false);
    setInsertPosition(null);
  };

  const handleDeleteSection = (sectionId: string) => {
    setCustomSections(prev => prev.filter(s => s.id !== sectionId));
  };

  return (
    <>
      {/* Secciones personalizadas arriba */}
      {customSections.filter((_, idx) => idx < customSections.length / 2).map(section => (
        <CustomSection
          key={section.id}
          sectionId={section.id}
          layout={section.layout}
          onDelete={() => handleDeleteSection(section.id)}
        />
      ))}

      {/* Sección original con controles */}
      <EditableSection
        sectionId={sectionId}
        onAddSectionAbove={handleAddSectionAbove}
        onAddSectionBelow={handleAddSectionBelow}
      >
        {children}
      </EditableSection>

      {/* Secciones personalizadas abajo */}
      {customSections.filter((_, idx) => idx >= customSections.length / 2).map(section => (
        <CustomSection
          key={section.id}
          sectionId={section.id}
          layout={section.layout}
          onDelete={() => handleDeleteSection(section.id)}
        />
      ))}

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
