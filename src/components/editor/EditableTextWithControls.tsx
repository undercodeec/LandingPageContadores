import { EditableText } from './EditableText';
import { EditableElementWrapper } from './EditableElementWrapper';
import { WidgetRenderer } from './WidgetRenderer';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

interface EditableTextWithControlsProps {
  id: string;
  defaultContent: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'a';
  children?: React.ReactNode;
  href?: string;
}

/**
 * EditableText con controles de eliminar y agregar widgets
 */
export function EditableTextWithControls(props: EditableTextWithControlsProps) {
  const { editMode, isElementDeleted } = useTemplateEditor();

  // Si está eliminado, no mostrar nada
  if (isElementDeleted(props.id)) {
    return null;
  }

  return (
    <>
      {/* Renderizar widgets insertados ANTES de este elemento */}
      <WidgetRenderer afterElementId={props.id} />
      
      {/* El elemento de texto con sus controles */}
      {editMode ? (
        <EditableElementWrapper
          elementId={props.id}
          elementType="text"
        >
          <EditableText {...props} />
        </EditableElementWrapper>
      ) : (
        <EditableText {...props} />
      )}
    </>
  );
}