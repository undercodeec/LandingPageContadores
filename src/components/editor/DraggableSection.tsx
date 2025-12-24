import { ReactNode, useState } from 'react';
import { GripVertical, MoveVertical } from 'lucide-react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

interface DraggableSectionProps {
  id: string;
  index: number;
  children: ReactNode;
  onMove: (dragIndex: number, hoverIndex: number) => void;
  isFixed?: boolean; // Para navbar y footer que no se pueden mover
  className?: string;
  sectionName?: string; // Nombre amigable de la sección
  dragType?: 'section' | 'custom-section'; // Tipo de drag para evitar conflictos
}

/**
 * DraggableSection con drag & drop HTML5 nativo
 * Permite reordenar secciones completas arrastrándolas de arriba a abajo
 */
export function DraggableSection({
  id,
  index,
  children,
  onMove,
  isFixed = false,
  className = '',
  sectionName,
  dragType = 'section',
}: DraggableSectionProps) {
  const { editMode } = useTemplateEditor();
  const [isDragging, setIsDragging] = useState(false);
  const [isOver, setIsOver] = useState(false);

  // Handlers para drag and drop nativo HTML5
  const handleDragStart = (e: React.DragEvent) => {
    if (!editMode || isFixed) {
      e.preventDefault();
      return;
    }
    
    // CRÍTICO: Solo permitir drag de sección si viene del handle específico
    const target = e.target as HTMLElement;
    const isDragHandle = target.closest('[data-drag-handle="section"]');
    
    if (!isDragHandle) {
      // Si no es el handle de sección, podría ser drag de columna u otro elemento
      // No hacer nada para permitir que otros handlers lo manejen
      return;
    }
    
    e.stopPropagation();
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.setData('section-id', id);
    e.dataTransfer.setData('drag-type', dragType); // Identificar tipo de drag
    
    // Imagen fantasma personalizada
    const dragImage = document.createElement('div');
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.padding = '20px';
    dragImage.style.background = 'linear-gradient(to right, #9333ea, #ec4899)';
    dragImage.style.color = 'white';
    dragImage.style.borderRadius = '12px';
    dragImage.style.fontWeight = 'bold';
    dragImage.style.fontSize = '16px';
    dragImage.textContent = `📦 ${sectionName || 'Sección'}`;
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!editMode || isFixed) return;
    
    // CRÍTICO: Solo aceptar drop del MISMO tipo de drag
    try {
      const incomingDragType = e.dataTransfer.getData('drag-type');
      // Si ya tenemos el dato, validar que coincida con nuestro tipo
      if (incomingDragType && incomingDragType !== dragType) {
        // Tipos diferentes - rechazar
        return;
      }
    } catch (err) {
      // En algunos navegadores getData no funciona en dragOver
      // Verificar si el tipo está presente en types array
      const hasColumnDrag = Array.from(e.dataTransfer.types).some(type => 
        type.includes('column')
      );
      // Si detectamos drag de columna y nosotros NO somos columna, rechazar
      if (hasColumnDrag) return;
    }
    
    const draggedIndex = parseInt(e.dataTransfer.getData('text/plain') || '-1');
    if (draggedIndex === -1 || draggedIndex === index) return;
    
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    setIsOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !(e.currentTarget as HTMLElement).contains(relatedTarget)) {
      setIsOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    if (!editMode || isFixed) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    // CRÍTICO: Solo procesar drop del MISMO tipo de drag
    const incomingDragType = e.dataTransfer.getData('drag-type');
    if (incomingDragType !== dragType) {
      // Tipos diferentes - rechazar
      setIsOver(false);
      return;
    }
    
    const draggedIndex = parseInt(e.dataTransfer.getData('text/plain') || '-1');
    if (draggedIndex === -1 || draggedIndex === index) {
      setIsOver(false);
      return;
    }
    
    // Llamar al callback para mover la sección
    onMove(draggedIndex, index);
    setIsOver(false);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.stopPropagation();
    setIsDragging(false);
    setIsOver(false);
  };

  // Si no está en modo edición, solo renderizar children
  if (!editMode) {
    return <div className={className}>{children}</div>;
  }

  // Si es una sección fija (navbar/footer)
  if (isFixed) {
    return (
      <div className={`relative ${className}`}>
        <div className="absolute top-2 left-2 z-30 pointer-events-none">
          <div className="bg-gray-400 text-white px-3 py-1 rounded-lg shadow-lg text-xs opacity-60">
            📌 Sección fija
          </div>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div
      className={`relative transition-all duration-200 ${className} ${
        isDragging ? 'opacity-40 scale-[0.98]' : 'opacity-100 scale-100'
      } ${isOver ? 'ring-4 ring-purple-500 ring-opacity-50' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Indicador superior cuando se arrastra sobre esta sección */}
      {isOver && (
        <div className="absolute -top-3 left-0 right-0 h-2 z-50 pointer-events-none">
          <div className="h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-xl whitespace-nowrap">
            ⬇️ Soltar aquí
          </div>
        </div>
      )}

      {/* Handle de arrastre visible - SIEMPRE fuera del children */}
      {editMode && !isFixed && (
        <div 
          className="absolute -top-12 left-4 z-[100] pointer-events-auto"
          style={{ touchAction: 'none' }}
        >
          <div
            draggable={true}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className={`flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg shadow-xl transition-all hover:scale-110 animate-pulse mt-4 mb-2 ${
              isDragging 
                ? 'cursor-grabbing scale-110' 
                : 'cursor-grab hover:from-purple-700 hover:to-pink-700'
            }`}
            title="🔼🔽 Arrastra para cambiar el orden de esta sección"
            data-drag-handle="section"
          >
            <GripVertical size={20} className="animate-pulse" />
            <div className="flex flex-col">
              <span className="text-sm font-bold">
                {sectionName || 'Arrastra para mover'}
              </span>
              <span className="text-xs opacity-80 flex items-center gap-1">
                <MoveVertical size={12} />
                Posición {index + 1}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Indicador de ayuda flotante cuando se arrastra */}
      {isDragging && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg shadow-2xl animate-bounce">
            <div className="flex items-center gap-3">
              <MoveVertical size={24} className="animate-pulse" />
              <span className="font-bold text-lg">
                Suelta sobre otra sección para mover
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Borde punteado cuando se arrastra sobre esta sección */}
      {isOver && (
        <div className="absolute inset-0 border-4 border-dashed border-purple-500 rounded-lg pointer-events-none z-30 bg-purple-100/10 backdrop-blur-sm" />
      )}

      {/* Contenido SIN padding - el handle está fuera */}
      <div>
        {children}
      </div>

      {/* Indicador inferior cuando se arrastra sobre esta sección */}
      {isOver && (
        <div className="absolute -bottom-3 left-0 right-0 h-2 z-50 pointer-events-none">
          <div className="h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse" />
        </div>
      )}
    </div>
  );
}