import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { EditableText } from './EditableText';
import { EditableImage } from './EditableImage';
import { EditableVideo } from './EditableVideo'; // 🆕 Nuevo import
import { EditableButton } from './EditableButton';
import { EditableElementWrapper } from './EditableElementWrapper';

interface DynamicWidgetProps {
  widgetId: string;
}

/**
 * Renderiza un widget dinámico basado en su tipo
 */
export function DynamicWidget({ widgetId }: DynamicWidgetProps) {
  const { changes, isElementDeleted, editMode } = useTemplateEditor();
  
  // Buscar el widget en los cambios
  const widget = changes.widgets.find(w => w.id === widgetId);
  
  console.log(`🎨 DynamicWidget renderizando:`, { widgetId, widget, deleted: isElementDeleted(widgetId) });
  
  // Si no existe o está eliminado, no renderizar nada
  if (!widget || isElementDeleted(widgetId)) {
    console.log(`⚠️ Widget no renderizado:`, { exists: !!widget, deleted: isElementDeleted(widgetId) });
    return null;
  }

  // Renderizar según el tipo de widget
  switch (widget.type) {
    case 'text':
      return (
        <div className="my-4">
          {editMode ? (
            <EditableElementWrapper
              elementId={widgetId}
              elementType="text"
            >
              <EditableText
                id={widgetId}
                defaultContent={widget.content || 'Nuevo texto - Haz doble clic para editar'}
                className="text-base"
                tag="p"
              />
            </EditableElementWrapper>
          ) : (
            <EditableText
              id={widgetId}
              defaultContent={widget.content || 'Nuevo texto - Haz doble clic para editar'}
              className="text-base"
              tag="p"
            />
          )}
        </div>
      );

    case 'image':
      return (
        <div className="my-4">
          {editMode ? (
            <EditableElementWrapper
              elementId={widgetId}
              elementType="image"
            >
              <EditableImage
                id={widgetId}
                defaultUrl={widget.url || 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800'}
                alt="Widget de imagen"
                className="w-full max-w-md mx-auto rounded-lg"
              />
            </EditableElementWrapper>
          ) : (
            <EditableImage
              id={widgetId}
              defaultUrl={widget.url || 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800'}
              alt="Widget de imagen"
              className="w-full max-w-md mx-auto rounded-lg"
            />
          )}
        </div>
      );

    case 'video':
      return (
        <div className="my-4">
          {editMode ? (
            <EditableElementWrapper
              elementId={widgetId}
              elementType="image"
            >
              <EditableVideo
                id={widgetId}
                defaultUrl={widget.url || 'https://www.youtube.com/embed/dQw4w9WgXcQ'}
                className="w-full max-w-2xl mx-auto"
              />
            </EditableElementWrapper>
          ) : (
            <EditableVideo
              id={widgetId}
              defaultUrl={widget.url || 'https://www.youtube.com/embed/dQw4w9WgXcQ'}
              className="w-full max-w-2xl mx-auto"
            />
          )}
        </div>
      );

    case 'button':
      const buttonStyle = {
        backgroundColor: widget.buttonColor || '#218089',
        borderRadius: '8px'
      };

      return (
        <div className="my-4 flex justify-center">
          {editMode ? (
            <div className="relative inline-block group">
              <EditableElementWrapper
                elementId={widgetId}
                elementType="button"
              >
                <EditableButton
                  id={widgetId}
                  defaultColor={widget.buttonColor || '#218089'}
                  defaultBorderRadius="8px"
                  defaultAction={widget.buttonAction}
                  className="px-6 py-3 text-white font-semibold"
                >
                  <EditableText
                    id={`${widgetId}-text`}
                    defaultContent={widget.content || 'Nuevo Botón'}
                    tag="span"
                  />
                </EditableButton>
              </EditableElementWrapper>
            </div>
          ) : (
            <EditableButton
              id={widgetId}
              defaultColor={widget.buttonColor || '#218089'}
              defaultBorderRadius="8px"
              defaultAction={widget.buttonAction}
              className="px-6 py-3 text-white font-semibold"
            >
              <EditableText
                id={`${widgetId}-text`}
                defaultContent={widget.content || 'Nuevo Botón'}
                tag="span"
              />
            </EditableButton>
          )}
        </div>
      );

    default:
      return null;
  }
}