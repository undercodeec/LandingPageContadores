import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { EditableText } from './EditableText';
import { EditableImage } from './EditableImage';
import { EditableBackgroundVideo } from './EditableBackgroundVideo';
import { useSafeTemplateEditor } from '../../contexts/TemplateEditorContext';
import { DynamicWidget } from './DynamicWidget';

interface WidgetRendererProps {
  afterElementId: string;
}

/**
 * Renderiza todos los widgets que deben insertarse después de un elemento específico
 */
export function WidgetRenderer({ afterElementId }: WidgetRendererProps) {
  const { changes } = useSafeTemplateEditor();
  
  // Filtrar widgets que deben insertarse después de este elemento
  const widgetsToRender = changes.widgets.filter(w => w.insertAfter === afterElementId);
  
  // 🔍 DEBUG ACTIVO
  console.log(`🎨 [WidgetRenderer] afterElementId="${afterElementId}":`, {
    totalWidgets: changes.widgets.length,
    widgetsToRender: widgetsToRender,
    allWidgets: changes.widgets
  });
  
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