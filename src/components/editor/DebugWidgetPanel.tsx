import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

/**
 * Panel de debugging temporal para ver el estado de los widgets
 */
export function DebugWidgetPanel() {
  const { changes } = useTemplateEditor();

  // Panel desactivado
  return null;
}