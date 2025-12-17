import { useState, useRef, useEffect } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Edit2, Check, X, Type, Palette, AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';
import { EditableElementWrapper } from './EditableElementWrapper';

interface EditableTextProps {
  id: string;
  defaultContent: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'a';
  children?: React.ReactNode;
  href?: string; // Para los enlaces
  enableWrapper?: boolean; // Nueva prop para habilitar/deshabilitar el wrapper
}

export function EditableText({ 
  id, 
  defaultContent, 
  className = '', 
  tag: Tag = 'div',
  children,
  href,
  enableWrapper = true // Por defecto habilitado
}: EditableTextProps) {
  const { editMode, getTextContent, updateText, getTextStyle, updateTextStyle, isElementDeleted } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [showStylePanel, setShowStylePanel] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const content = getTextContent(id, defaultContent);
  const textStyle = getTextStyle(id);

  // Calcular estilos inline basados en textStyle
  const inlineStyles: React.CSSProperties = {
    fontSize: textStyle.fontSize,
    color: textStyle.color,
    fontWeight: textStyle.fontWeight,
    textAlign: textStyle.textAlign,
  };

  const handleStartEdit = () => {
    if (!editMode) return;
    setIsEditing(true);
    
    // Establecer el contenido inicial en el DOM directamente
    setTimeout(() => {
      if (contentRef.current) {
        contentRef.current.textContent = content;
        contentRef.current.focus();
        
        // Colocar el cursor al final
        const range = document.createRange();
        const sel = window.getSelection();
        const textNode = contentRef.current.firstChild || contentRef.current;
        
        if (textNode.nodeType === Node.TEXT_NODE) {
          const length = textNode.textContent?.length || 0;
          range.setStart(textNode, length);
          range.setEnd(textNode, length);
        } else {
          range.selectNodeContents(contentRef.current);
          range.collapse(false);
        }
        
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }, 0);
  };

  const handleSave = () => {
    // Leer el contenido directamente del DOM
    const newContent = contentRef.current?.textContent || '';
    updateText(id, newContent);
    setIsEditing(false);
    setShowStylePanel(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setShowStylePanel(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && Tag !== 'p' && Tag !== 'div') {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Evitar que el click llegue al EditableColor padre
    if (editMode) {
      e.preventDefault(); // Prevenir comportamiento por defecto (como links)
    }
    handleStartEdit();
  };

  const toggleStylePanel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowStylePanel(!showStylePanel);
  };

  if (!editMode) {
    // En modo no-edición, renderizar normalmente con href si es un enlace
    const props = Tag === 'a' && href ? { href } : {};
    return <Tag className={className} style={inlineStyles} {...props}>{children || content}</Tag>;
  }

  return (
    <div 
      className="relative group" 
      onClick={(e) => {
        e.stopPropagation();
        if (editMode) {
          e.preventDefault();
        }
      }}
    >
      {/* Editable Content */}
      {!isEditing ? (
        <Tag
          className={`${className} ${editMode ? 'cursor-pointer' : ''} hover:ring-2 hover:ring-blue-300 hover:ring-offset-1 transition-all`}
          style={inlineStyles}
          // En modo edición, NO renderizar href para evitar navegación
          {...(Tag === 'a' ? {} : {})}
          onClick={handleClick}
          onMouseDown={(e) => {
            if (editMode) {
              e.stopPropagation();
              e.preventDefault();
            }
          }}
          onDoubleClick={(e) => {
            if (editMode) {
              e.stopPropagation();
              e.preventDefault();
            }
          }}
        >
          {children || content}
        </Tag>
      ) : (
        <Tag
          ref={contentRef}
          className={`${className} ring-2 ring-blue-500 ring-offset-2 transition-all outline-none`}
          style={inlineStyles}
          contentEditable={true}
          suppressContentEditableWarning
          onKeyDown={handleKeyDown}
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
          onMouseDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
          onDoubleClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
        />
      )}

      {/* Edit Indicator */}
      {editMode && !isEditing && (
        <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
          <span
            onClick={toggleStylePanel}
            onMouseDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-colors cursor-pointer"
            title="Estilos de texto"
          >
            <Palette size={12} />
          </span>
          <span
            onClick={handleClick}
            onMouseDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors cursor-pointer"
            title="Editar texto"
          >
            <Edit2 size={12} />
          </span>
        </div>
      )}

      {/* Style Panel */}
      {showStylePanel && (
        <div className="absolute -top-2 right-0 bg-white shadow-2xl rounded-lg p-4 border border-gray-200 z-[9999] min-w-[280px]">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <Palette size={16} className="text-purple-500" />
              Estilos de Texto
            </h4>
            <button
              onClick={toggleStylePanel}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-3">
            {/* Font Size */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Tamaño
              </label>
              <select
                value={textStyle.fontSize || ''}
                onChange={(e) => updateTextStyle(id, { fontSize: e.target.value || undefined })}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Por defecto</option>
                <option value="12px">12px - Muy pequeño</option>
                <option value="14px">14px - Pequeño</option>
                <option value="16px">16px - Normal</option>
                <option value="18px">18px - Mediano</option>
                <option value="20px">20px - Grande</option>
                <option value="24px">24px - Muy grande</option>
                <option value="28px">28px - Extra grande</option>
                <option value="32px">32px - Título</option>
                <option value="36px">36px - Título grande</option>
                <option value="48px">48px - Hero</option>
              </select>
            </div>

            {/* Font Weight */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Grosor
              </label>
              <select
                value={textStyle.fontWeight || ''}
                onChange={(e) => updateTextStyle(id, { fontWeight: e.target.value || undefined })}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Por defecto</option>
                <option value="300">Ligero (300)</option>
                <option value="400">Normal (400)</option>
                <option value="500">Medio (500)</option>
                <option value="600">Semi-negrita (600)</option>
                <option value="700">Negrita (700)</option>
                <option value="800">Extra negrita (800)</option>
                <option value="900">Negro (900)</option>
              </select>
            </div>

            {/* Text Color */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={textStyle.color || '#000000'}
                  onChange={(e) => updateTextStyle(id, { color: e.target.value })}
                  className="w-12 h-9 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={textStyle.color || ''}
                  onChange={(e) => updateTextStyle(id, { color: e.target.value || undefined })}
                  placeholder="#000000"
                  className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Text Align */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Alineación
              </label>
              <div className="flex gap-1">
                <button
                  onClick={() => updateTextStyle(id, { textAlign: 'left' })}
                  className={`flex-1 px-2 py-1.5 border rounded transition-colors ${
                    textStyle.textAlign === 'left' || !textStyle.textAlign
                      ? 'bg-purple-500 text-white border-purple-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                  title="Izquierda"
                >
                  <AlignLeft size={16} className="mx-auto" />
                </button>
                <button
                  onClick={() => updateTextStyle(id, { textAlign: 'center' })}
                  className={`flex-1 px-2 py-1.5 border rounded transition-colors ${
                    textStyle.textAlign === 'center'
                      ? 'bg-purple-500 text-white border-purple-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                  title="Centro"
                >
                  <AlignCenter size={16} className="mx-auto" />
                </button>
                <button
                  onClick={() => updateTextStyle(id, { textAlign: 'right' })}
                  className={`flex-1 px-2 py-1.5 border rounded transition-colors ${
                    textStyle.textAlign === 'right'
                      ? 'bg-purple-500 text-white border-purple-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                  title="Derecha"
                >
                  <AlignRight size={16} className="mx-auto" />
                </button>
                <button
                  onClick={() => updateTextStyle(id, { textAlign: 'justify' })}
                  className={`flex-1 px-2 py-1.5 border rounded transition-colors ${
                    textStyle.textAlign === 'justify'
                      ? 'bg-purple-500 text-white border-purple-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                  title="Justificado"
                >
                  <AlignJustify size={16} className="mx-auto" />
                </button>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={() => {
                updateTextStyle(id, { 
                  fontSize: undefined, 
                  color: undefined, 
                  fontWeight: undefined, 
                  textAlign: undefined 
                });
              }}
              className="w-full px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              Restaurar estilos
            </button>
          </div>
        </div>
      )}

      {/* Edit Controls */}
      {isEditing && (
        <div className="absolute -bottom-10 left-0 flex gap-2 bg-white shadow-lg rounded-lg p-1 border border-gray-200 z-10">
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors flex items-center gap-1 text-sm"
            title="Guardar (Enter)"
          >
            <Check size={14} />
            Guardar
          </button>
          <button
            onClick={handleCancel}
            className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors flex items-center gap-1 text-sm"
            title="Cancelar (Esc)"
          >
            <X size={14} />
            Cancelar
          </button>
        </div>
      )}
    </div>
  );
}