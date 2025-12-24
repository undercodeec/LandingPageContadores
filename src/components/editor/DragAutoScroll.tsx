import { useEffect } from 'react';

/**
 * Componente que habilita auto-scroll cuando arrastras elementos
 * cerca de los bordes superior/inferior del navegador
 */
export function DragAutoScroll() {
  useEffect(() => {
    let isDragging = false;
    let animationFrameId: number | null = null;
    let mouseY = 0;

    const SCROLL_ZONE = 100; // Píxeles desde el borde para activar scroll
    const SCROLL_SPEED = 15; // Velocidad base de scroll

    const autoScroll = () => {
      if (!isDragging) {
        animationFrameId = null;
        return;
      }

      const windowHeight = window.innerHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const documentHeight = document.documentElement.scrollHeight;

      // Zona superior - scroll hacia arriba
      if (mouseY < SCROLL_ZONE && scrollTop > 0) {
        const intensity = 1 - (mouseY / SCROLL_ZONE); // Más cerca = más rápido
        const scrollAmount = -SCROLL_SPEED * intensity;
        window.scrollBy(0, scrollAmount);
      }
      // Zona inferior - scroll hacia abajo
      else if (mouseY > windowHeight - SCROLL_ZONE && scrollTop + windowHeight < documentHeight) {
        const distanceFromBottom = windowHeight - mouseY;
        const intensity = 1 - (distanceFromBottom / SCROLL_ZONE); // Más cerca = más rápido
        const scrollAmount = SCROLL_SPEED * intensity;
        window.scrollBy(0, scrollAmount);
      }

      animationFrameId = requestAnimationFrame(autoScroll);
    };

    const handleDragStart = () => {
      isDragging = true;
      console.log('🎯 Auto-scroll activado');
    };

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      mouseY = e.clientY;
      
      // Iniciar el loop de auto-scroll si no está corriendo
      if (!animationFrameId && isDragging) {
        animationFrameId = requestAnimationFrame(autoScroll);
      }
    };

    const handleDragEnd = () => {
      isDragging = false;
      mouseY = 0;
      
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      
      console.log('🛑 Auto-scroll desactivado');
    };

    // Agregar listeners
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('dragover', handleDragOver, true);
    document.addEventListener('dragend', handleDragEnd, true);
    document.addEventListener('drop', handleDragEnd, true);

    // Cleanup
    return () => {
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('dragover', handleDragOver, true);
      document.removeEventListener('dragend', handleDragEnd, true);
      document.removeEventListener('drop', handleDragEnd, true);
      
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return null;
}
