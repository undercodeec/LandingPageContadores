import { useEffect, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface DragScrollControlsProps {
  isDragging: boolean;
}

/**
 * Controles de scroll manual durante el arrastre
 * Muestra botones flotantes para hacer scroll arriba/abajo
 */
export function DragScrollControls({ isDragging }: DragScrollControlsProps) {
  const [isScrolling, setIsScrolling] = useState<'up' | 'down' | null>(null);

  // Scroll continuo mientras se mantiene presionado
  useEffect(() => {
    if (!isScrolling || !isDragging) return;

    const scrollAmount = isScrolling === 'down' ? 10 : -10;
    
    const interval = setInterval(() => {
      window.scrollBy({
        top: scrollAmount,
        behavior: 'auto'
      });
      console.log(`📜 Scrolling ${isScrolling}:`, scrollAmount);
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [isScrolling, isDragging]);

  // Scroll con teclado
  useEffect(() => {
    if (!isDragging) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        window.scrollBy({ top: 100, behavior: 'smooth' });
        console.log('⬇️ Scroll DOWN (teclado)');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        window.scrollBy({ top: -100, behavior: 'smooth' });
        console.log('⬆️ Scroll UP (teclado)');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isDragging]);

  if (!isDragging) return null;

  return (
    <>
      {/* Mensaje de instrucciones */}
      <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[9998] pointer-events-none">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎮</span>
            <div>
              <div className="font-bold text-sm">Arrastrando sección</div>
              <div className="text-xs opacity-90">
                Usa ↑ ↓ del teclado o los botones laterales para hacer scroll
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Botones de control flotantes */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-[9998] flex flex-col gap-4">
        {/* Botón Scroll UP */}
        <button
          onMouseDown={() => setIsScrolling('up')}
          onMouseUp={() => setIsScrolling(null)}
          onMouseLeave={() => setIsScrolling(null)}
          onClick={() => window.scrollBy({ top: -150, behavior: 'smooth' })}
          className="group bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-5 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 border-4 border-white/50"
          title="Scroll hacia arriba (o usa ↑)"
        >
          <ChevronUp size={36} strokeWidth={3} className="group-hover:animate-bounce" />
        </button>

        {/* Indicador de scroll activo */}
        {isScrolling && (
          <div className="absolute left-1/2 transform -translate-x-1/2 bg-white text-gray-800 px-3 py-1 rounded-full text-xs font-bold shadow-lg whitespace-nowrap">
            {isScrolling === 'up' ? '⬆️ Subiendo' : '⬇️ Bajando'}
          </div>
        )}

        {/* Botón Scroll DOWN */}
        <button
          onMouseDown={() => setIsScrolling('down')}
          onMouseUp={() => setIsScrolling(null)}
          onMouseLeave={() => setIsScrolling(null)}
          onClick={() => window.scrollBy({ top: 150, behavior: 'smooth' })}
          className="group bg-gradient-to-br from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white p-5 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 border-4 border-white/50"
          title="Scroll hacia abajo (o usa ↓)"
        >
          <ChevronDown size={36} strokeWidth={3} className="group-hover:animate-bounce" />
        </button>
      </div>
    </>
  );
}
