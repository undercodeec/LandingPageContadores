import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Settings, Phone, MessageCircle, ExternalLink, Palette, X, Check, Square } from 'lucide-react';
import { useSafeTemplateEditor, ButtonAction } from '../../contexts/TemplateEditorContext';

interface EditableButtonProps {
  id: string;
  defaultColor: string;
  defaultBorderRadius?: string;
  defaultAction?: ButtonAction;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  panelPosition?: 'left' | 'right';
}

const COLOR_PRESETS = [
  { name: 'Teal Principal', value: '#218089' },
  { name: 'Slate Oscuro', value: '#134252' },
  { name: 'Acento Rojo', value: '#ff5459' },
  { name: 'Naranja', value: '#f97316' },
  { name: 'Verde', value: '#10b981' },
  { name: 'Azul', value: '#3b82f6' },
  { name: 'Púrpura', value: '#8b5cf6' },
  { name: 'Rosa', value: '#ec4899' },
  { name: 'Gris Oscuro', value: '#1f2937' },
  { name: 'Negro', value: '#000000' },
];

const BORDER_RADIUS_PRESETS = [
  { name: 'Sin borde', value: '0px' },
  { name: 'Pequeño', value: '4px' },
  { name: 'Mediano', value: '8px' },
  { name: 'Grande', value: '12px' },
  { name: 'Extra Grande', value: '16px' },
  { name: 'Redondeado', value: '24px' },
  { name: 'Circular', value: '9999px' },
];

