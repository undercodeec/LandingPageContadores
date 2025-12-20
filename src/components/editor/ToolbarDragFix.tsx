import { useEffect } from 'react';

/**
 * Fix específico para el toolbar que podría estar bloqueando
 * el auto-scroll superior durante el drag
 */
export function ToolbarDragFix() {
  useEffect(() => {
    let isDragging = false;

    const handleDragStart = () => {
      isDragging = true;

      // Buscar el toolbar
      const toolbar = document.querySelector('[class*="fixed"][class*="top-0"]');
      
      if (toolbar instanceof HTMLElement) {
        console.log('');
        console.log('🎯 TOOLBAR DRAG FIX ACTIVADO');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Toolbar encontrado:', toolbar.className);
        console.log('Z-index actual:', window.getComputedStyle(toolbar).zIndex);
        console.log('Pointer-events actual:', window.getComputedStyle(toolbar).pointerEvents);
        
        // Guardar estilo original
        const originalPointerEvents = toolbar.style.pointerEvents;
        toolbar.dataset.originalPointerEvents = originalPointerEvents;
        
        // Hacer el toolbar "transparente" a eventos de puntero
        toolbar.style.pointerEvents = 'none';
        
        console.log('✅ Toolbar configurado con pointer-events: none');
        console.log('   Ahora el cursor puede "atravesar" el toolbar');
        console.log('   y el auto-scroll debería funcionar en la zona superior');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('');
        
        // Los botones del toolbar necesitan pointer-events
        const buttons = toolbar.querySelectorAll('button');
        buttons.forEach(button => {
          if (button instanceof HTMLElement) {
            button.style.pointerEvents = 'auto';
          }
        });
        
        if (buttons.length > 0) {
          console.log('✅ Botones del toolbar restaurados (' + buttons.length + ' botones)');
          console.log('   Los botones siguen siendo clickeables');
          console.log('');
        }
      } else {
        console.warn('⚠️ TOOLBAR DRAG FIX: No se encontró el toolbar');
      }
    };

    const handleDragEnd = () => {
      if (!isDragging) return;
      isDragging = false;

      // Restaurar toolbar
      const toolbar = document.querySelector('[class*="fixed"][class*="top-0"]');
      
      if (toolbar instanceof HTMLElement) {
        console.log('');
        console.log('🎯 TOOLBAR DRAG FIX - RESTAURANDO');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        const original = toolbar.dataset.originalPointerEvents || '';
        toolbar.style.pointerEvents = original;
        delete toolbar.dataset.originalPointerEvents;
        
        console.log('✅ Toolbar restaurado a pointer-events:', original || 'default');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('');
        
        // Limpiar botones
        const buttons = toolbar.querySelectorAll('button');
        buttons.forEach(button => {
          if (button instanceof HTMLElement) {
            button.style.pointerEvents = '';
          }
        });
      }
    };

    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('dragend', handleDragEnd, true);

    // ESC para cancelar
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDragging) {
        handleDragEnd();
      }
    };
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('dragend', handleDragEnd, true);
      document.removeEventListener('keydown', handleEscape);
      
      if (isDragging) {
        handleDragEnd();
      }
    };
  }, []);

  return null;
}
