import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Palette, Check, X } from 'lucide-react';

interface EditableColorProps {
  id: string;
  defaultColor: string;
  type?: 'background' | 'text';
  className?: string;
  children: React.ReactNode;
}

const COLOR_PRESETS = [
  // Colores de la marca
  { name: 'Teal Principal', value: '#218089' },
  { name: 'Slate Oscuro', value: '#134252' },
  { name: 'Acento Rojo', value: '#ff5459' },
  
  // Azules profesionales
  { name: 'Azul Oscuro', value: '#1a3a52' },
  { name: 'Azul Medio', value: '#3b82f6' },
  { name: 'Azul Claro', value: '#60a5fa' },
  
  // Grises
  { name: 'Gris Oscuro', value: '#1f2937' },
  { name: 'Gris Medio', value: '#6b7280' },
  { name: 'Gris Claro', value: '#d1d5db' },
  
  // Adicionales
  { name: 'Blanco', value: '#ffffff' },
  { name: 'Negro', value: '#000000' },
  { name: 'Naranja', value: '#f97316' },
  { name: 'Verde', value: '#10b981' },
  { name: 'Púrpura', value: '#8b5cf6' },
  { name: 'Rosa', value: '#ec4899' },
];

export function EditableColor({ 
  id, 
  defaultColor, 
  type = 'background',
  className = '',
  children 
}: EditableColorProps) {
  const { editMode, getColor, updateColor } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [tempColor, setTempColor] = useState<string>('');
  const [customInput, setCustomInput] = useState<string>('');
  const [openUpward, setOpenUpward] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false); // Nuevo estado
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const panelRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentColor = getColor(id, defaultColor);

  useEffect(() => {
    if (isEditing) {
      setTempColor(currentColor);
      setCustomInput(currentColor);
      setIsPositioned(false); // Reset al abrir
      
      // Calcular posición inicial del panel
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;
        
        const panelWidth = 320;
        const panelHeight = 550; // Altura estimada del panel
        
        // Intentar posicionar a la derecha del elemento
        let initialX = rect.right + 12; // 12px a la derecha
        let initialY = rect.top;
        
        // Si se sale por la derecha, posicionar a la izquierda
        if (initialX + panelWidth > viewportWidth) {
          initialX = rect.left - panelWidth - 12; // 12px a la izquierda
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
    }
  }, [isEditing, currentColor]);

  // Cerrar panel al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDragging) return; // No cerrar mientras se arrastra
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        handleCancel();
      }
    };

    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing, isDragging]);

  const handleStartEdit = (e: React.MouseEvent) => {
    if (!editMode) return;
    e.stopPropagation();
    
    // Verificar si el click viene de un EditableText o EditableImage
    const target = e.target as HTMLElement;
    if (target.closest('[contenteditable="true"]') || 
        target.closest('.relative.group') && 
        target.closest('.relative.group') !== containerRef.current) {
      return; // No abrir el editor de color si se está editando texto o imagen
    }
    
    setIsEditing(true);
  };

  const handleSave = () => {
    if (tempColor) {
      updateColor(id, tempColor);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTempColor('');
    setCustomInput('');
  };

  const handlePresetClick = (color: string) => {
    setTempColor(color);
    setCustomInput(color);
  };

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomInput(value);
    
    // Validar si es un color válido
    if (isValidColor(value)) {
      setTempColor(value);
    }
  };

  const isValidColor = (color: string): boolean => {
    // Validar hex, rgb, rgba, hsl, hsla
    const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    const rgbPattern = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
    const rgbaPattern = /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;
    const hslPattern = /^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/;
    const hslaPattern = /^hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*[\d.]+\s*\)$/;
    
    return hexPattern.test(color) || 
           rgbPattern.test(color) || 
           rgbaPattern.test(color) ||
           hslPattern.test(color) ||
           hslaPattern.test(color);
  };

  // Manejo del arrastre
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
      // Agregar clase al body para mantener cursor grabbing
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

  // Aplicar estilos dinámicos
  const dynamicStyle = type === 'background' 
    ? { backgroundColor: currentColor }
    : { color: currentColor };

  if (!editMode) {
    return (
      <div className={className} style={dynamicStyle}>
        {children}
      </div>
    );
  }

  return (
    <div className="relative group" ref={containerRef}>
      {/* Contenido editable */}
      <div 
        className={`${className} ${isEditing ? 'ring-2 ring-purple-500 ring-offset-2' : 'hover:ring-2 hover:ring-purple-300 hover:ring-offset-1'} transition-all cursor-pointer relative`}
        style={dynamicStyle}
        onClick={handleStartEdit}
      >
        {children}
      </div>

      {/* Indicador de edición */}
      {editMode && !isEditing && (
        <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleStartEdit}
            className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-colors"
            title="Cambiar color"
          >
            <Palette size={12} />
          </button>
        </div>
      )}

      {/* Panel de edición */}
      {isEditing && (
        createPortal(
          <div 
            ref={panelRef}
            className="fixed bg-white rounded-lg shadow-2xl border border-gray-200 z-[9999] min-w-[320px] max-w-[400px] transition-opacity duration-200"
            onClick={(e) => e.stopPropagation()}
            style={{ 
              left: `${position.x}px`, 
              top: `${position.y}px`,
              cursor: isDragging ? 'grabbing' : 'default',
              opacity: isPositioned ? 1 : 0
            }}
          >
            {/* Título arrastrables */}
            <div 
              className="flex items-center justify-between border-b border-gray-200 pb-2 p-4 cursor-grab active:cursor-grabbing select-none bg-gradient-to-r from-purple-50 to-purple-100 rounded-t-lg"
              onMouseDown={handleDragStart}
            >
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Palette size={16} className="text-purple-500" />
                Cambiar Color
              </h4>
              <span className="text-xs text-gray-500">
                {type === 'background' ? 'Fondo' : 'Texto'}
              </span>
            </div>

            <div className="p-4 max-h-[70vh] overflow-y-auto">
              <div className="space-y-4">
                {/* Vista previa */}
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label className="text-xs font-medium text-gray-700 block mb-1">
                      Vista Previa
                    </label>
                    <div 
                      className="w-full h-12 rounded-lg border-2 border-gray-300 flex items-center justify-center text-sm font-medium"
                      style={type === 'background' 
                        ? { backgroundColor: tempColor || currentColor, color: '#000' }
                        : { backgroundColor: '#fff', color: tempColor || currentColor }
                      }
                    >
                      {type === 'background' ? 'Fondo' : 'Texto de ejemplo'}
                    </div>
                  </div>
                </div>

                {/* Input personalizado */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    Color Personalizado (HEX, RGB, HSL)
                  </label>
                  <input
                    type="text"
                    value={customInput}
                    onChange={handleCustomInputChange}
                    placeholder="#218089 o rgb(33, 128, 137)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {customInput && !isValidColor(customInput) && (
                    <p className="text-xs text-red-500 mt-1">
                      Formato de color inválido
                    </p>
                  )}
                </div>

                {/* Paleta de colores predefinidos */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Colores Predefinidos
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {COLOR_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        onClick={() => handlePresetClick(preset.value)}
                        className={`w-full h-10 rounded-lg border-2 transition-all hover:scale-110 ${
                          tempColor === preset.value 
                            ? 'border-purple-500 ring-2 ring-purple-200' 
                            : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: preset.value }}
                        title={preset.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Botones de acción */}
                <div className="flex gap-2 pt-2 border-t border-gray-200">
                  <button
                    onClick={handleSave}
                    disabled={!isValidColor(customInput)}
                    className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    <Check size={16} />
                    Aplicar
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
                  >
                    <X size={16} />
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      )}
    </div>
  );
}