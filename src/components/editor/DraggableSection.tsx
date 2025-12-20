import { ReactNode, useRef, useEffect } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { GripVertical } from 'lucide-react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { DRAG_TYPES } from '../../contexts/DragDropContext';

interface DraggableSectionProps {
  id: string;
  index: number;
  children: ReactNode;
  onMove: (dragIndex: number, hoverIndex: number) => void;
  isFixed?: boolean; // Para navbar y footer que no se pueden mover
  className?: string;
  sectionName?: string; // Nombre amigable de la sección
}

interface DragItem {
  type: string;
  id: string;
  index: number;
}

export function DraggableSection({
  id,
  index,
  children,
  onMove,
  isFixed = false,
  className = '',
  sectionName,
}: DraggableSectionProps) {
  const { editMode } = useTemplateEditor();
  const ref = useRef<HTMLDivElement>(null);
  const dragHandleRef = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag, preview] = useDrag({
    type: DRAG_TYPES.SECTION,
    item: () => {
      console.log('');
      console.log('🚀 DRAG START:', sectionName, 'index:', index);
      console.log('  ├─ ID:', id);
      console.log('  ├─ Edit Mode:', editMode);
      console.log('  ├─ Is Fixed:', isFixed);
      console.log('  └─ Timestamp:', new Date().toISOString());
      return { type: DRAG_TYPES.SECTION, id, index };
    },
    collect: (monitor) => {
      const dragging = monitor.isDragging();
      if (dragging) {
        // Solo log cada 100ms para no saturar
        if (!ref.current?.dataset.lastLog || 
            Date.now() - parseInt(ref.current.dataset.lastLog) > 100) {
          console.log('✅ IS DRAGGING:', sectionName);
          if (ref.current) {
            ref.current.dataset.lastLog = Date.now().toString();
          }
        }
      }
      return {
        isDragging: dragging,
      };
    },
    canDrag: () => {
      const canDrag = editMode && !isFixed;
      console.log('❓ CAN DRAG:', sectionName, '=', canDrag, '(editMode:', editMode, 'isFixed:', isFixed, ')');
      return canDrag;
    },
    end: (item, monitor) => {
      console.log('');
      console.log('🏁 DRAG END:', sectionName);
      console.log('  ├─ Did Drop:', monitor.didDrop());
      console.log('  ├─ Final Index:', item.index);
      console.log('  ├─ Drop Result:', monitor.getDropResult());
      console.log('  └─ Timestamp:', new Date().toISOString());
      console.log('');
    },
  });

  const [{ isOver, canDrop }, drop] = useDrop({
    accept: DRAG_TYPES.SECTION,
    hover(item: DragItem, monitor) {
      if (!ref.current) {
        return;
      }

      const dragIndex = item.index;
      const hoverIndex = index;

      // No hacer nada si es el mismo índice
      if (dragIndex === hoverIndex) {
        return;
      }

      // Obtener el rectángulo del elemento
      const hoverBoundingRect = ref.current.getBoundingClientRect();

      // Obtener el punto medio vertical
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

      // Obtener la posición del mouse
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) {
        return;
      }

      // Obtener la posición relativa del mouse
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      // Solo realizar el movimiento cuando el mouse ha cruzado la mitad del elemento
      // Arrastrando hacia abajo
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      // Arrastrando hacia arriba
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      // Realizar el movimiento
      onMove(dragIndex, hoverIndex);

      // Actualizar el índice para futuras comparaciones
      item.index = hoverIndex;
    },
    canDrop: () => !isFixed,
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  // Conectar drag y drop
  // El preview se conecta al contenedor completo
  preview(drop(ref));
  
  // Usar useEffect para conectar el drag handle cuando el componente se monte
  useEffect(() => {
    if (dragHandleRef.current && editMode && !isFixed) {
      console.log('🔗 CONECTANDO DRAG HANDLE para:', sectionName);
      drag(dragHandleRef);
    }
  }, [drag, editMode, isFixed, sectionName]);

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
      ref={ref}
      className={`relative transition-all duration-200 ${className} ${
        isDragging ? 'opacity-40 scale-[0.98]' : 'opacity-100 scale-100'
      }`}
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
    >
      {/* Indicador superior cuando se arrastra sobre este */}
      {isOver && canDrop && (
        <div className="absolute -top-3 left-0 right-0 h-2 z-50">
          <div className="h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-xl whitespace-nowrap">
            ⬇️ Soltar aquí
          </div>
        </div>
      )}

      {/* Handle de arrastre visible */}
      {editMode && !isFixed && (
        <div className="absolute top-4 left-4 z-[60] group pointer-events-auto">
          <div
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg shadow-xl cursor-grab active:cursor-grabbing hover:from-purple-700 hover:to-pink-700 transition-all hover:scale-110"
            onMouseDown={(e) => {
              // Asegurar que el elemento es arrastrable
              console.log('Handle clicked for section:', sectionName, 'index:', index);
            }}
            ref={dragHandleRef}
          >
            <GripVertical size={20} className="animate-pulse" />
            <div className="flex flex-col">
              <span className="text-sm font-bold">
                {sectionName || 'Arrastra para mover'}
              </span>
              <span className="text-xs opacity-80">Posición {index + 1}</span>
            </div>
          </div>
        </div>
      )}

      {/* Borde punteado cuando se arrastra sobre este */}
      {isOver && canDrop && (
        <div className="absolute inset-0 border-4 border-dashed border-purple-500 rounded-lg pointer-events-none z-30 bg-purple-100/10 backdrop-blur-sm" />
      )}

      {/* Contenido con padding superior para el handle */}
      <div className={editMode && !isFixed ? 'pt-16' : ''}>
        {children}
      </div>

      {/* Indicador inferior */}
      {isOver && canDrop && (
        <div className="absolute -bottom-3 left-0 right-0 h-2 z-50">
          <div className="h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse" />
        </div>
      )}
    </div>
  );
}