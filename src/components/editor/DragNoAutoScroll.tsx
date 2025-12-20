import { useEffect } from 'react';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';

/**
 * Componente que BLOQUEA el auto-scroll durante el arrastre
 * Usa CSS overflow hidden en el body cuando se está arrastrando
 */
export function DragNoAutoScroll() {
  const { editMode } = useTemplateEditor();

  useEffect(() => {
    if (!editMode) return;

    let isDragging = false;
    let scrollTop = 0;

    const handleDragStart = () => {
      console.log('🔒 BLOQUEANDO AUTO-SCROLL');
      isDragging = true;
      scrollTop = window.scrollY;
      
      // Guardar posición actual
      document.body.style.top = `-${scrollTop}px`;
      
      // Bloquear scroll
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    };

    const handleDragEnd = () => {
      console.log('🔓 DESBLOQUEANDO AUTO-SCROLL');
      isDragging = false;
      
      // Restaurar scroll
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      
      // Volver a la posición original
      window.scrollTo(0, scrollTop);
    };

    // Agregar listeners a todos los elementos arrastrables
    const addDragListeners = () => {
      const draggables = document.querySelectorAll('[draggable="true"]');
      draggables.forEach((el) => {
        el.addEventListener('dragstart', handleDragStart);
        el.addEventListener('dragend', handleDragEnd);
      });
    };

    // Ejecutar después de un delay para asegurar que el DOM esté listo
    const timeout = setTimeout(addDragListeners, 500);

    // Observer para detectar nuevos elementos arrastrables
    const observer = new MutationObserver(addDragListeners);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      
      // Limpiar listeners
      const draggables = document.querySelectorAll('[draggable="true"]');
      draggables.forEach((el) => {
        el.removeEventListener('dragstart', handleDragStart);
        el.removeEventListener('dragend', handleDragEnd);
      });
      
      // Restaurar estado por si acaso
      if (isDragging) {
        handleDragEnd();
      }
    };
  }, [editMode]);

  return null; // No renderiza nada
}
