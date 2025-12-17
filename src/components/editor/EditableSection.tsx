import { useState, useRef } from 'react';
import { Plus } from 'lucide-react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { motion, AnimatePresence } from 'motion/react';

interface EditableSectionProps {
  sectionId: string;
  children: React.ReactNode;
  className?: string;
  onAddSectionAbove?: () => void;
  onAddSectionBelow?: () => void;
}

export function EditableSection({ 
  sectionId, 
  children, 
  className = '',
  onAddSectionAbove,
  onAddSectionBelow 
}: EditableSectionProps) {
  const { editMode } = useTemplateEditor();
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  if (!editMode) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={sectionRef}
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Overlay cuando se hace hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 border-2 border-purple-500 pointer-events-none z-[20]"
            style={{ borderStyle: 'dashed' }}
          />
        )}
      </AnimatePresence>

      {/* Botón "+" Arriba */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-[25]"
          >
            <button
              onClick={onAddSectionAbove}
              className="w-10 h-10 bg-purple-500 hover:bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
              title="Agregar sección arriba"
            >
              <Plus size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contenido de la sección */}
      <div className="relative z-[10]">
        {children}
      </div>

      {/* Botón "+" Abajo */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 z-[25]"
          >
            <button
              onClick={onAddSectionBelow}
              className="w-10 h-10 bg-purple-500 hover:bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
              title="Agregar sección abajo"
            >
              <Plus size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
