import { EditableImage } from './EditableImage';
import { EditableElementWrapper } from './EditableElementWrapper';
import { WidgetRenderer } from './WidgetRenderer';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { useState, useEffect } from 'react';
import { Resizable } from 're-resizable';

interface EditableImageWithControlsProps {
  id: string;
  defaultUrl: string;
  alt: string;
  className?: string;
}

/**
 * EditableImage con controles de eliminar, agregar widgets y redimensionar
 */
export function EditableImageWithControls(props: EditableImageWithControlsProps) {
  const { editMode, isElementDeleted } = useTemplateEditor();
  
  // Estado para el tamaño de la imagen
  const [imageSize, setImageSize] = useState<{ width: number | string; height: number | string }>({
    width: '100%',
    height: 400
  });

  // Cargar tamaño guardado desde localStorage
  useEffect(() => {
    const savedSize = localStorage.getItem(`image-size-${props.id}`);
    if (savedSize) {
      try {
        const parsed = JSON.parse(savedSize);
        setImageSize(parsed);
      } catch (e) {
        console.error('Error parsing saved image size:', e);
      }
    }
  }, [props.id]);

  // Guardar tamaño cuando cambia
  const handleResizeStop = (e: any, direction: any, ref: any, delta: any) => {
    const newSize = {
      width: ref.style.width,
      height: ref.style.height
    };
    setImageSize(newSize);
    localStorage.setItem(`image-size-${props.id}`, JSON.stringify(newSize));
  };

  // Si está eliminado, no mostrar nada
  if (isElementDeleted(props.id)) {
    return null;
  }

  // Extraer las clases originales sin object-cover y sin dimensiones fijas
  const cleanClassName = props.className
    ?.replace(/object-cover/g, '')
    .replace(/w-full/g, '')
    .replace(/h-\[.*?\]/g, '')
    .replace(/\s+/g, ' ')
    .trim() || '';

  return (
    <>
      {/* Renderizar widgets insertados ANTES de este elemento */}
      <WidgetRenderer afterElementId={props.id} />
      
      {/* La imagen con sus controles */}
      {editMode ? (
        <EditableElementWrapper
          elementId={props.id}
          elementType="image"
        >
          <Resizable
            size={imageSize}
            onResizeStop={handleResizeStop}
            enable={{
              top: true,
              right: true,
              bottom: true,
              left: true,
              topRight: true,
              bottomRight: true,
              bottomLeft: true,
              topLeft: true,
            }}
            handleStyles={{
              top: {
                height: '8px',
                top: '-4px',
                background: 'rgba(59, 130, 246, 0.5)',
                borderRadius: '4px',
                cursor: 'ns-resize',
              },
              right: {
                width: '8px',
                right: '-4px',
                background: 'rgba(59, 130, 246, 0.5)',
                borderRadius: '4px',
                cursor: 'ew-resize',
              },
              left: {
                width: '8px',
                left: '-4px',
                background: 'rgba(59, 130, 246, 0.5)',
                borderRadius: '4px',
                cursor: 'ew-resize',
              },
              bottom: {
                height: '8px',
                bottom: '-4px',
                background: 'rgba(59, 130, 246, 0.5)',
                borderRadius: '4px',
                cursor: 'ns-resize',
              },
              topRight: {
                width: '12px',
                height: '12px',
                right: '-6px',
                top: '-6px',
                background: '#3b82f6',
                borderRadius: '50%',
                border: '2px solid white',
                cursor: 'ne-resize',
              },
              bottomRight: {
                width: '12px',
                height: '12px',
                right: '-6px',
                bottom: '-6px',
                background: '#3b82f6',
                borderRadius: '50%',
                border: '2px solid white',
                cursor: 'se-resize',
              },
              bottomLeft: {
                width: '12px',
                height: '12px',
                left: '-6px',
                bottom: '-6px',
                background: '#3b82f6',
                borderRadius: '50%',
                border: '2px solid white',
                cursor: 'sw-resize',
              },
              topLeft: {
                width: '12px',
                height: '12px',
                left: '-6px',
                top: '-6px',
                background: '#3b82f6',
                borderRadius: '50%',
                border: '2px solid white',
                cursor: 'nw-resize',
              },
            }}
            className="relative"
            style={{ margin: '0 auto' }}
          >
            <EditableImage 
              {...props} 
              className={`${cleanClassName} w-full h-full object-contain`}
            />
          </Resizable>
        </EditableElementWrapper>
      ) : (
        <div style={{ width: imageSize.width, height: imageSize.height, margin: '0 auto' }}>
          <EditableImage 
            {...props}
            className={`${cleanClassName} w-full h-full object-contain`}
          />
        </div>
      )}
    </>
  );
}