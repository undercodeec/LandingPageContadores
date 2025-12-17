import { EditableImage } from './EditableImage';
import { EditableElementWrapper } from './EditableElementWrapper';
import { WidgetRenderer } from './WidgetRenderer';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

interface EditableImageWithControlsProps {
  id: string;
  defaultUrl: string;
  alt: string;
  className?: string;
}

/**
 * EditableImage con controles de eliminar y agregar widgets
 */
export function EditableImageWithControls(props: EditableImageWithControlsProps) {
  const { editMode, isElementDeleted } = useTemplateEditor();

  // Si está eliminado, no mostrar nada
  if (isElementDeleted(props.id)) {
    return null;
  }

  return (
    <>
      {/* Renderizar widgets insertados ANTES de este elemento */}
      <WidgetRenderer afterElementId={props.id} />
      
      {/* La imagen con sus controles */}
      {editMode ? (
        <EditableElementWrapper
          elementId={props.id}
          elementType="image"
        >
          <EditableImage {...props} />
        </EditableElementWrapper>
      ) : (
        <EditableImage {...props} />
      )}
    </>
  );
}