import { ReactNode } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TemplateEditorProvider } from '../../contexts/TemplateEditorContext';
import { EditorToolbar } from './EditorToolbar';
import { WidgetPanel } from './WidgetPanel';
import { DebugWidgetPanel } from './DebugWidgetPanel';
import { DragScrollDebugger } from './DragScrollDebugger';
import { DragScrollFixer } from './DragScrollFixer';
import { ToolbarDragFix } from './ToolbarDragFix';

interface TemplateEditorWrapperProps {
  children: ReactNode;
}

export function TemplateEditorWrapper({ children }: TemplateEditorWrapperProps) {
  return (
    <DndProvider backend={HTML5Backend}>
      <TemplateEditorProvider>
        {/* Editor Toolbar */}
        <EditorToolbar />

        {/* Template Content (con espacio para el toolbar) */}
        <div className="pt-16">
          {children}
        </div>

        {/* Widget Panel */}
        <WidgetPanel />
        <DebugWidgetPanel />
        
        {/* Drag Scroll Utilities */}
        <ToolbarDragFix />
        <DragScrollFixer />
        <DragScrollDebugger />
      </TemplateEditorProvider>
    </DndProvider>
  );
}