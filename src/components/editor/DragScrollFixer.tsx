import { useEffect } from 'react';

/**
 * Componente que detecta y ELIMINA bloqueadores de auto-scroll
 * durante el arrastre de secciones
 */
export function DragScrollFixer() {
  useEffect(() => {
    let isDragging = false;
    let originalBodyStyles: {
      overflow?: string;
      position?: string;
      top?: string;
      height?: string;
      width?: string;
    } = {};
    let originalHTMLStyles: {
      overflow?: string;
      height?: string;
    } = {};

    const handleDragStart = () => {
      isDragging = true;
      console.log('');
      console.log('🔧 DRAG SCROLL FIXER ACTIVADO');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

      // Guardar estilos originales de body
      const bodyStyle = document.body.style;
      originalBodyStyles = {
        overflow: bodyStyle.overflow,
        position: bodyStyle.position,
        top: bodyStyle.top,
        height: bodyStyle.height,
        width: bodyStyle.width,
      };

      // Guardar estilos originales de html
      const htmlStyle = document.documentElement.style;
      originalHTMLStyles = {
        overflow: htmlStyle.overflow,
        height: htmlStyle.height,
      };

      console.log('💾 Estilos originales guardados:');
      console.log('  body:', originalBodyStyles);
      console.log('  html:', originalHTMLStyles);

      // Verificar si hay bloqueadores activos
      const bodyComputed = window.getComputedStyle(document.body);
      const htmlComputed = window.getComputedStyle(document.documentElement);

      const blockers: string[] = [];

      // Detectar bloqueadores en body
      if (bodyComputed.overflow === 'hidden') {
        blockers.push('body.overflow = hidden');
        console.log('⚠️ BLOQUEADOR DETECTADO: body tiene overflow:hidden');
      }
      if (bodyComputed.position === 'fixed') {
        blockers.push('body.position = fixed');
        console.log('⚠️ BLOQUEADOR DETECTADO: body tiene position:fixed');
      }

      // Detectar bloqueadores en html
      if (htmlComputed.overflow === 'hidden') {
        blockers.push('html.overflow = hidden');
        console.log('⚠️ BLOQUEADOR DETECTADO: html tiene overflow:hidden');
      }

      if (blockers.length > 0) {
        console.log('');
        console.log('🚨 ELIMINANDO BLOQUEADORES:');
        
        // Remover estilos inline que bloquean scroll
        if (bodyStyle.overflow === 'hidden') {
          bodyStyle.overflow = '';
          console.log('  ✅ Removido body.style.overflow = hidden');
        }
        if (bodyStyle.position === 'fixed') {
          bodyStyle.position = '';
          bodyStyle.top = '';
          bodyStyle.width = '';
          console.log('  ✅ Removido body.style.position = fixed');
        }
        if (htmlStyle.overflow === 'hidden') {
          htmlStyle.overflow = '';
          console.log('  ✅ Removido html.style.overflow = hidden');
        }

        // Forzar scroll habilitado
        document.body.style.overflowY = 'auto';
        document.documentElement.style.overflowY = 'auto';
        console.log('  ✅ Forzado overflowY = auto en body y html');
        
        console.log('');
        console.log('✨ Auto-scroll debería funcionar ahora');
      } else {
        console.log('✅ No se detectaron bloqueadores - Auto-scroll debería funcionar normalmente');
      }

      // Buscar clases que puedan tener overflow hidden
      const bodyClasses = Array.from(document.body.classList);
      const problematicClasses = bodyClasses.filter(cls => 
        cls.includes('overflow') || cls.includes('fixed') || cls.includes('no-scroll')
      );

      if (problematicClasses.length > 0) {
        console.log('');
        console.log('⚠️ CLASES POTENCIALMENTE PROBLEMÁTICAS EN BODY:');
        problematicClasses.forEach(cls => {
          console.log('  -', cls);
        });
        console.log('  (Estas clases podrían estar bloqueando el scroll vía CSS)');
      }

      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('');
    };

    const handleDragEnd = () => {
      if (!isDragging) return;
      isDragging = false;

      console.log('');
      console.log('🔧 DRAG SCROLL FIXER - RESTAURANDO ESTILOS');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

      // Restaurar estilos originales de body
      const bodyStyle = document.body.style;
      if (originalBodyStyles.overflow !== undefined) {
        bodyStyle.overflow = originalBodyStyles.overflow;
      }
      if (originalBodyStyles.position !== undefined) {
        bodyStyle.position = originalBodyStyles.position;
      }
      if (originalBodyStyles.top !== undefined) {
        bodyStyle.top = originalBodyStyles.top;
      }
      if (originalBodyStyles.height !== undefined) {
        bodyStyle.height = originalBodyStyles.height;
      }
      if (originalBodyStyles.width !== undefined) {
        bodyStyle.width = originalBodyStyles.width;
      }

      // Restaurar estilos originales de html
      const htmlStyle = document.documentElement.style;
      if (originalHTMLStyles.overflow !== undefined) {
        htmlStyle.overflow = originalHTMLStyles.overflow;
      }
      if (originalHTMLStyles.height !== undefined) {
        htmlStyle.height = originalHTMLStyles.height;
      }

      // Limpiar las propiedades que agregamos
      bodyStyle.overflowY = '';
      htmlStyle.overflowY = '';

      console.log('✅ Estilos originales restaurados');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('');

      // Reset
      originalBodyStyles = {};
      originalHTMLStyles = {};
    };

    // Listeners con capture=true para interceptar antes que otros handlers
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('dragend', handleDragEnd, true);

    // También detectar cuando se cancela el drag (ESC, click derecho, etc)
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDragging) {
        console.log('⚠️ Drag cancelado con ESC');
        handleDragEnd();
      }
    };

    document.addEventListener('keydown', handleEscape);

    // Monitor continuo durante el drag para detectar cambios dinámicos
    const styleMonitor = setInterval(() => {
      if (!isDragging) return;

      const bodyStyle = window.getComputedStyle(document.body);
      const htmlStyle = window.getComputedStyle(document.documentElement);

      // Detectar si algo está bloqueando el scroll dinámicamente
      if (bodyStyle.overflow === 'hidden' && document.body.style.overflow !== 'hidden') {
        console.log('');
        console.log('🚨 BLOQUEADOR DINÁMICO DETECTADO:');
        console.log('  body.overflow cambió a "hidden" durante el drag');
        console.log('  Esto probablemente viene de una clase CSS');
        console.log('  Forzando scroll...');
        document.body.style.overflowY = 'auto !important';
        document.documentElement.style.overflowY = 'auto !important';
        console.log('');
      }

      if (bodyStyle.position === 'fixed' && document.body.style.position !== 'fixed') {
        console.log('');
        console.log('🚨 BLOQUEADOR DINÁMICO DETECTADO:');
        console.log('  body.position cambió a "fixed" durante el drag');
        console.log('  Forzando position normal...');
        document.body.style.position = 'static';
        console.log('');
      }
    }, 50); // Check cada 50ms

    return () => {
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('dragend', handleDragEnd, true);
      document.removeEventListener('keydown', handleEscape);
      clearInterval(styleMonitor);

      // Limpiar por si acaso
      if (isDragging) {
        handleDragEnd();
      }
    };
  }, []);

  return null; // No renderiza nada
}
