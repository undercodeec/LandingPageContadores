import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { EditableText } from './EditableText';
import { EditableImage } from './EditableImage';
import { Trash2 } from 'lucide-react';

export function CustomWidgets() {
  const { changes, removeWidget, editMode } = useTemplateEditor();

  // En modo edición, siempre renderizar (incluso si no hay widgets) para mantener estructura de drag
  if (changes.widgets.length === 0 && !editMode) return null;

  return (
    <section className="py-16 bg-white">{changes.widgets.length > 0 && (
      <div className="max-w-7xl mx-auto px-4">
        <div className="space-y-8">
          {changes.widgets.map((widget, index) => (
            <div key={widget.id} className="relative group">
              {/* Delete Button (solo en modo edición) */}
              {editMode && (
                <button
                  onClick={() => removeWidget(widget.id)}
                  className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600 z-10"
                  title="Eliminar widget"
                >
                  <Trash2 size={16} />
                </button>
              )}

              {/* Widget Content */}
              {widget.type === 'text' ? (
                <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
                  <EditableText
                    id={`widget-text-${widget.id}`}
                    defaultContent={widget.content}
                    className="text-lg text-gray-700 leading-relaxed"
                    tag="p"
                  />
                </div>
              ) : (
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <EditableImage
                    id={`widget-image-${widget.id}`}
                    defaultUrl={widget.content}
                    alt={`Widget imagen ${index + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )}
    </section>
  );
}