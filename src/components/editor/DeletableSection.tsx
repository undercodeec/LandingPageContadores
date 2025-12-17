import { ReactNode, useState } from 'react';
import { Trash2, RotateCcw } from 'lucide-react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

interface DeletableSectionProps {
  sectionId: string;
  children: ReactNode;
  sectionName?: string;
}

export function DeletableSection({ sectionId, children, sectionName }: DeletableSectionProps) {
  const { editMode, deleteSection, restoreSection, isSectionDeleted } = useTemplateEditor();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const isDeleted = isSectionDeleted(sectionId);

  const handleDelete = () => {
    deleteSection(sectionId);
    setShowConfirm(false);
  };

  const handleRestore = () => {
    restoreSection(sectionId);
  };

  // Si la sección está eliminada y NO estamos en modo edición, no mostrarla
  if (isDeleted && !editMode) {
    return null;
  }

  // Si la sección está eliminada y estamos en modo edición, mostrar placeholder
  if (isDeleted && editMode) {
    return (
      <div className="relative bg-gray-100 border-2 border-dashed border-gray-400 py-12">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            ✓ Sección "{sectionName || sectionId}" eliminada
          </p>
          <button
            onClick={handleRestore}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#218089] text-white rounded-lg hover:bg-[#134252] transition-colors"
          >
            <RotateCcw size={16} />
            Restaurar sección
          </button>
        </div>
      </div>
    );
  }

  // Sección normal (no eliminada)
  return (
    <div
      className="relative"
      onMouseEnter={() => editMode && setIsHovered(true)}
      onMouseLeave={() => {
        if (editMode) {
          setIsHovered(false);
          setShowConfirm(false);
        }
      }}
    >
      {/* Overlay en modo edición */}
      {editMode && isHovered && (
        <div className="absolute inset-0 bg-blue-500/10 border-2 border-blue-500 pointer-events-none z-10" />
      )}

      {/* Botón de eliminar */}
      {editMode && isHovered && (
        <div className="absolute top-2 right-2 z-50">
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="flex items-center gap-2 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all shadow-lg pointer-events-auto"
              title={`Eliminar sección ${sectionName || sectionId}`}
            >
              <Trash2 size={16} />
              <span className="text-sm font-medium">Eliminar sección</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-white rounded-lg shadow-xl p-2 pointer-events-auto">
              <span className="text-sm text-gray-700 px-2">¿Confirmar?</span>
              <button
                onClick={handleDelete}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
              >
                Sí
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors text-sm"
              >
                No
              </button>
            </div>
          )}
        </div>
      )}

      {/* Contenido de la sección */}
      {children}
    </div>
  );
}
