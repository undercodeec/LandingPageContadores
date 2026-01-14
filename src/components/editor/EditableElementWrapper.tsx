import { ReactNode, useState, useRef, useEffect } from 'react';
import { Trash2, Plus, Type, Image, Video, RefreshCw } from 'lucide-react';
import { useSafeTemplateEditor } from '../../contexts/TemplateEditorContext';

interface EditableElementWrapperProps {
  elementId: string;
  children: ReactNode;
  elementType: 'text' | 'button' | 'image' | 'listitem' | 'form'; // 🆕 Agregado 'form'
  disableAddMenu?: boolean; // Para botones que agregan directamente
  onDelete?: () => void; // Función personalizada de eliminación
  hideAddButton?: boolean; // 🆕 Ocultar completamente el botón de agregar
  hideDeleteButton?: boolean; // 🆕 Ocultar completamente el botón de eliminar
  controlsPosition?: 'normal' | 'high' | 'higher'; // 🆕 Posición de los controles
}

export function EditableElementWrapper({ 
  elementId, 
  children, 
  elementType,
  disableAddMenu = false,
  onDelete,
  hideAddButton = false, // 🆕 Por defecto mostrar el botón
  hideDeleteButton = false, // 🆕 Por defecto mostrar el botón de eliminar
  controlsPosition = 'normal' // 🆕 Por defecto posición normal
}: EditableElementWrapperProps) {
  const { editMode, deleteElement, isElementDeleted, addWidget, replaceForm, isFormReplaced } = useSafeTemplateEditor();
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isDeleted = isElementDeleted(elementId);

  // 🔍 DEBUG LOGS
  useEffect(() => {
    console.log('🔍 [EditableElementWrapper] Montado:', {
      elementId,
      elementType,
      editMode,
      isDeleted,
      hideAddButton,
      hideDeleteButton
    });
  }, [elementId, elementType, editMode, isDeleted, hideAddButton, hideDeleteButton]);

  useEffect(() => {
    if (isHovered) {
      console.log('🖱️ [EditableElementWrapper] HOVER DETECTADO:', {
        elementId,
        editMode,
        isDeleted
      });
    }
  }, [isHovered, elementId, editMode, isDeleted]);

  // Para listitem, siempre deshabilitar el menú de agregar
  const shouldDisableAddMenu = disableAddMenu || elementType === 'listitem';

  // Cerrar menú al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowAddMenu(false);
      }
    };

    if (showAddMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAddMenu]);

  const handleDelete = () => {
    deleteElement(elementId, 'element'); // ✅ Especificar que es un elemento, no una sección
    setShowDeleteConfirm(false);
    if (onDelete) {
      onDelete();
    }
  };

  const handleAddWidget = (widgetType: 'text' | 'image' | 'video') => {
    // Crear el widget con el contenido predeterminado según el tipo
    const widgetContent = widgetType === 'text' 
      ? 'Nuevo texto - Haz doble clic para editar'
      : widgetType === 'image'
      ? 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800'
      : 'https://www.youtube.com/embed/dQw4w9WgXcQ'; // URL de ejemplo para video

    const widgetData = {
      type: widgetType,
      content: widgetContent,
      insertAfter: elementId,
      ...(widgetType === 'image' && { url: widgetContent }),
      ...(widgetType === 'video' && { url: widgetContent })
    };

    // 🔍 DEBUG ACTIVO
    console.log('➕ [EditableElementWrapper] Agregando widget:', {
      widgetType,
      elementId,
      widgetData
    });
    
    addWidget(widgetData);
    setShowAddMenu(false);
  };

  // Si el elemento está eliminado, no mostrarlo
  if (isDeleted) {
    return null;
  }

  // Si no estamos en modo edición, solo mostrar el contenido
  if (!editMode) {
    return <>{children}</>;
  }

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowDeleteConfirm(false);
      }}
    >
      {/* Barra de herramientas flotante (arriba del elemento) */}
      {isHovered && (
        <div className={`absolute ${controlsPosition === 'normal' ? '-top-10' : controlsPosition === 'high' ? '-top-12' : '-top-10'} left-0 right-0 flex items-center justify-center z-50 pointer-events-none`}>
          <div className="flex items-center gap-2 bg-white rounded-lg shadow-xl border border-gray-200 p-1 pointer-events-auto">
            {/* 🆕 Botón Cambiar Formulario - solo para formularios */}
            {elementType === 'form' && (
              <>
                <button
                  onClick={() => {
                    console.log('🔄 Cambiando formulario:', elementId);
                    replaceForm(elementId);
                  }}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded transition-colors text-sm ${
                    isFormReplaced(elementId)
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-purple-500 text-white hover:bg-purple-600'
                  }`}
                  title={isFormReplaced(elementId) ? 'Volver al formulario original' : 'Cambiar a formulario genérico'}
                >
                  <RefreshCw size={14} />
                  <span>{isFormReplaced(elementId) ? 'Restaurar Original' : 'Cambiar Formulario'}</span>
                </button>

                {/* Separador */}
                <div className="w-px h-6 bg-gray-300"></div>
              </>
            )}

            {/* Botón Agregar Widget - solo mostrar si NO está deshabilitado Y NO es formulario */}
            {elementType !== 'form' && !shouldDisableAddMenu && !hideAddButton && (
              <>
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={() => setShowAddMenu(!showAddMenu)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-[#218089] text-white rounded hover:bg-[#134252] transition-colors text-sm"
                    title="Agregar widget"
                  >
                    <Plus size={14} />
                    <span>Agregar</span>
                  </button>

                  {/* Menú desplegable de widgets */}
                  {showAddMenu && (
                    <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 min-w-[160px] z-50">
                      <button
                        onClick={() => handleAddWidget('text')}
                        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm"
                      >
                        <Type size={16} className="text-blue-600" />
                        <span>Texto</span>
                      </button>
                      <button
                        onClick={() => handleAddWidget('image')}
                        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm"
                      >
                        <Image size={16} className="text-green-600" />
                        <span>Imagen</span>
                      </button>
                      <button
                        onClick={() => handleAddWidget('video')}
                        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors text-left text-sm"
                      >
                        <Video size={16} className="text-purple-600" />
                        <span>Video</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Separador - solo mostrar si el botón agregar está visible */}
                <div className="w-px h-6 bg-gray-300"></div>
              </>
            )}

            {/* Botón Eliminar */}
            {!hideDeleteButton && (
              !showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
                  title={`Eliminar ${elementType}`}
                >
                  <Trash2 size={14} />
                  <span>Eliminar</span>
                </button>
              ) : (
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-600 px-2">¿Confirmar?</span>
                  <button
                    onClick={handleDelete}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-xs"
                  >
                    Sí
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-2 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors text-xs"
                  >
                    No
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* Borde visual cuando está en hover */}
      {isHovered && (
        <div className="absolute inset-0 border-2 border-dashed border-blue-400 pointer-events-none rounded"></div>
      )}

      {/* Contenido del elemento */}
      {children}
    </div>
  );
}