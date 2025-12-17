import { createContext, useContext, ReactNode } from 'react';

// Tipos de elementos que se pueden arrastrar
export const DRAG_TYPES = {
  SECTION: 'SECTION',
  COLUMN: 'COLUMN',
  WIDGET: 'WIDGET',
} as const;

export type DragType = typeof DRAG_TYPES[keyof typeof DRAG_TYPES];

interface DragItem {
  type: DragType;
  id: string;
  index: number;
  parentId?: string;
}

interface DragDropContextValue {
  // Puedes agregar funciones adicionales aquí si necesitas
}

const DragDropContext = createContext<DragDropContextValue | undefined>(undefined);

export function DragDropProvider({ children }: { children: ReactNode }) {
  return (
    <DragDropContext.Provider value={{}}>
      {children}
    </DragDropContext.Provider>
  );
}

export function useDragDrop() {
  const context = useContext(DragDropContext);
  if (context === undefined) {
    throw new Error('useDragDrop must be used within a DragDropProvider');
  }
  return context;
}
