import { useEffect, useState, useRef } from 'react';

/**
 * Debugger avanzado para detectar problemas de auto-scroll durante el drag
 * Muestra información en tiempo real sobre:
 * - Posición del cursor
 * - Distancia a los bordes
 * - Elementos bloqueadores
 * - Estado de scroll
 */
export function DragScrollDebugger() {
  const [isDragging, setIsDragging] = useState(false);
  const [debugInfo, setDebugInfo] = useState<{
    cursorY: number;
    windowHeight: number;
    distanceToTop: number;
    distanceToBottom: number;
    scrollY: number;
    scrollHeight: number;
    canScrollUp: boolean;
    canScrollDown: boolean;
    elementAtCursor: string;
    bodyStyles: string;
    htmlStyles: string;
    blockers: string[];
  }>({
    cursorY: 0,
    windowHeight: 0,
    distanceToTop: 0,
    distanceToBottom: 0,
    scrollY: 0,
    scrollHeight: 0,
    canScrollUp: false,
    canScrollDown: false,
    elementAtCursor: '',
    bodyStyles: '',
    htmlStyles: '',
    blockers: [],
  });

  const rafRef = useRef<number>();

  useEffect(() => {
    let dragStarted = false;

    const handleDragStart = (e: DragEvent) => {
      dragStarted = true;
      setIsDragging(true);
      console.log('');
      console.log('═════════════════════���═════════════════════');
      console.log('🚀 DRAG INICIADO - DEBUGGER ACTIVADO');
      console.log('═══════════════════════════════════════════');
      console.log('Timestamp:', new Date().toISOString());
      console.log('Target:', (e.target as HTMLElement)?.tagName, (e.target as HTMLElement)?.className);
      console.log('');

      // Verificar estilos iniciales que podrían bloquear scroll
      const bodyStyle = window.getComputedStyle(document.body);
      const htmlStyle = window.getComputedStyle(document.documentElement);
      
      console.log('📐 ESTILOS INICIALES:');
      console.log('  body.overflow:', bodyStyle.overflow);
      console.log('  body.position:', bodyStyle.position);
      console.log('  body.height:', bodyStyle.height);
      console.log('  html.overflow:', htmlStyle.overflow);
      console.log('  html.position:', htmlStyle.position);
      console.log('  html.height:', htmlStyle.height);
      console.log('');
    };

    const handleDrag = (e: DragEvent) => {
      if (!dragStarted || e.clientY === 0) return; // clientY = 0 significa que no está en la ventana

      // Cancelar RAF anterior
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      // Usar RAF para no saturar la consola
      rafRef.current = requestAnimationFrame(() => {
        const cursorY = e.clientY;
        const windowHeight = window.innerHeight;
        const distanceToTop = cursorY;
        const distanceToBottom = windowHeight - cursorY;
        const scrollY = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight;
        const canScrollUp = scrollY > 0;
        const canScrollDown = scrollY + windowHeight < scrollHeight;

        // Detectar elemento bajo el cursor
        const elementAtCursor = document.elementFromPoint(e.clientX, cursorY);
        const elementInfo = elementAtCursor 
          ? `${elementAtCursor.tagName}.${elementAtCursor.className}`.substring(0, 50)
          : 'null';

        // Verificar estilos actuales
        const bodyStyle = window.getComputedStyle(document.body);
        const htmlStyle = window.getComputedStyle(document.documentElement);
        
        const bodyInfo = `overflow:${bodyStyle.overflow} position:${bodyStyle.position} top:${bodyStyle.top}`;
        const htmlInfo = `overflow:${htmlStyle.overflow} position:${htmlStyle.position}`;

        // Detectar posibles bloqueadores
        const blockers: string[] = [];
        
        if (bodyStyle.overflow === 'hidden') {
          blockers.push('⚠️ body tiene overflow:hidden');
        }
        if (bodyStyle.position === 'fixed') {
          blockers.push('⚠️ body tiene position:fixed');
        }
        if (htmlStyle.overflow === 'hidden') {
          blockers.push('⚠️ html tiene overflow:hidden');
        }

        // Buscar elementos con pointer-events que podrían bloquear
        if (elementAtCursor) {
          let current: HTMLElement | null = elementAtCursor as HTMLElement;
          let depth = 0;
          while (current && depth < 10) {
            const style = window.getComputedStyle(current);
            if (style.pointerEvents === 'none') {
              blockers.push(`⚠️ ${current.tagName}.${current.className.substring(0, 20)} tiene pointer-events:none`);
            }
            if (parseFloat(style.zIndex) > 9000) {
              blockers.push(`⚠️ ${current.tagName}.${current.className.substring(0, 20)} tiene z-index muy alto (${style.zIndex})`);
            }
            current = current.parentElement;
            depth++;
          }
        }

        setDebugInfo({
          cursorY,
          windowHeight,
          distanceToTop,
          distanceToBottom,
          scrollY,
          scrollHeight,
          canScrollUp,
          canScrollDown,
          elementAtCursor: elementInfo,
          bodyStyles: bodyInfo,
          htmlStyles: htmlInfo,
          blockers,
        });

        // Logs condicionales según la zona
        const TRIGGER_ZONE = 100; // Zona de activación del auto-scroll

        if (distanceToTop < TRIGGER_ZONE) {
          console.log('');
          console.log('⬆️⬆️⬆️ ZONA DE AUTO-SCROLL SUPERIOR DETECTADA ⬆️⬆️⬆️');
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
          console.log('📍 Posición del cursor:', cursorY, 'px desde arriba');
          console.log('📏 Distancia al borde superior:', distanceToTop, 'px');
          console.log('📜 Scroll actual:', scrollY, 'px');
          console.log('✅ ¿Puede scrollear hacia arriba?', canScrollUp ? 'SÍ' : 'NO ❌');
          console.log('');
          console.log('🔍 Diagnóstico:');
          if (!canScrollUp) {
            console.log('  ❌ YA ESTÁS EN LA PARTE SUPERIOR (scrollY = 0)');
          } else if (blockers.length > 0) {
            console.log('  ⚠️ BLOQUEADORES DETECTADOS:');
            blockers.forEach(b => console.log('    ', b));
          } else {
            console.log('  ✅ Debería hacer auto-scroll hacia ARRIBA');
          }
          console.log('');
          console.log('🎨 Estilos relevantes:');
          console.log('  body:', bodyInfo);
          console.log('  html:', htmlInfo);
          console.log('  elemento bajo cursor:', elementInfo);
          console.log('━━━━━━━━���━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        }

        if (distanceToBottom < TRIGGER_ZONE) {
          console.log('');
          console.log('⬇️⬇️⬇️ ZONA DE AUTO-SCROLL INFERIOR DETECTADA ⬇️⬇️⬇️');
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
          console.log('📍 Posición del cursor:', cursorY, 'px desde arriba');
          console.log('📏 Distancia al borde inferior:', distanceToBottom, 'px');
          console.log('📜 Scroll actual:', scrollY, 'px');
          console.log('📄 Altura total scrolleable:', scrollHeight, 'px');
          console.log('✅ ¿Puede scrollear hacia abajo?', canScrollDown ? 'SÍ' : 'NO ❌');
          console.log('');
          console.log('🔍 Diagnóstico:');
          if (!canScrollDown) {
            console.log('  ❌ YA ESTÁS EN LA PARTE INFERIOR');
          } else if (blockers.length > 0) {
            console.log('  ⚠️ BLOQUEADORES DETECTADOS:');
            blockers.forEach(b => console.log('    ', b));
          } else {
            console.log('  ✅ Debería hacer auto-scroll hacia ABAJO');
          }
          console.log('');
          console.log('🎨 Estilos relevantes:');
          console.log('  body:', bodyInfo);
          console.log('  html:', htmlInfo);
          console.log('  elemento bajo cursor:', elementInfo);
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        }
      });
    };

    const handleDragEnd = (e: DragEvent) => {
      dragStarted = false;
      setIsDragging(false);
      
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      console.log('');
      console.log('═══════════════════════════════════════════');
      console.log('🏁 DRAG FINALIZADO - DEBUGGER DESACTIVADO');
      console.log('═══════════════════════════════════════════');
      console.log('Timestamp:', new Date().toISOString());
      console.log('');
    };

    // Agregar listeners globales
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('drag', handleDrag, true);
    document.addEventListener('dragend', handleDragEnd, true);

    // Monitorear cambios en estilos de body/html cada 100ms durante el drag
    const styleMonitor = setInterval(() => {
      if (!dragStarted) return;

      const bodyStyle = window.getComputedStyle(document.body);
      const htmlStyle = window.getComputedStyle(document.documentElement);

      const bodyOverflow = bodyStyle.overflow;
      const bodyPosition = bodyStyle.position;
      const htmlOverflow = htmlStyle.overflow;

      // Solo loggear si hay cambios problemáticos
      if (bodyOverflow === 'hidden' || bodyPosition === 'fixed' || htmlOverflow === 'hidden') {
        console.log('');
        console.log('🚨 CAMBIO DE ESTILO DETECTADO DURANTE DRAG:');
        console.log('  body.overflow:', bodyOverflow);
        console.log('  body.position:', bodyPosition);
        console.log('  html.overflow:', htmlOverflow);
        console.log('');
      }
    }, 100);

    return () => {
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('drag', handleDrag, true);
      document.removeEventListener('dragend', handleDragEnd, true);
      clearInterval(styleMonitor);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Panel visual de debug
  if (!isDragging) return null;

  return (
    <div className="fixed top-20 right-4 z-[9999] bg-black/90 text-white p-4 rounded-lg shadow-2xl font-mono text-xs max-w-md pointer-events-none">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <h3 className="font-bold">🐛 DRAG SCROLL DEBUGGER</h3>
      </div>

      <div className="space-y-2">
        {/* Posición del cursor */}
        <div>
          <div className="text-purple-300 font-semibold">📍 Cursor Position</div>
          <div>Y: {debugInfo.cursorY}px / {debugInfo.windowHeight}px</div>
        </div>

        {/* Distancias */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="text-cyan-300">⬆️ Top:</div>
            <div className={debugInfo.distanceToTop < 100 ? 'text-yellow-400 font-bold' : ''}>
              {debugInfo.distanceToTop}px
            </div>
          </div>
          <div>
            <div className="text-orange-300">⬇️ Bottom:</div>
            <div className={debugInfo.distanceToBottom < 100 ? 'text-yellow-400 font-bold' : ''}>
              {debugInfo.distanceToBottom}px
            </div>
          </div>
        </div>

        {/* Capacidad de scroll */}
        <div>
          <div className="text-green-300 font-semibold">📜 Scroll Status</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              Up: {debugInfo.canScrollUp ? '✅' : '❌'}
            </div>
            <div>
              Down: {debugInfo.canScrollDown ? '✅' : '❌'}
            </div>
          </div>
          <div className="text-gray-400 text-[10px]">
            {debugInfo.scrollY} / {debugInfo.scrollHeight}px
          </div>
        </div>

        {/* Bloqueadores */}
        {debugInfo.blockers.length > 0 && (
          <div>
            <div className="text-red-400 font-semibold">⚠️ Blockers</div>
            <div className="space-y-1 text-[10px] text-red-300 max-h-32 overflow-auto">
              {debugInfo.blockers.map((blocker, i) => (
                <div key={i}>{blocker}</div>
              ))}
            </div>
          </div>
        )}

        {/* Elemento bajo cursor */}
        <div>
          <div className="text-blue-300 font-semibold text-[10px]">Element</div>
          <div className="text-[10px] text-gray-400 truncate">
            {debugInfo.elementAtCursor}
          </div>
        </div>

        {/* Estilos */}
        <div className="text-[10px] text-gray-500">
          <div>body: {debugInfo.bodyStyles}</div>
          <div>html: {debugInfo.htmlStyles}</div>
        </div>
      </div>

      {/* Indicador de zona de auto-scroll */}
      <div className="mt-3 pt-2 border-t border-white/20">
        {debugInfo.distanceToTop < 100 && (
          <div className="bg-yellow-500/20 border border-yellow-500 rounded px-2 py-1 text-yellow-300 font-bold animate-pulse">
            ⬆️ ZONA AUTO-SCROLL SUPERIOR
          </div>
        )}
        {debugInfo.distanceToBottom < 100 && (
          <div className="bg-orange-500/20 border border-orange-500 rounded px-2 py-1 text-orange-300 font-bold animate-pulse">
            ⬇️ ZONA AUTO-SCROLL INFERIOR
          </div>
        )}
      </div>
    </div>
  );
}
