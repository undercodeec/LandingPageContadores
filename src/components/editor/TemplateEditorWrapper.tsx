import { ReactNode, useEffect } from 'react';
// TEMPORALMENTE DESHABILITADO: react-dnd causaba conflictos con drag & drop nativo HTML5
// import { DndProvider } from 'react-dnd';
// import { HTML5Backend } from 'react-dnd-html5-backend';
import { TemplateEditorProvider, useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { EditorToolbar } from './EditorToolbar';
import { WidgetPanel } from './WidgetPanel';
import { DebugWidgetPanel } from './DebugWidgetPanel';
import { DragScrollFixer } from './DragScrollFixer';
import { ToolbarDragFix } from './ToolbarDragFix';
import { DragAutoScroll } from './DragAutoScroll';

interface TemplateEditorWrapperProps {
  children: ReactNode;
  templateType?: string;
  templateName?: string;
}

// Componente interno que establece la info de la plantilla
function TemplateInfoSetter({ templateType, templateName }: { templateType?: string; templateName?: string }) {
  const { setTemplateInfo } = useTemplateEditor();
  
  useEffect(() => {
    if (templateType && templateName) {
      setTemplateInfo(templateType, templateName);
    }
  }, [templateType, templateName, setTemplateInfo]);
  
  return null;
}

export function TemplateEditorWrapper({ children, templateType, templateName }: TemplateEditorWrapperProps) {
  return (
    // TEMPORALMENTE SIN DndProvider - Usamos drag & drop HTML5 nativo
    // <DndProvider backend={HTML5Backend}>
      <TemplateEditorProvider>
        {/* Establecer información de la plantilla */}
        <TemplateInfoSetter templateType={templateType} templateName={templateName} />
        
        {/* Editor Toolbar */}
        <EditorToolbar />

        {/* Template Content (con espacio para el toolbar) - Usa resetKey interno */}
        <TemplateContentWrapper>
          {children}
        </TemplateContentWrapper>

        {/* Widget Panel */}
        <WidgetPanel />
        <DebugWidgetPanel />
        
        {/* Auto-scroll cuando arrastras cerca de los bordes */}
        <DragAutoScroll />
        
        {/* Drag Scroll Utilities - Comentados temporalmente para evitar interferencias con drag nativo */}
        {/* <ToolbarDragFix /> */}
        {/* <DragScrollFixer /> */}
      </TemplateEditorProvider>
    // </DndProvider>
  );
}

// Componente interno que usa resetKey para forzar re-render
function TemplateContentWrapper({ children }: { children: ReactNode }) {
  const { resetKey } = useTemplateEditor();
  
  return (
    <div key={resetKey} className="pt-16">
      {children}
    </div>
  );
}