import { Users, Building2, Calculator, BarChart3, ChevronDown, ChevronUp, Plus, Trash2, GripVertical, ArrowUpDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { EditableText } from '../../editor/EditableText';
import { EditableServiceImage } from '../../editor/EditableServiceImage';
import { DeletableSection } from '../../editor/DeletableSection';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';
import { AddServiceModal } from '../../editor/AddServiceModal';
import personaIcon from 'figma:asset/e3eb006a26139d3bfc7b4f75f5dd31b3597f611f.png';
import empresasIcon from 'figma:asset/8c5665948baaa16c94c0619965087d4a147f6f9e.png';
import auditoriaIcon from 'figma:asset/7b3c6b6368a9e1f5af91351f750d8eae15307583.png';
import legalesIcon from 'figma:asset/1752777d5b03629391190a6c6f02b14758212591.png';
import devolucionIcon from 'figma:asset/2ce2ad231a983ece19a304d93b85143c8e527534.png';
import superciasIcon from 'figma:asset/fd32fe883d9b4b6001011ddd08222ca219cd8fa0.png';

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { editMode, changes, addCustomService, removeCustomService, updateServicesOrder } = useTemplateEditor();

  // Estados para reordenamiento con drag and drop
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // ✅ ACTUALIZADO: Usar directamente el orden del contexto si existe, sino usar orden por defecto
  const defaultOrder = ['persona', 'empresas', 'auditoria', 'legales', 'devolucion', 'supercias'];
  const [servicesOrder, setServicesOrder] = useState<string[]>(
    changes.servicesOrder.length > 0 ? changes.servicesOrder : defaultOrder
  );

  // ✅ NUEVO: Sincronizar con el contexto cuando changes.servicesOrder cambia
  useEffect(() => {
    if (changes.servicesOrder.length > 0) {
      console.log('📋 Sincronizando orden de servicios desde contexto:', changes.servicesOrder);
      setServicesOrder(changes.servicesOrder);
    }
  }, [changes.servicesOrder]); // ← Escuchar cambios en servicesOrder del contexto

  // Actualizar el orden cuando se agregan o eliminan servicios personalizados
  useEffect(() => {
    const customServiceIds = changes.customServices.map(s => s.id);
    const fixedServices = ['persona', 'empresas', 'auditoria', 'legales', 'devolucion', 'supercias'];
    
    const currentOrder = servicesOrder.filter(id => 
      fixedServices.includes(id) || customServiceIds.includes(id)
    );
    
    const newCustomServices = customServiceIds.filter(id => !currentOrder.includes(id));
    
    if (newCustomServices.length > 0) {
      const updatedOrder = [...currentOrder, ...newCustomServices];
      console.log('✅ Agregando nuevos servicios al orden:', newCustomServices);
      setServicesOrder(updatedOrder);
      updateServicesOrder(updatedOrder); // ← Guardar en contexto inmediatamente
    } else if (currentOrder.length !== servicesOrder.length) {
      console.log('🧹 Limpiando servicios eliminados del orden');
      setServicesOrder(currentOrder);
      updateServicesOrder(currentOrder); // ← Guardar en contexto inmediatamente
    }
  }, [changes.customServices]); // ← Solo cuando cambien los servicios personalizados

  const toggleService = (serviceId: number) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  const handleDeleteService = (serviceId: string) => {
    const fixedServices = ['persona', 'empresas', 'auditoria', 'legales', 'devolucion', 'supercias'];
    const isFixed = fixedServices.includes(serviceId);
    
    if (confirm('¿Estás seguro de eliminar este servicio?')) {
      if (isFixed) {
        // Para servicios fijos, solo removerlos del orden (no del código)
        const newOrder = servicesOrder.filter(id => id !== serviceId);
        setServicesOrder(newOrder);
        updateServicesOrder(newOrder);
        console.log('🗑️ Servicio fijo removido del orden:', serviceId);
      } else {
        // Para servicios personalizados, eliminarlos completamente
        removeCustomService(serviceId);
        console.log('🗑️ Servicio personalizado eliminado:', serviceId);
      }
    }
  };

  // Funciones para drag and drop
  const handleDragStart = (index: number) => (e: React.DragEvent) => {
    if (!editMode) {
      e.preventDefault();
      return;
    }
    
    e.stopPropagation();
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
    
    // Agregar una imagen fantasma personalizada
    const dragImage = document.createElement('div');
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.padding = '20px';
    dragImage.style.background = 'linear-gradient(to right, #9333ea, #3b82f6)';
    dragImage.style.color = 'white';
    dragImage.style.borderRadius = '12px';
    dragImage.style.fontWeight = 'bold';
    dragImage.textContent = '🔄 Moviendo servicio...';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragOver = (index: number) => (e: React.DragEvent) => {
    if (!editMode || draggedIndex === null || draggedIndex === index) return;
    
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    setDragOverIndex(null);
  };

  const handleDrop = (dropIndex: number) => (e: React.DragEvent) => {
    if (!editMode || draggedIndex === null || draggedIndex === dropIndex) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    const newOrder = [...servicesOrder];
    const [draggedItem] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(dropIndex, 0, draggedItem);
    
    setServicesOrder(newOrder);
    updateServicesOrder(newOrder);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.stopPropagation();
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const serviceConfigs: Record<string, any> = {
    persona: {
      imageId: 'service-persona-image',
      imageUrl: personaIcon,
      titleId: 'service-persona-title',
      title: 'Persona',
      descId: 'service-persona-desc',
      desc: 'Servicios contables y tributarios personalizados.',
      items: [
        { id: 'service-persona-item-1', text: 'Declaraciones mensuales' },
        { id: 'service-persona-item-2', text: 'Contabilidad laboral' },
        { id: 'service-persona-item-3', text: 'Declaraciones por tercera edad o discapacidad' },
        { id: 'service-persona-item-4', text: 'Devolución de impuestos' }
      ]
    },
    empresas: {
      imageId: 'service-empresas-image',
      imageUrl: empresasIcon,
      titleId: 'service-empresas-title',
      title: 'Empresas',
      descId: 'service-empresas-desc',
      desc: 'Optimiza tus impuestos y mantén tu contabilidad personal al día. Servicios:',
      items: [
        { id: 'service-empresas-item-1', text: 'Declaraciones de impuestos' },
        { id: 'service-empresas-item-2', text: 'Declaraciones por tercera edad o discapacidad' },
        { id: 'service-empresas-item-3', text: 'Contabilidad laboral individual' }
      ]
    },
    auditoria: {
      imageId: 'service-auditoria-image',
      imageUrl: auditoriaIcon,
      titleId: 'service-auditoria-title',
      title: 'Auditoría Externa',
      descId: 'service-auditoria-desc',
      desc: 'Cumple con la Superintendencia de Compañías sin complicaciones.',
      items: [
        { id: 'service-auditoria-item-1', text: 'Auditoría externa e interna' },
        { id: 'service-auditoria-item-2', text: 'Auditoría de inventarios' },
        { id: 'service-auditoria-item-3', text: 'Informes de cumplimiento' },
        { id: 'service-auditoria-item-4', text: 'Certificaciones contables' }
      ]
    },
    legales: {
      imageId: 'service-legales-image',
      imageUrl: legalesIcon,
      titleId: 'service-legales-title',
      title: 'Legales',
      descId: 'service-legales-desc',
      desc: 'Trámites legales contables sin enredos.',
      items: [
        { id: 'service-legales-item-1', text: 'Constitución de empresas' },
        { id: 'service-legales-item-2', text: 'Reformas societarias' },
        { id: 'service-legales-item-3', text: 'Disolución y cierre de RUC' }
      ]
    },
    devolucion: {
      imageId: 'service-devolucion-image',
      imageUrl: devolucionIcon,
      titleId: 'service-devolucion-title',
      title: 'Devolución de Impuestos',
      descId: 'service-devolucion-desc',
      desc: 'Recupera lo que el SRI te debe.',
      items: [
        { id: 'service-devolucion-item-1', text: 'Devolución por impuesto a la renta' },
        { id: 'service-devolucion-item-2', text: 'Devolución por IVA' },
        { id: 'service-devolucion-item-3', text: 'Gestión de devoluciones por tercera edad o discapacidad' }
      ]
    },
    supercias: {
      imageId: 'service-supercias-image',
      imageUrl: superciasIcon,
      titleId: 'service-supercias-title',
      title: 'Supercias',
      descId: 'service-supercias-desc',
      desc: 'Evita multas con tus obligaciones ante la Superintendencia.',
      items: [
        { id: 'service-supercias-item-1', text: 'Presentación de estados financieros' },
        { id: 'service-supercias-item-2', text: 'Balances iniciales' },
        { id: 'service-supercias-item-3', text: 'Revisión de cumplimiento' }
      ]
    }
  };

  // Renderizar tarjeta de servicio fijo
  const renderFixedService = (serviceId: string) => {
    const config = serviceConfigs[serviceId];
    if (!config) return null;

    return (
      <>
        <div className="flex flex-col items-center mb-6">
          <EditableServiceImage
            id={config.imageId}
            defaultUrl={config.imageUrl}
            alt={config.title}
            className="w-24 h-24 object-contain mb-4"
          />
          <EditableText
            id={config.titleId}
            defaultContent={config.title}
            className="text-2xl font-bold text-center"
            tag="h3"
          />
        </div>
        <EditableText
          id={config.descId}
          defaultContent={config.desc}
          className="text-blue-100 text-center mb-4"
          tag="p"
        />
        <ul className="space-y-2 text-sm">
          {config.items.map((item: any) => (
            <li key={item.id} className="flex items-start gap-2">
              <span className="text-blue-300 mt-1">•</span>
              <EditableText
                id={item.id}
                defaultContent={item.text}
                className="text-white"
                tag="span"
              />
            </li>
          ))}
        </ul>
      </>
    );
  };

  // Renderizar tarjeta de servicio personalizado
  const renderCustomService = (serviceId: string) => {
    const service = changes.customServices.find(s => s.id === serviceId);
    if (!service) return null;

    return (
      <>
        {editMode && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteService(service.id);
            }}
            className="absolute top-4 right-4 p-2 bg-red-500 hover:bg-red-600 rounded-full transition-colors z-10"
            title="Eliminar servicio"
          >
            <Trash2 size={16} />
          </button>
        )}

        <div className="flex flex-col items-center mb-6">
          {service.imageUrl ? (
            <div className="mb-4">
              <EditableServiceImage
                id={`custom-service-${service.id}`}
                defaultUrl={service.imageUrl}
                alt={service.name}
                className="w-24 h-24 object-contain"
                allowResize={true}
              />
            </div>
          ) : (
            <div className="w-24 h-24 flex items-center justify-center mb-4">
              <span className="text-6xl">📋</span>
            </div>
          )}
          <h3 className="text-2xl font-bold text-center">
            {service.name}
          </h3>
        </div>
        <p className="text-blue-100 text-center mb-4">
          {service.description}
        </p>
        {service.items.length > 0 && (
          <ul className="space-y-2 text-sm">
            {service.items.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span className="text-white">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </>
    );
  };

  return (
    <DeletableSection sectionId="services-section" sectionName="Servicios">
      <section id="servicios" className="py-16 bg-gradient-to-br from-slate-100 to-blue-50 relative bg-[rgb(255,255,255)]">
        {/* Indicador de ayuda */}
        {editMode && !draggedIndex && (
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-4 py-2 rounded-lg shadow-md border border-purple-200">
              <GripVertical size={18} className="animate-pulse" />
              <span className="text-sm font-medium">Arrastra las tarjetas para reordenar</span>
            </div>
          </div>
        )}

        {/* Indicador mientras se arrastra */}
        {draggedIndex !== null && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg shadow-2xl animate-bounce">
              <div className="flex items-center gap-3">
                <GripVertical size={24} className="animate-pulse" />
                <span className="font-bold text-lg">
                  Suelta en otra tarjeta para reordenar
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {servicesOrder.map((serviceId, index) => {
              const isFixed = ['persona', 'empresas', 'auditoria', 'legales', 'devolucion', 'supercias'].includes(serviceId);
              const isDragging = draggedIndex === index;
              const isDragOver = dragOverIndex === index;
              
              return (
                <div
                  key={serviceId}
                  draggable={editMode}
                  onDragStart={handleDragStart(index)}
                  onDragOver={handleDragOver(index)}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop(index)}
                  onDragEnd={handleDragEnd}
                  onMouseEnter={() => editMode && setHoveredIndex(index)}
                  onMouseLeave={() => editMode && setHoveredIndex(null)}
                  className={`bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform transition-all duration-300 relative ${
                    isDragging ? 'opacity-40 scale-95 cursor-grabbing' : 
                    isDragOver ? 'ring-4 ring-purple-500 ring-opacity-70 scale-105 bg-gradient-to-br from-purple-700 to-blue-700' :
                    editMode ? 'hover:scale-105 cursor-grab' : 'hover:scale-105'
                  } ${
                    hoveredIndex === index && editMode && !isDragging ? 'ring-2 ring-purple-300' : ''
                  }`}
                >
                  {/* Handle de arrastre - visible solo en modo edición */}
                  {editMode && (
                    <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 z-30 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 transition-all ${
                      isDragging 
                        ? 'bg-purple-700 scale-110' 
                        : 'bg-purple-600 hover:bg-purple-700 hover:scale-110'
                    }`}>
                      <GripVertical size={18} className="text-white" />
                      <span className="text-white text-sm font-semibold">Arrastra</span>
                    </div>
                  )}

                  {/* Botón de eliminar - visible solo en modo edición para TODOS los servicios */}
                  {editMode && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteService(serviceId);
                      }}
                      className="absolute top-4 right-4 z-30 p-2 bg-red-500 hover:bg-red-600 rounded-full shadow-lg transition-all hover:scale-110"
                      title="Eliminar servicio"
                    >
                      <Trash2 size={18} className="text-white" />
                    </button>
                  )}

                  {isFixed ? renderFixedService(serviceId) : renderCustomService(serviceId)}
                </div>
              );
            })}

            {/* Botón para agregar más servicios - solo en modo edición */}
            {editMode && (
              <div 
                onClick={() => setShowAddModal(true)}
                className="bg-gradient-to-br from-[#218089] to-[#134252] rounded-2xl shadow-xl p-8 text-white flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300 border-4 border-dashed border-white/30 min-h-[300px]"
              >
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <Plus size={40} />
                </div>
                <h3 className="text-2xl font-bold text-center">
                  Agregar Servicio
                </h3>
                <p className="text-blue-100 text-center mt-2">
                  Haz clic para agregar un nuevo servicio
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Modal para agregar servicio */}
      <AddServiceModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={addCustomService}
      />
    </DeletableSection>
  );
}