export function EditableButton({ 
  id, 
  defaultColor, 
  defaultBorderRadius = '4px',
  defaultAction,
  className = '',
  children,
  onClick,
  panelPosition = 'right'
}: EditableButtonProps) {
  const { editMode, getColor, updateColor, getButtonAction, updateButtonAction } = useSafeTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [tempColor, setTempColor] = useState<string>('');
  const [tempBorderRadius, setTempBorderRadius] = useState<string>('');
  const [customColorInput, setCustomColorInput] = useState<string>('');
  const [customRadiusInput, setCustomRadiusInput] = useState<string>('');
  
  // Estado para las acciones del botón
  const [tempAction, setTempAction] = useState<ButtonAction | undefined>(undefined);
  
  // Estado para posición del panel (para position: fixed) y arrastre
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false); // Nuevo estado
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const currentColor = getColor(`${id}-color`, defaultColor);
  const currentBorderRadius = getColor(`${id}-radius`, defaultBorderRadius);
  const currentAction = getButtonAction(id) || defaultAction;

  useEffect(() => {
    if (isEditing) {
      setTempColor(currentColor);
      setTempBorderRadius(currentBorderRadius);
      setCustomColorInput(currentColor);
      setCustomRadiusInput(currentBorderRadius);
      setTempAction(currentAction || (defaultAction ? { ...defaultAction } : undefined));
      setIsPositioned(false); // Reset al abrir
      
      // Calcular posición del panel con position: fixed
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        const panelWidth = 360; // min-w-[360px]
        const spacing = 16; // mr-4 o ml-2
        
        let left = 0;
        let top = rect.top - 16; // -top-4
        
        if (panelPosition === 'left') {
          // Panel a la izquierda del botón
          left = rect.left - panelWidth - spacing;
          // Si se sale por la izquierda, colocarlo a la derecha
          if (left < 0) {
            left = rect.right + spacing;
          }
        } else {
          // Panel a la derecha del botón
          left = rect.right + spacing;
          // Si se sale por la derecha, colocarlo a la izquierda
          if (left + panelWidth > window.innerWidth) {
            left = rect.left - panelWidth - spacing;
          }
        }
        
        // Asegurar que el panel no se salga por arriba
        if (top < 0) {
          top = 10;
        }
        
        setPosition({ x: left, y: top });
        
        // Marcar como posicionado después de calcular
        setTimeout(() => setIsPositioned(true), 0);
      }
    }
  }, [isEditing, currentColor, currentBorderRadius, currentAction, defaultAction, panelPosition]);

  // Cerrar panel al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDragging) return; // No cerrar mientras se arrastra
      if (panelRef.current && !panelRef.current.contains(event.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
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
    e.preventDefault();
    setIsEditing(true);
  };

  const handleSave = () => {
    if (tempColor) {
      updateColor(`${id}-color`, tempColor);
    }
    if (tempBorderRadius) {
      updateColor(`${id}-radius`, tempBorderRadius);
    }
    if (tempAction) {
      updateButtonAction(id, tempAction);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTempColor('');
    setTempBorderRadius('');
    setCustomColorInput('');
    setCustomRadiusInput('');
    setTempAction(undefined);
  };

  const handleColorPresetClick = (color: string) => {
    setTempColor(color);
    setCustomColorInput(color);
  };

  const handleRadiusPresetClick = (radius: string) => {
    setTempBorderRadius(radius);
    setCustomRadiusInput(radius);
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomColorInput(value);
    
    if (isValidColor(value)) {
      setTempColor(value);
    }
  };

  const handleCustomRadiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomRadiusInput(value);
    setTempBorderRadius(value);
  };

  const isValidColor = (color: string): boolean => {
    const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    const rgbPattern = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
    const rgbaPattern = /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;
    
    return hexPattern.test(color) || rgbPattern.test(color) || rgbaPattern.test(color);
  };

  const executeButtonAction = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!currentAction) {
      onClick?.(e);
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    switch (currentAction.type) {
      case 'phone':
        if (currentAction.phoneNumber) {
          window.location.href = `tel:${currentAction.phoneNumber}`;
        }
        break;
      case 'whatsapp':
        if (currentAction.whatsappNumber) {
          const message = encodeURIComponent(currentAction.whatsappMessage || '');
          window.open(`https://wa.me/${currentAction.whatsappNumber}?text=${message}`, '_blank');
        }
        break;
      case 'redirect':
        if (currentAction.redirectUrl) {
          window.open(currentAction.redirectUrl, '_blank');
        }
        break;
    }
  };

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (editMode) {
      e.preventDefault();
      e.stopPropagation();
      
      // 🆕 Si hay un onClick personalizado, ejecutarlo
      if (onClick) {
        onClick(e);
      }
      return;
    }
    
    executeButtonAction(e);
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

  const dynamicStyle = {
    backgroundColor: currentColor,
    borderRadius: currentBorderRadius,
    borderColor: currentColor, // Sincronizar el color del borde con el fondo
  };

  return (
    <div className="relative group w-full">
      {/* Botón editable */}
      <button 
        ref={buttonRef}
        className={`${className} ${isEditing ? 'ring-2 ring-purple-500 ring-offset-2' : editMode ? 'hover:ring-2 hover:ring-purple-300 hover:ring-offset-1' : ''} transition-all relative`}
        style={dynamicStyle}
        onClick={handleButtonClick}
        onDoubleClick={(e) => {
          if (editMode) {
            e.preventDefault();
            e.stopPropagation();
            handleStartEdit(e);
          }
        }}
      >
        {children}
      </button>

      {/* Indicador de edición */}
      {editMode && !isEditing && (
        <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleStartEdit}
            className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-purple-600 transition-colors"
            title="Editar botón"
          >
            <Palette size={12} />
          </button>
        </div>
      )}

      {/* Panel de edición usando Portal */}
      {isEditing && createPortal(
        <div 
          ref={panelRef}
          className="fixed bg-white rounded-lg shadow-2xl border border-gray-200 z-[99999] min-w-[360px] max-h-[80vh] overflow-y-auto transition-opacity duration-200"
          onClick={(e) => e.stopPropagation()}
          style={{ 
            left: `${position.x}px`, 
            top: `${position.y}px`,
            cursor: isDragging ? 'grabbing' : 'default',
            opacity: isPositioned ? 1 : 0
          }}
        >
          <div className="space-y-4">
            {/* Título arrastrables */}
            <div 
              className="flex items-center justify-between border-b border-gray-200 pb-2 p-4 cursor-grab active:cursor-grabbing select-none bg-gradient-to-r from-purple-50 to-purple-100 rounded-t-lg"
              onMouseDown={handleDragStart}
            >
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Palette size={16} className="text-purple-500" />
                Editar Botón
              </h4>
            </div>

            <div className="px-4 pb-4 space-y-4">
              {/* Vista previa */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  Vista Previa
                </label>
                <button 
                  className="w-full h-12 rounded-lg font-medium text-white flex items-center justify-center"
                  style={{
                    backgroundColor: tempColor || currentColor,
                    borderRadius: tempBorderRadius || currentBorderRadius,
                  }}
                  disabled
                >
                  Botón de Ejemplo
                </button>
              </div>

              {/* Acción del botón */}
              {defaultAction && (
                <div className="border-t border-gray-200 pt-4">
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Configurar Acción del Botón
                  </label>

                  {/* Tipo de acción */}
                  <div className="flex gap-2 mb-3">
                    <button
                      onClick={() => setTempAction({ ...tempAction, type: 'phone' } as ButtonAction)}
                      className={`flex-1 px-3 py-2 text-xs border-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                        tempAction?.type === 'phone'
                          ? 'border-purple-500 bg-purple-50 text-purple-700 font-semibold'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <Phone size={14} />
                      Teléfono
                    </button>
                    <button
                      onClick={() => setTempAction({ ...tempAction, type: 'whatsapp' } as ButtonAction)}
                      className={`flex-1 px-3 py-2 text-xs border-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                        tempAction?.type === 'whatsapp'
                          ? 'border-purple-500 bg-purple-50 text-purple-700 font-semibold'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <MessageCircle size={14} />
                      WhatsApp
                    </button>
                    <button
                      onClick={() => setTempAction({ ...tempAction, type: 'redirect' } as ButtonAction)}
                      className={`flex-1 px-3 py-2 text-xs border-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                        tempAction?.type === 'redirect'
                          ? 'border-purple-500 bg-purple-50 text-purple-700 font-semibold'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      <ExternalLink size={14} />
                      Link
                    </button>
                  </div>

                  {/* Campos según el tipo */}
                  {tempAction?.type === 'phone' && (
                    <div>
                      <label className="text-xs text-gray-600 block mb-1">Número de Teléfono</label>
                      <input
                        type="tel"
                        value={tempAction.phoneNumber || ''}
                        onChange={(e) => setTempAction({ ...tempAction, phoneNumber: e.target.value })}
                        placeholder="+593999999999"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  )}

                  {tempAction?.type === 'whatsapp' && (
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs text-gray-600 block mb-1">Número de WhatsApp</label>
                        <input
                          type="tel"
                          value={tempAction.whatsappNumber || ''}
                          onChange={(e) => setTempAction({ ...tempAction, whatsappNumber: e.target.value })}
                          placeholder="593999999999 (sin + ni espacios)"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600 block mb-1">Mensaje Personalizado (opcional)</label>
                        <textarea
                          value={tempAction.whatsappMessage || ''}
                          onChange={(e) => setTempAction({ ...tempAction, whatsappMessage: e.target.value })}
                          placeholder="Hola, me gustaría agendar una consulta..."
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {tempAction?.type === 'redirect' && (
                    <div>
                      <label className="text-xs text-gray-600 block mb-1">URL de Redirección</label>
                      <input
                        type="url"
                        value={tempAction.redirectUrl || ''}
                        onChange={(e) => setTempAction({ ...tempAction, redirectUrl: e.target.value })}
                        placeholder="https://ejemplo.com/agendar"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Color del botón */}
              <div className="border-t border-gray-200 pt-4">
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  Color del Botón (HEX, RGB)
                </label>
                <input
                  type="text"
                  value={customColorInput}
                  onChange={handleCustomColorChange}
                  placeholder="#f97316"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {customColorInput && !isValidColor(customColorInput) && (
                  <p className="text-xs text-red-500 mt-1">
                    Formato de color inválido
                  </p>
                )}
              </div>

              {/* Paleta de colores */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-2">
                  Colores Predefinidos
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      onClick={() => handleColorPresetClick(preset.value)}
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

              {/* Border Radius */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1 flex items-center gap-1">
                  <Square size={14} />
                  Borde Redondeado
                </label>
                <input
                  type="text"
                  value={customRadiusInput}
                  onChange={handleCustomRadiusChange}
                  placeholder="8px"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-2"
                />
                <div className="grid grid-cols-4 gap-2">
                  {BORDER_RADIUS_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      onClick={() => handleRadiusPresetClick(preset.value)}
                      className={`px-2 py-2 text-xs border-2 transition-all hover:scale-105 ${
                        tempBorderRadius === preset.value 
                          ? 'border-purple-500 bg-purple-50 text-purple-700 font-semibold' 
                          : 'border-gray-300 bg-white text-gray-700'
                      }`}
                      style={{ borderRadius: preset.value }}
                      title={preset.name}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex gap-2 pt-2 border-t border-gray-200">
                <button
                  onClick={handleSave}
                  disabled={!isValidColor(customColorInput)}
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
      )}
    </div>
  );
}