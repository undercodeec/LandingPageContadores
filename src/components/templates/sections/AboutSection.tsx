import { EditableTextWithControls } from '../../editor/EditableTextWithControls';
import { EditableImage } from '../../editor/EditableImage';
import { DeletableSection } from '../../editor/DeletableSection';
import { useState } from 'react';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';
import { MoveHorizontal } from 'lucide-react';

export function AboutSection() {
  const { editMode, getLayoutSwap, toggleLayoutSwap } = useTemplateEditor();
  const [draggedColumn, setDraggedColumn] = useState<'image' | 'content' | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<'image' | 'content' | null>(null);

  // Obtener estado de swap del contexto en lugar de localStorage
  const isSwapped = getLayoutSwap('sobre-nosotros');

  const handleDragStart = (column: 'image' | 'content') => (e: React.DragEvent) => {
    if (!editMode) return;
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = 'move';
    // Agregar una imagen fantasma personalizada
    const dragImage = document.createElement('div');
    dragImage.style.opacity = '0';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragOver = (column: 'image' | 'content') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(column);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Solo quitar el indicador si realmente salimos del elemento
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !(e.currentTarget as HTMLElement).contains(relatedTarget)) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (column: 'image' | 'content') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    e.preventDefault();
    toggleLayoutSwap('sobre-nosotros');
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  // Clases para los efectos visuales de arrastre
  const getColumnClasses = (column: 'image' | 'content', baseClasses: string) => {
    let classes = baseClasses;
    
    if (!editMode) return classes;
    
    // Si estamos arrastrando esta columna
    if (draggedColumn === column) {
      classes += ' opacity-50 scale-95 cursor-grabbing';
    } 
    // Si se puede soltar aquí
    else if (draggedColumn && dragOverColumn === column) {
      classes += ' ring-4 ring-purple-500 ring-opacity-50 bg-purple-50 scale-105 transition-all duration-200';
    }
    // Si está en modo edición pero no arrastrando
    else if (!draggedColumn) {
      classes += ' cursor-grab hover:ring-2 hover:ring-purple-300 transition-all';
    }
    
    return classes;
  };

  return (
    <DeletableSection sectionId="about-section" sectionName="Sobre Nosotros">
      <section id="sobre-nosotros" className="py-16 bg-white relative">
        {/* Indicador de ayuda - Solo visible en modo edición y cuando no se está arrastrando */}
        {editMode && !draggedColumn && (
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-4 py-2 rounded-lg shadow-md border border-purple-200">
              <MoveHorizontal size={18} className="animate-pulse" />
              <span className="text-sm font-medium">Arrastra para intercambiar columnas</span>
            </div>
          </div>
        )}

        {/* Indicador mientras se arrastra */}
        {draggedColumn && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg shadow-2xl animate-bounce">
              <div className="flex items-center gap-3">
                <MoveHorizontal size={24} className="animate-pulse" />
                <span className="font-bold text-lg">
                  Suelta en la otra columna para intercambiar
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div
              className={getColumnClasses('image', isSwapped ? "order-1 lg:order-2 rounded-lg relative" : "order-2 lg:order-1 rounded-lg relative")}
              draggable={editMode}
              onDragStart={handleDragStart('image')}
              onDragOver={handleDragOver('image')}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop('image')}
              onDragEnd={handleDragEnd}
            >
              {/* Icono de arrastre en la esquina */}
              {editMode && !draggedColumn && (
                <div className="absolute -top-3 -right-3 bg-purple-500 text-white rounded-full p-2 shadow-lg z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoveHorizontal size={16} />
                </div>
              )}
              
              <EditableImage
                id="about-image"
                defaultUrl="https://images.unsplash.com/photo-1758518727077-ffb66ffccced?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWxzJTIwb2ZmaWNlfGVufDF8fHx8MTc2NTkxMDI0OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Profesionales de negocios"
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
                allowResize={true}
              />
            </div>

            {/* Content */}
            <div
              className={getColumnClasses('content', isSwapped ? "order-2 lg:order-1 rounded-lg relative" : "order-1 lg:order-2 rounded-lg relative")}
              draggable={editMode}
              onDragStart={handleDragStart('content')}
              onDragOver={handleDragOver('content')}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop('content')}
              onDragEnd={handleDragEnd}
            >
              {/* Icono de arrastre en la esquina */}
              {editMode && !draggedColumn && (
                <div className="absolute -top-3 -right-3 bg-purple-500 text-white rounded-full p-2 shadow-lg z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoveHorizontal size={16} />
                </div>
              )}
              
              <EditableTextWithControls
                id="about-title"
                defaultContent="Goldline & Company CPA PC está licenciada en Ecuador y se especializa en Contabilidad."
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
                tag="h2"
              />
              <EditableTextWithControls
                id="about-description-1"
                defaultContent="Hemos sido su socio contable experimentado y confiable por más de 15 años, ofreciendo un amplio abanico de servicios para dueños de negocios, ejecutivos e individuos independientes."
                className="text-lg text-gray-600 mb-4 leading-relaxed"
                tag="p"
              />
              <EditableTextWithControls
                id="about-description-2"
                defaultContent="Nuestra misión es ayudar a nuestros clientes a mantener registros financieros y cumplir con sus obligaciones tributarias de manera eficiente y efectiva."
                className="text-lg text-gray-600 leading-relaxed"
                tag="p"
              />
            </div>
          </div>
        </div>
      </section>
    </DeletableSection>
  );
}