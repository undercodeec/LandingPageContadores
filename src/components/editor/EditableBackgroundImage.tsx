import { EditableImage } from './EditableImage';
import { EditableElementWrapper } from './EditableElementWrapper';
import { WidgetRenderer } from './WidgetRenderer';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

interface EditableBackgroundImageProps {
  id: string;
  defaultUrl: string;
  alt: string;
  className?: string;
}

/**
 * Componente especial para imágenes de fondo (Hero)
 * Mantiene object-cover y NO es redimensionable
 */
export function EditableBackgroundImage(props: EditableBackgroundImageProps) {
  const { editMode, isElementDeleted } = useTemplateEditor();

  // Si está eliminado, no mostrar nada
  if (isElementDeleted(props.id)) {
    return null;
  }

  return (
    <>
      {/* Renderizar widgets insertados ANTES de este elemento */}
      <WidgetRenderer afterElementId={props.id} />
      
      {/* La imagen de fondo sin controles de redimensionamiento */}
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
