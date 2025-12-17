import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { DynamicWidget } from './DynamicWidget';

interface WidgetRendererProps {
  afterElementId: string;
}

/**
 * Renderiza todos los widgets que deben insertarse después de un elemento específico
 */
export function WidgetRenderer({ afterElementId }: WidgetRendererProps) {
  const { changes } = useTemplateEditor();
  
  // Filtrar widgets que deben insertarse después de este elemento
  const widgetsToRender = changes.widgets.filter(w => w.insertAfter === afterElementId);
  
  // Debug: descomentar para ver qué widgets se están renderizando
  // if (widgetsToRender.length > 0) {
  //   console.log(`🎨 WidgetRenderer para "${afterElementId}":`, widgetsToRender);
  // }
  
  if (widgetsToRender.length === 0) {
    return null;
  }

  return (
    <>
      {widgetsToRender.map(widget => (
        <DynamicWidget key={widget.id} widgetId={widget.id} />
      ))}
    </>
  );
}