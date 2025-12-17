import { EditableButton } from './EditableButton';
import { EditableElementWrapper } from './EditableElementWrapper';
import { WidgetRenderer } from './WidgetRenderer';
import { useTemplateEditor, ButtonAction } from '../../contexts/TemplateEditorContext';
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface EditableButtonWithControlsProps {
  id: string;
  defaultColor: string;
  defaultBorderRadius?: string;
  defaultAction?: ButtonAction;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  panelPosition?: 'left' | 'right';
}

/**
 * EditableButton con controles de eliminar y agregar widgets
 */
export function EditableButtonWithControls(props: EditableButtonWithControlsProps) {
  const { editMode, isElementDeleted, addWidget, deleteElement } = useTemplateEditor();
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Si está eliminado, no mostrar nada
  if (isElementDeleted(props.id)) {
    return null;
  }

  const handleAddButton = () => {
    // Agregar un nuevo botón directamente
    addWidget({
      type: 'button',
      content: 'Nuevo Botón',
      insertAfter: props.id,
      buttonColor: props.defaultColor,
      buttonAction: props.defaultAction
    });
  };

  const handleDelete = () => {
    deleteElement(props.id);
    setShowDeleteConfirm(false);
  };

  return (
    <>
      {/* Renderizar widgets insertados ANTES de este elemento */}
      <WidgetRenderer afterElementId={props.id} />
      
      {/* El botón con controles especiales */}
      {editMode ? (
        <div
          className="relative inline-block group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setShowDeleteConfirm(false);
          }}
        >
          {/* Barra de herramientas personalizada para botones */}
          {isHovered && (
            <div className="absolute -top-10 left-0 right-0 flex items-center justify-center z-50 pointer-events-none">
              <div className="flex items-center gap-2 bg-white rounded-lg shadow-xl border border-gray-200 p-1 pointer-events-auto">
                {/* Botón Agregar Botón */}
                <button
                  onClick={handleAddButton}
                  className="flex items-center gap-1 px-3 py-1.5 bg-[#218089] text-white rounded hover:bg-[#134252] transition-colors text-sm"
                  title="Agregar otro botón arriba"
                >
                  <Plus size={14} />
                  <span>Agregar Botón</span>
                </button>

                {/* Separador */}
                <div className="w-px h-6 bg-gray-300"></div>

                {/* Botón Eliminar */}
                {!showDeleteConfirm ? (
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
                    title="Eliminar botón"
                  >
                    <span>Eliminar</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-600 px-2">¿Confirmar?</span>
                    <button
                      onClick={handleDelete}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-xs"
                    >
                      Sí
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="px-2 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors text-xs"
                    >
                      No
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Borde visual cuando está en hover */}
          {isHovered && (
            <div className="absolute inset-0 border-2 border-dashed border-purple-400 pointer-events-none rounded"></div>
          )}

          <EditableButton {...props} />
        </div>
      ) : (
        <EditableButton {...props} />
      )}
    </>
  );
}