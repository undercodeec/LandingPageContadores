import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { useSafeTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Edit2, Check, X, Type, Palette, AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';
import { EditableElementWrapper } from './EditableElementWrapper';
import { WidgetRenderer } from './WidgetRenderer';

interface EditableTextProps {
  id: string;
  defaultContent: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'a';
  children?: React.ReactNode;
  href?: string; // Para los enlaces
  enableWrapper?: boolean; // Nueva prop para habilitar/deshabilitar el wrapper
  hideStyleIcon?: boolean; // 🆕 Nueva prop para ocultar el icono de paleta de estilos
}

export function EditableText({ 
  id, 
  defaultContent, 
  className = '', 
  tag: Tag = 'div',
  children,
  href,
  enableWrapper = false, // Por defecto deshabilitado para evitar anidamiento inválido de HTML
  hideStyleIcon = false // 🆕 Por defecto mostrar el icono
}: EditableTextProps) {
  const { editMode, getTextContent, updateText, getTextStyle, updateTextStyle, isElementDeleted } = useSafeTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [showStylePanel, setShowStylePanel] = useState(false);
  const [isHovered, setIsHovered] = useState(false); // 🆕 Estado para detectar hover manualmente
  
  // Estados para posicionamiento y arrastre del panel
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false); // Nuevo estado
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null); // 🆕 Para evitar parpadeo

  const content = getTextContent(id, defaultContent);
  const textStyle = getTextStyle(id);

  // Calcular estilos inline basados en textStyle
  const inlineStyles: React.CSSProperties = {
    fontSize: textStyle?.fontSize,
    color: textStyle?.color,
    fontWeight: textStyle?.fontWeight,
    textAlign: textStyle?.textAlign,
  };

  // Calcular posición inicial del panel
  useEffect(() => {
    if (showStylePanel && containerRef.current) {
      setIsPositioned(false); // Reset al abrir
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      
      const panelWidth = 320;
      const panelHeight = 500; // Altura estimada del panel
      
      // Intentar posicionar a la derecha del elemento
      let initialX = rect.right + 12;
      let initialY = rect.top;
      
      // Si se sale por la derecha, posicionar a la izquierda
      if (initialX + panelWidth > viewportWidth) {
        initialX = rect.left - panelWidth - 12;
      }
      
      // Si aún se sale por la izquierda, centrar horizontalmente
      if (initialX < 10) {
        initialX = (viewportWidth - panelWidth) / 2;
      }
      
      // Ajustar verticalmente si se sale de la pantalla
      if (initialY + panelHeight > viewportHeight) {
        initialY = viewportHeight - panelHeight - 20;
      }
      
      // Asegurar que no se salga por arriba
      if (initialY < 10) {
        initialY = 10;
      }
      
      setPosition({ x: initialX, y: initialY });
      
      // Marcar como posicionado después de calcular
      setTimeout(() => setIsPositioned(true), 0);
    }
  }, [showStylePanel]);

  // Cerrar panel al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDragging) return;
      if (panelRef.current && !panelRef.current.contains(event.target as Node) &&
          containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowStylePanel(false);
      }
    };

    if (showStylePanel) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showStylePanel, isDragging]);

  const handleStartEdit = () => {
    if (!editMode) return;
    setIsEditing(true);
    
    // Establecer el contenido inicial en el DOM directamente
    setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.textContent = content;
        containerRef.current.focus();
        
        // Colocar el cursor al final
        const range = document.createRange();
        const sel = window.getSelection();
        const textNode = containerRef.current.firstChild || containerRef.current;
        
        if (textNode.nodeType === Node.TEXT_NODE) {
          const length = textNode.textContent?.length || 0;
          range.setStart(textNode, length);
          range.setEnd(textNode, length);
        } else {
          range.selectNodeContents(containerRef.current);
          range.collapse(false);
        }
        
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }, 0);
  };

  const handleSave = () => {
    // Leer el contenido directamente del DOM
    const newContent = containerRef.current?.textContent || '';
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

  const toggleStylePanel = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setShowStylePanel(!showStylePanel);
  };

  // Manejo del arrastre
  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (panelRef.current) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleDragMove = (e: MouseEvent) => {
    if (isDragging) {
      e.preventDefault();
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      
      setPosition({ x: newX, y: newY });
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Agregar/remover event listeners para arrastre
  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';
      
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
      
      return () => {
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', handleDragMove);
        document.removeEventListener('mouseup', handleDragEnd);
      };
    }
  }, [isDragging, dragOffset, position]);

  // 🆕 Funciones para manejar hover con delay
  const handleMouseEnter = () => {
    // Cancelar cualquier timeout pendiente
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    // Agregar un pequeño delay antes de ocultar
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 150); // 150ms de delay
  };

  // Limpiar timeout al desmontar
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      // Limpiar estados al desmontar para evitar errores de portals
      setIsEditing(false);
      setShowStylePanel(false);
      setIsHovered(false);
    };
  }, []);

  if (!editMode) {
    // En modo no-edición, renderizar normalmente con href si es un enlace
    const props = Tag === 'a' && href ? { href } : {}; 
    return <Tag className={className} style={inlineStyles} {...props}>{children || content}</Tag>;
  }

  // Contenido del texto - NO usar wrapper div si el Tag ya es un elemento block
  const isInlineTag = Tag === 'span' || Tag === 'a';
  
  const textContent = isInlineTag ? (
    <Tag
      ref={containerRef as any}
      className={`${className} ${editMode && !isEditing ? 'cursor-pointer hover:ring-2 hover:ring-blue-300 hover:ring-offset-1 transition-all' : ''} ${isEditing ? 'ring-2 ring-blue-500 ring-offset-2 transition-all outline-none' : ''} relative`}
      style={inlineStyles}
      contentEditable={isEditing}
      suppressContentEditableWarning
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={isEditing ? handleKeyDown : undefined}
      onClick={(e) => {
        e.stopPropagation();
        if (editMode) {
          e.preventDefault();
        }
        if (!isEditing) handleClick(e);
      }}
      onMouseDown={(e) => {
        if (editMode) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      {children || content}
    </Tag>
  ) : (
    // Para elementos block (p, h1, h2, etc.) NO usar wrapper, renderizar directamente
    <Tag
      ref={containerRef as any}
      className={`${className} ${editMode ? 'cursor-pointer' : ''} hover:ring-2 hover:ring-blue-300 hover:ring-offset-1 transition-all relative`}
      style={inlineStyles}
      contentEditable={isEditing}
      suppressContentEditableWarning
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={isEditing ? handleKeyDown : undefined}
      onClick={(e) => {
        e.stopPropagation();
        if (editMode) {
          e.preventDefault();
        }
        if (!isEditing) handleClick(e);
      }}
      onMouseDown={(e) => {
        if (editMode) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      {children || content}
    </Tag>
  );

  // Controles de edición para elementos block - usando portal para evitar HTML inválido
  const blockControls = !isInlineTag && editMode && containerRef.current && isHovered && containerRef.current.isConnected && (
    <>
      {/* Edit Indicator */}
      {!isEditing && createPortal(
        <div 
          className="fixed transition-opacity flex gap-1 z-[60] pointer-events-auto"
          style={{
            top: `${containerRef.current.getBoundingClientRect().top - 8}px`,
            left: `${containerRef.current.getBoundingClientRect().left - 8}px`,
            opacity: isHovered ? 1 : 0
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {!hideStyleIcon && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                toggleStylePanel();
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
              className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-colors cursor-pointer"
              title="Estilos de texto"
            >
              <Palette size={12} />
            </span>
          )}
          <span
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              handleClick(e);
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors cursor-pointer"
            title="Editar texto"
          >
            <Edit2 size={12} />
          </span>
        </div>,
        document.body
      )}

      {/* Edit Controls */}
      {isEditing && createPortal(
        <div 
          className="fixed flex gap-2 bg-white shadow-lg rounded-lg p-1 border border-gray-200 z-[60]"
          style={{
            top: `${containerRef.current.getBoundingClientRect().bottom + 10}px`,
            left: `${containerRef.current.getBoundingClientRect().left}px`,
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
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
        </div>,
        document.body
      )}
    </>
  );

  // Controles de edición para elementos inline - usando portal también
  const inlineControls = isInlineTag && editMode && containerRef.current && isHovered && containerRef.current.isConnected && (
    <>
      {/* Edit Indicator */}
      {!isEditing && createPortal(
        <div 
          className="fixed transition-opacity flex gap-1 z-[60] pointer-events-auto"
          style={{
            top: `${containerRef.current.getBoundingClientRect().top - 8}px`,
            left: `${containerRef.current.getBoundingClientRect().left - 8}px`,
            opacity: isHovered ? 1 : 0
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {!hideStyleIcon && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                toggleStylePanel();
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
              className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-colors cursor-pointer"
              title="Estilos de texto"
            >
              <Palette size={12} />
            </span>
          )}
          <span
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              handleClick(e);
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
            }}
            className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors cursor-pointer"
            title="Editar texto"
          >
            <Edit2 size={12} />
          </span>
        </div>,
        document.body
      )}

      {/* Edit Controls */}
      {isEditing && createPortal(
        <div 
          className="fixed flex gap-2 bg-white shadow-lg rounded-lg p-1 border border-gray-200 z-[60]"
          style={{
            top: `${containerRef.current.getBoundingClientRect().bottom + 10}px`,
            left: `${containerRef.current.getBoundingClientRect().left}px`,
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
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
        </div>,
        document.body
      )}
    </>
  );

  // Style Panel con Portal - moverlo fuera para que funcione en ambos casos
  const stylePanel = showStylePanel && createPortal(
    <div 
      ref={panelRef}
      className="fixed bg-white shadow-2xl rounded-lg border border-gray-200 z-[99999] min-w-[320px] max-h-[80vh] overflow-y-auto transition-opacity duration-200"
      onClick={(e) => e.stopPropagation()}
      style={{ 
        left: `${position.x}px`, 
        top: `${position.y}px`,
        cursor: isDragging ? 'grabbing' : 'default',
        opacity: isPositioned ? 1 : 0
      }}
    >
      {/* Título arrastrable */}
      <div 
        className="flex items-center justify-between p-4 pb-2 border-b border-gray-200 cursor-grab active:cursor-grabbing select-none bg-gradient-to-r from-purple-50 to-purple-100 rounded-t-lg"
        onMouseDown={handleDragStart}
      >
        <h4 className="font-semibold text-gray-900 flex items-center gap-2">
          <Palette size={16} className="text-purple-500" />
          Estilos de Texto
        </h4>
        <button
          onClick={toggleStylePanel}
          className="text-gray-400 hover:text-gray-600"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-4 space-y-3">
        {/* Font Size */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Tamaño
          </label>
          <div className="flex gap-2">
            {/* Selector predefinido */}
            <select
              value={textStyle?.fontSize || ''}
              onChange={(e) => updateTextStyle(id, { fontSize: e.target.value || undefined })}
              className="flex-1 px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
            
            {/* Input manual de píxeles */}
            <div className="relative w-24">
              <input
                type="number"
                min="8"
                max="200"
                placeholder="px"
                value={textStyle?.fontSize ? parseInt(textStyle.fontSize) : ''}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === '') {
                    updateTextStyle(id, { fontSize: undefined });
                  } else {
                    const px = Math.max(8, Math.min(200, parseInt(value) || 16));
                    updateTextStyle(id, { fontSize: `${px}px` });
                  }
                }}
                className="w-full px-2 py-1.5 pr-7 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">
                px
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Usa el selector o ingresa el tamaño manualmente (8-200px)
          </p>
        </div>

        {/* Font Weight */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Grosor
          </label>
          <select
            value={textStyle?.fontWeight || ''}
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
              value={textStyle?.color || '#000000'}
              onChange={(e) => updateTextStyle(id, { color: e.target.value })}
              className="w-12 h-9 border border-gray-300 rounded cursor-pointer"
            />
            <input
              type="text"
              value={textStyle?.color || ''}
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
                textStyle?.textAlign === 'left' || !textStyle?.textAlign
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
                textStyle?.textAlign === 'center'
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
                textStyle?.textAlign === 'right'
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
                textStyle?.textAlign === 'justify'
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
    </div>,
    document.body
  );

  // Si el wrapper está deshabilitado, solo devolver el contenido
  if (!enableWrapper) {
    return (
      <>
        {textContent}
        {stylePanel}
        {blockControls}
        {inlineControls}
      </>
    );
  }

  // Con wrapper habilitado
  return (
    <>
      {/* Renderizar widgets insertados ANTES de este elemento */}
      <WidgetRenderer afterElementId={id} />
      
      {/* El elemento de texto envuelto con controles */}
      <EditableElementWrapper
        elementId={id}
        elementType="text"
      >
        {textContent}
        {stylePanel}
        {blockControls}
        {inlineControls}
      </EditableElementWrapper>
    </>
  );
}