import { motion } from 'motion/react';
import { X, Columns, LayoutGrid, GripVertical } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface ColumnLayoutSelectorProps {
  onSelect: (layout: ColumnLayout) => void;
  onClose: () => void;
}

export type ColumnLayout = 
  | '1-column' 
  | '2-columns-equal' 
  | '2-columns-left' 
  | '2-columns-right'
  | '3-columns'
  | '4-columns';

const LAYOUTS = [
  {
    id: '1-column' as ColumnLayout,
    name: '1 Columna',
    icon: '━',
    preview: 'Una columna completa',
    widths: ['100%']
  },
  {
    id: '2-columns-equal' as ColumnLayout,
    name: '2 Columnas Iguales',
    icon: '━ ━',
    preview: '50% - 50%',
    widths: ['50%', '50%']
  },
  {
    id: '2-columns-left' as ColumnLayout,
    name: '2 Columnas (Izq. Grande)',
    icon: '━━ ━',
    preview: '66% - 33%',
    widths: ['66.666%', '33.333%']
  },
  {
    id: '2-columns-right' as ColumnLayout,
    name: '2 Columnas (Der. Grande)',
    icon: '━ ━━',
    preview: '33% - 66%',
    widths: ['33.333%', '66.666%']
  },
  {
    id: '3-columns' as ColumnLayout,
    name: '3 Columnas',
    icon: '━ ━ ━',
    preview: '33% - 33% - 33%',
    widths: ['33.333%', '33.333%', '33.333%']
  },
  {
    id: '4-columns' as ColumnLayout,
    name: '4 Columnas',
    icon: '━━━━',
    preview: '25% cada una',
    widths: ['25%', '25%', '25%', '25%']
  }
];

export function ColumnLayoutSelector({ onSelect, onClose }: ColumnLayoutSelectorProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  // Calcular posición inicial centrada
  useEffect(() => {
    if (panelRef.current) {
      const panelRect = panelRef.current.getBoundingClientRect();
      const centerX = (window.innerWidth - panelRect.width) / 2;
      const centerY = (window.innerHeight - panelRect.height) / 2;
      setPosition({ x: centerX, y: centerY });
    }
  }, []);

  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (panelRef.current) {
      setIsDragging(true);
      // Calcular offset basado en la posición actual del panel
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          left: `${position.x}px`,
          top: `${position.y}px`,
          cursor: isDragging ? 'grabbing' : 'default'
        }}
      >
        {/* Header arrastrable */}
        <div 
          className="flex items-center justify-between p-6 pb-4 border-b border-gray-200 cursor-grab active:cursor-grabbing select-none bg-gradient-to-r from-purple-50 to-purple-100 rounded-t-2xl"
          onMouseDown={handleDragStart}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <LayoutGrid className="text-purple-600" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <GripVertical size={16} className="text-purple-500" />
                Selecciona Estructura de Columnas
              </h2>
              <p className="text-sm text-gray-500">Arrastra para mover - Elige cómo organizar tu contenido</p>
            </div>
          </div>
          <button
            onClick={onClose}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-8 h-8 hover:bg-gray-100 rounded-lg flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Layout Options */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LAYOUTS.map((layout) => (
              <button
                key={layout.id}
                onClick={() => onSelect(layout.id)}
                className="group relative bg-gradient-to-br from-gray-50 to-gray-100 hover:from-purple-50 hover:to-purple-100 border-2 border-gray-200 hover:border-purple-500 rounded-xl p-6 transition-all hover:scale-105 hover:shadow-lg text-left"
              >
                {/* Visual Preview */}
                <div className="mb-4 h-16 flex items-center justify-center gap-2">
                  {layout.widths.map((width, idx) => (
                    <div
                      key={idx}
                      className="h-full bg-gradient-to-br from-purple-400 to-purple-600 rounded group-hover:from-purple-500 group-hover:to-purple-700 transition-all"
                      style={{ width }}
                    />
                  ))}
                </div>

                {/* Info */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <Columns className="text-purple-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">{layout.name}</h3>
                    <p className="text-xs text-gray-600">{layout.preview}</p>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Después de seleccionar, podrás agregar texto, imágenes y videos en cada columna
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}