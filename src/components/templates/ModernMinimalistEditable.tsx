import { useState, useCallback, useEffect, useRef } from 'react';
import { Check, Calculator, FileText, TrendingUp, Shield, Users, Building2, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Upload, Plus, GripVertical } from "lucide-react";
import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { EditableColor } from '../editor/EditableColor';
import { DraggableSection } from '../editor/DraggableSection';
import { EditableElementWrapper } from '../editor/EditableElementWrapper';
import { AddServiceModal } from '../editor/AddServiceModal';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { getWhatsAppLinkForPlan } from '../../lib/utils/whatsapp';
import image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4 from 'figma:asset/dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4.png';
import personaIcon from 'figma:asset/e3eb006a26139d3bfc7b4f75f5dd31b3597f611f.png';
import empresasIcon from 'figma:asset/8c5665948baaa16c94c0619965087d4a147f6f9e.png';
import auditoriaIcon from 'figma:asset/7b3c6b6368a9e1f5af91351f750d8eae15307583.png';
import legalesIcon from 'figma:asset/1752777d5b03629391190a6c6f02b14758212591.png';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

type SectionKey = 'header' | 'hero' | 'whychoose' | 'services' | 'pricing' | 'team' | 'testimonials' | 'contactinfo' | 'contactcta' | 'footer';

// Definir el tipo para los items de "Por qué elegirnos"
interface WhyChooseItem {
  id: string;
  icon: 'Shield' | 'TrendingUp' | 'Users' | 'Check' | 'Building2';
  title: string;
  description: string;
}

export function ModernMinimalistEditable() {
  const { editMode, updateSectionOrder, changes, updateImage, updateDynamicListItems, getDynamicListItems, swapSectionLayout, getSectionLayoutSwap, addCustomService, removeCustomService } = useTemplateEditor();
  
  // Ref para el input file oculto
  const heroBgFileInputRef = useRef<HTMLInputElement>(null);

  // 🎯 Estados para drag & drop de columnas en secciones
  const [draggedColumn, setDraggedColumn] = useState<'left' | 'right' | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<'left' | 'right' | null>(null);

  // 🎯 Estado para modal de agregar servicio
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);

  // 🎯 Estado para los items dinámicos de "Por qué elegirnos"
  const defaultWhyChooseItems: WhyChooseItem[] = [
    {
      id: 'whychoose-0',
      icon: 'Shield',
      title: 'Gestión Contable & Tributaria',
      description: 'Manejo integral de tu contabilidad cumpliendo todas las normativas vigentes del SRI.'
    },
    {
      id: 'whychoose-1',
      icon: 'TrendingUp',
      title: 'Análisis Financiero Estratégico',
      description: 'Reportes financieros detallados que te ayudan a tomar decisiones informadas para crecer.'
    },
    {
      id: 'whychoose-2',
      icon: 'Users',
      title: 'Asesoría Personalizada',
      description: 'Atención directa con expertos que entienden las necesidades específicas de tu industria.'
    }
  ];

  // Cargar items guardados o usar los predeterminados (solo en el montaje inicial)
  const [whyChooseItems, setWhyChooseItems] = useState<WhyChooseItem[]>(() => {
    const savedItems = getDynamicListItems('whychoose');
    return savedItems.length > 0 ? savedItems : defaultWhyChooseItems;
  });

  // Sincronizar cambios con el contexto (sin incluir la función en las dependencias)
  useEffect(() => {
    updateDynamicListItems('whychoose', whyChooseItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [whyChooseItems]);

  // Función para obtener el componente de icono
  const getIconComponent = (iconName: string) => {
    const icons = {
      Shield,
      TrendingUp,
      Users,
      Check,
      Building2
    };
    return icons[iconName as keyof typeof icons] || Shield;
  };

  // Función para eliminar un item
  const removeWhyChooseItem = (itemId: string) => {
    setWhyChooseItems(prev => prev.filter(item => item.id !== itemId));
  };

  // Función para agregar un nuevo item
  const addWhyChooseItem = () => {
    const icons: Array<WhyChooseItem['icon']> = ['Shield', 'TrendingUp', 'Users', 'Check', 'Building2'];
    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
    
    const newItem: WhyChooseItem = {
      id: `whychoose-${Date.now()}`,
      icon: randomIcon,
      title: 'Nuevo Beneficio',
      description: 'Describe aquí el nuevo beneficio de tu servicio.'
    };
    
    setWhyChooseItems(prev => [...prev, newItem]);
  };

  // 🎯 Handlers para drag & drop de columnas
  const handleColumnDragStart = (column: 'left' | 'right') => (e: React.DragEvent) => {
    if (!editMode) return;
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('column', column);
    
    // Imagen fantasma invisible
    const dragImage = document.createElement('div');
    dragImage.style.opacity = '0';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleColumnDragOver = (column: 'left' | 'right') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(column);
  };

  const handleColumnDragLeave = (e: React.DragEvent) => {
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !(e.currentTarget as HTMLElement).contains(relatedTarget)) {
      setDragOverColumn(null);
    }
  };

  const handleColumnDrop = (column: 'left' | 'right') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    e.preventDefault();
    
    // Intercambiar columnas
    swapSectionLayout('whychoose');
    
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  const handleColumnDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  // 🎯 Handler para navegación suave dentro de la plantilla
  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  const [sectionOrder, setSectionOrder] = useState<SectionKey[]>([
    'header',
    'hero',
    'whychoose',
    'services',
    'pricing',
    'team',
    'testimonials',
    'contactinfo',
    'contactcta',
    'footer',
  ]);

  // ✅ NUEVO: Cargar el orden guardado desde el contexto al montar el componente
  useEffect(() => {
    if (changes.sectionOrder.length > 0) {
      console.log('📋 Cargando orden guardado de secciones:', changes.sectionOrder);
      setSectionOrder(changes.sectionOrder as SectionKey[]);
    }
  }, []); // Solo ejecutar al montar

  const moveSection = useCallback((dragIndex: number, hoverIndex: number) => {
    setSectionOrder((prevOrder) => {
      const newOrder = [...prevOrder];
      const [movedSection] = newOrder.splice(dragIndex, 1);
      newOrder.splice(hoverIndex, 0, movedSection);
      
      // ✅ NUEVO: Registrar el cambio en el contexto
      updateSectionOrder(newOrder);
      
      return newOrder;
    });
  }, [updateSectionOrder]);

  // Handler para cambiar la imagen de fondo del hero
  const handleHeroBgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar que sea imagen
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido');
      return;
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5MB');
      return;
    }

    // Convertir el archivo a Data URL (base64) para que se pueda mostrar
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        // Actualizar la imagen en el contexto con el data URL
        updateImage('hero-bg', dataUrl, file);
        console.log('✅ Imagen de fondo del hero actualizada:', {
          fileSize: file.size,
          fileType: file.type,
          dataUrlLength: dataUrl.length
        });
        
        // Resetear el input para permitir seleccionar la misma imagen de nuevo si es necesario
        if (heroBgFileInputRef.current) {
          heroBgFileInputRef.current.value = '';
        }
      }
    };
    reader.onerror = (error) => {
      console.error('❌ Error al leer la imagen:', error);
      alert('Error al cargar la imagen. Por favor intenta de nuevo.');
    };
    reader.readAsDataURL(file);
  };

  const renderSection = (sectionId: SectionKey, index: number) => {
    const sectionComponents: Record<SectionKey, JSX.Element> = {
      header: (
        <EditableColor id="header-bg" defaultColor="#ffffff" type="background">
          <header className="bg-white border-b border-gray-200 fixed top-16 left-0 right-0 z-40">
            <div className="container mx-auto p-[16px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <EditableImage
                    id="logo"
                    defaultUrl={logoSri}
                    alt="El Contador EC Logo"
                    className="w-50 h-12 object-contain"
                    allowResize={true}
                    maxWidth={500}
                    maxHeight={500}
                  />
                </div>
                <nav className="hidden md:flex items-center gap-8">
                  <a 
                    href="#mm-inicio" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-inicio')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="nav-inicio" defaultContent="Inicio" />
                  </a>
                  <a 
                    href="#mm-servicios" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-servicios')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="nav-servicios" defaultContent="Servicios" />
                  </a>
                  <a 
                    href="#mm-precios" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-precios')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="nav-precios" defaultContent="Precios" />
                  </a>
                  <a 
                    href="#mm-equipo" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-equipo')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="nav-equipo" defaultContent="Equipo" />
                  </a>
                  <EditableColor id="nav-cta-bg" defaultColor="#218089" type="background" className="px-6 py-2 rounded-full hover:bg-[#134252] transition-colors">
                    <a 
                      href="#mm-contacto" 
                      onClick={(e) => handleSmoothScroll(e, 'mm-contacto')}
                      className="text-white cursor-pointer"
                    >
                      <EditableText id="nav-contactar" defaultContent="Contactar" />
                    </a>
                  </EditableColor>
                </nav>
              </div>
            </div>
          </header>
        </EditableColor>
      ),
      hero: (
        <section id="mm-inicio" className="relative h-[600px] flex items-center justify-center text-center overflow-hidden">
          {/* Imagen de fondo editable */}
          <div className="absolute inset-0 w-full h-full">
            <EditableImage
              id="hero-bg"
              defaultUrl="https://images.unsplash.com/photo-1565688527174-775059ac429c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjYwODUwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Equipo profesional de contadores"
              className="w-full h-full object-cover"
              isBackground={true}
            />
          </div>
          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          {/* Contenido del hero */}
          <div className="relative z-20 container mx-auto px-4 text-white">
            <EditableElementWrapper elementId="hero-badge" elementType="text">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Calculator className="size-5" />
                <span className="text-sm">
                  <EditableText id="hero-badge" defaultContent="Servicios Contables Profesionales" />
                </span>
              </div>
            </EditableElementWrapper>
            
            <EditableElementWrapper elementId="hero-title" elementType="text">
              <h1 className="text-5xl md:text-6xl mb-6 max-w-4xl mx-auto">
                <EditableText id="hero-title" defaultContent="El Contador EC" />
              </h1>
            </EditableElementWrapper>
            
            <EditableElementWrapper elementId="hero-subtitle" elementType="text">
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-95">
                <EditableText id="hero-subtitle" defaultContent="Asesoría contable y tributaria confiable para hacer crecer tu negocio" />
              </p>
            </EditableElementWrapper>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <EditableElementWrapper elementId="hero-cta1" elementType="button">
                <EditableColor id="hero-cta1-bg" defaultColor="#ffffff" type="background" className="px-8 py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2">
                  <EditableColor id="hero-cta1-text" defaultColor="#218089" type="text">
                    <a 
                      href="#mm-contacto"
                      onClick={(e) => handleSmoothScroll(e, 'mm-contacto')}
                      className="cursor-pointer"
                    >
                      <span>
                        <EditableText id="hero-cta1" defaultContent="Solicitar Consultoría" />
                      </span>
                    </a>
                  </EditableColor>
                </EditableColor>
              </EditableElementWrapper>
              
              <EditableElementWrapper elementId="hero-cta2" elementType="button">
                <a 
                  href="#mm-precios" 
                  onClick={(e) => handleSmoothScroll(e, 'mm-precios')}
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    <EditableText id="hero-cta2" defaultContent="Ver Planes" />
                  </span>
                </a>
              </EditableElementWrapper>
            </div>
            
            {/* Botón para cambiar imagen de fondo - Solo visible en modo editor */}
            {editMode && (
              <>
                {/* Input file oculto */}
                <input
                  ref={heroBgFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleHeroBgChange}
                  className="hidden"
                />
                {/* Botón visible */}
                <button
                  onClick={() => heroBgFileInputRef.current?.click()}
                  className="mt-6 bg-[rgba(255,255,255,0.21)] hover:bg-blue-700 text-white px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-105"
                >
                  <Upload className="size-5" />
                  <span>Cambiar Imagen de Fondo</span>
                </button>
              </>
            )}
          </div>
        </section>
      ),
      whychoose: (
        <EditableColor id="whychoose-bg" defaultColor="#f9fafb" type="background">
          <section className="p-[0px]">
            <div className="container mx-auto px-4 py-20">
              <div className={`grid md:grid-cols-2 gap-12 items-center ${getSectionLayoutSwap('whychoose') ? 'md:flex md:flex-row-reverse' : ''}`}>
                <div 
                  className={`relative transition-all group ${
                    editMode 
                      ? `cursor-move border-2 rounded-lg p-4 ${
                          draggedColumn === 'left' ? 'opacity-50' : ''
                        } ${
                          dragOverColumn === 'left' ? 'border-purple-500 bg-purple-50 scale-105' : 'border-gray-300'
                        }` 
                      : ''
                  }`}
                  draggable={editMode}
                  onDragStart={handleColumnDragStart('left')}
                  onDragOver={handleColumnDragOver('left')}
                  onDragLeave={handleColumnDragLeave}
                  onDrop={handleColumnDrop('left')}
                  onDragEnd={handleColumnDragEnd}
                >
                  {/* Indicador de arrastre */}
                  {editMode && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <GripVertical size={14} />
                      Arrastra para intercambiar
                    </div>
                  )}
                  <EditableImage
                    id="whychoose-image"
                    defaultUrl={image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4}
                    alt="Contador profesional"
                    className="relative rounded-2xl w-full"
                    allowResize={true}
                    maxWidth={800}
                    maxHeight={800}
                  />
                </div>
                <div 
                  className={`relative transition-all group ${
                    editMode 
                      ? `cursor-move border-2 rounded-lg p-4 ${
                          draggedColumn === 'right' ? 'opacity-50' : ''
                        } ${
                          dragOverColumn === 'right' ? 'border-purple-500 bg-purple-50 scale-105' : 'border-gray-300'
                        }` 
                      : ''
                  }`}
                  draggable={editMode}
                  onDragStart={handleColumnDragStart('right')}
                  onDragOver={handleColumnDragOver('right')}
                  onDragLeave={handleColumnDragLeave}
                  onDrop={handleColumnDrop('right')}
                  onDragEnd={handleColumnDragEnd}
                >
                  {/* Indicador de arrastre */}
                  {editMode && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <GripVertical size={14} />
                      Arrastra para intercambiar
                    </div>
                  )}
                  <EditableElementWrapper elementId="whychoose-title-wrapper" elementType="text">
                    <EditableColor id="whychoose-title-color" defaultColor="#134252" type="text">
                      <h2 className="text-4xl mb-6">
                        <EditableText id="whychoose-title" defaultContent="¿Por qué elegir El Contador EC?" />
                      </h2>
                    </EditableColor>
                  </EditableElementWrapper>
                  
                  <EditableElementWrapper elementId="whychoose-description-wrapper" elementType="text">
                    <p className="text-gray-600 mb-8">
                      <EditableText id="whychoose-description" defaultContent="Somos un equipo de profesionales comprometidos con el éxito financiero de tu empresa, brindando soluciones contables personalizadas y confiables." />
                    </p>
                  </EditableElementWrapper>
                  
                  <div className="space-y-6">
                    {/* Renderizar items dinámicamente */}
                    {whyChooseItems.map((item, index) => {
                      const IconComponent = getIconComponent(item.icon);
                      return (
                        <EditableElementWrapper 
                          key={item.id} 
                          elementId={item.id} 
                          elementType="list-item"
                          onDelete={() => removeWhyChooseItem(item.id)}
                        >
                          <div className="flex gap-4">
                            <EditableColor 
                              id={`whychoose-icon-bg-${index}`} 
                              defaultColor="#218089" 
                              type="background"
                              isIcon={true}
                              currentIcon={item.icon}
                              onIconChange={(iconName) => {
                                setWhyChooseItems(prev => prev.map(it => 
                                  it.id === item.id ? { ...it, icon: iconName } : it
                                ));
                              }}
                            >
                              <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                                <IconComponent className="size-6 text-white" />
                              </div>
                            </EditableColor>
                            <div>
                              <EditableColor id={`whychoose-item-title-color-${index}`} defaultColor="#134252" type="text">
                                <h3 className="text-lg mb-2">
                                  <EditableText id={`whychoose-item-title-${index}`} defaultContent={item.title} />
                                </h3>
                              </EditableColor>
                              <p className="text-gray-600 text-sm">
                                <EditableText id={`whychoose-item-desc-${index}`} defaultContent={item.description} />
                              </p>
                            </div>
                          </div>
                        </EditableElementWrapper>
                      );
                    })}
                    
                    {/* Botón para agregar nuevo item - Solo visible en modo editor */}
                    {editMode && (
                      <button
                        onClick={addWhyChooseItem}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-[#218089] rounded-lg text-[#218089] hover:bg-[#218089]/10 transition-colors group"
                      >
                        <Plus className="size-5 group-hover:scale-110 transition-transform" />
                        <span className="font-medium">Agregar Beneficio</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      services: (
        <EditableColor id="services-bg" defaultColor="#ffffff" type="background">
          <section id="mm-servicios" className="py-20 m-[0px]">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <EditableElementWrapper elementId="services-title" elementType="text">
                  <EditableColor id="services-title-color" defaultColor="#134252" type="text">
                    <h2 className="text-4xl mb-4">
                      <EditableText id="services-title" defaultContent="Soluciones Contables para Personas, Empresas y Auditorías" />
                    </h2>
                  </EditableColor>
                </EditableElementWrapper>
                
                <EditableElementWrapper elementId="services-subtitle" elementType="text">
                  <p className="text-gray-600 max-w-3xl mx-auto">
                    <EditableText id="services-subtitle" defaultContent="Ofrecemos servicios integrales adaptados a cada etapa de tu negocio" />
                  </p>
                </EditableElementWrapper>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Servicios predefinidos */}
                {[
                  { id: 'finanzas', title: 'Finanzas', description: 'Gestión financiera completa con reportes mensuales, análisis de flujo de caja y proyecciones.', image: personaIcon },
                  { id: 'empresas', title: 'Empresas', description: 'Servicios contables para empresas de todos los tamaños, incluyendo nómina y cumplimiento.', image: empresasIcon },
                  { id: 'auditoria', title: 'Auditoría Externa', description: 'Auditorías independientes y objetivas que garantizan la transparencia de tus estados financieros.', image: auditoriaIcon },
                  { id: 'declaraciones', title: 'Declaraciones', description: 'Preparación y presentación de declaraciones tributarias mensuales y anuales ante el SRI.', image: legalesIcon },
                  { id: 'consultoria', title: 'Consultoría', description: 'Asesoría estratégica para optimizar tu carga tributaria y mejorar la rentabilidad.', image: personaIcon },
                  { id: 'capacitacion', title: 'Capacitación', description: 'Formación continua para tu equipo en temas contables, tributarios y financieros.', image: personaIcon }
                ].map((solution, index) => (
                  <EditableElementWrapper 
                    key={solution.id} 
                    elementId={`service-card-${solution.id}`} 
                    elementType="card"
                    onDelete={() => {
                      if (confirm('¿Estás seguro de eliminar este servicio?')) {
                        // Los servicios predefinidos se pueden eliminar visualmente
                        console.log('Servicio eliminado:', solution.id);
                      }
                    }}
                  >
                    <div 
                      className="bg-gradient-to-br from-[#134252] to-[#218089] p-8 rounded-2xl text-white hover:scale-105 transition-transform shadow-xl group text-center flex flex-col items-center"
                    >
                      <EditableImage
                        id={`service-icon-${solution.id}`}
                        defaultUrl={solution.image}
                        alt={solution.title}
                        className="size-32 mb-4 group-hover:scale-110 transition-transform object-contain"
                        allowResize={true}
                        maxWidth={200}
                        maxHeight={200}
                      />
                      <h3 className="text-xl mb-3">
                        <EditableText id={`service-title-${solution.id}`} defaultContent={solution.title} />
                      </h3>
                      <p className="text-white/90 text-sm leading-relaxed">
                        <EditableText id={`service-desc-${solution.id}`} defaultContent={solution.description} />
                      </p>
                    </div>
                  </EditableElementWrapper>
                ))}

                {/* Servicios personalizados */}
                {changes.customServices.map((service) => (
                  <EditableElementWrapper 
                    key={service.id} 
                    elementId={service.id} 
                    elementType="card"
                    onDelete={() => {
                      if (confirm('¿Estás seguro de eliminar este servicio personalizado?')) {
                        removeCustomService(service.id);
                      }
                    }}
                  >
                    <div 
                      className="bg-gradient-to-br from-[#134252] to-[#218089] p-8 rounded-2xl text-white hover:scale-105 transition-transform shadow-xl group text-center flex flex-col items-center"
                    >
                      <EditableImage
                        id={`service-icon-${service.id}`}
                        defaultUrl={service.imageUrl || personaIcon}
                        alt={service.name}
                        className="size-32 mb-4 group-hover:scale-110 transition-transform object-contain"
                        allowResize={true}
                        maxWidth={200}
                        maxHeight={200}
                      />
                      <h3 className="text-xl mb-3">
                        <EditableText id={`service-title-${service.id}`} defaultContent={service.name} />
                      </h3>
                      <p className="text-white/90 text-sm leading-relaxed">
                        <EditableText id={`service-desc-${service.id}`} defaultContent={service.description} />
                      </p>
                    </div>
                  </EditableElementWrapper>
                ))}

                {/* Botón para agregar servicio - Solo visible en modo editor */}
                {editMode && (
                  <div 
                    onClick={() => setShowAddServiceModal(true)}
                    className="bg-gradient-to-br from-[#218089] to-[#134252] p-8 rounded-2xl text-white flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300 border-4 border-dashed border-white/30 min-h-[300px] shadow-xl"
                  >
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                      <Plus size={40} />
                    </div>
                    <h3 className="text-2xl mb-2">
                      Agregar Servicio
                    </h3>
                    <p className="text-white/80 text-sm text-center">
                      Haz clic para crear un nuevo servicio
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      pricing: (
        <section id="mm-precios" className="p-[0px] bg-gradient-to-b from-gray-50 to-white">
          <div className="container px-4 m-[0px] mx-[0px] my-[120px]">
            <div className="text-center mb-16">
              <div className="inline-block bg-blue-100 text-[#218089] px-4 py-2 rounded-full mb-4 text-sm">
                <EditableText id="pricing-badge" defaultContent="Precios Transparentes" />
              </div>
              <EditableColor id="pricing-title-color" defaultColor="#134252" type="text">
                <h2 className="text-4xl mb-4">
                  <EditableText id="pricing-title" defaultContent="Mantén tu Empresa en Orden con Nuestras Soluciones" />
                </h2>
              </EditableColor>
              <p className="text-gray-600 max-w-2xl mx-auto">
                <EditableText id="pricing-subtitle" defaultContent="Elige el plan que mejor se adapte a las necesidades de tu negocio" />
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Plan 1 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 hover:border-[#218089] transition-all">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <Shield className="size-8 text-[#218089]" />
                  </div>
                  <h3 className="text-2xl mb-2 text-[#134252]">
                    <EditableText id="plan1-name" defaultContent="Auditoría Externa" />
                  </h3>
                  <p className="text-gray-600 text-sm">
                    <EditableText id="plan1-tagline" defaultContent="Auditorías independientes" />
                  </p>
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-gray-500 mb-1">Desde</div>
                  <div className="text-5xl text-[#134252]">
                    <EditableText id="plan1-price" defaultContent="$600" />
                  </div>
                  <div className="text-gray-500 text-sm">Por proyecto</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Auditoría de estados financieros",
                    "Revisión de controles internos",
                    "Informe detallado de hallazgos",
                    "Recomendaciones de mejora",
                    "Cumplimiento normativo"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="size-5 text-[#218089] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        <EditableText id={`plan1-feature-${i}`} defaultContent={feature} />
                      </span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-white border-2 border-[#218089] text-[#218089] py-3 rounded-full hover:bg-[#218089] hover:text-white transition-colors" onClick={() => window.open(getWhatsAppLinkForPlan('auditoria'), '_blank')}>
                  <EditableText id="plan1-cta" defaultContent="Contactar un Asesor" />
                </button>
              </div>

              {/* Plan 2 - Featured */}
              <div className="bg-gradient-to-br from-[#134252] to-[#218089] rounded-2xl shadow-2xl p-8 text-white transform scale-105 relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff5459] text-white px-6 py-1 rounded-full text-sm">
                  <EditableText id="plan2-badge" defaultContent="Más Popular" />
                </div>
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                    <Building2 className="size-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-2">
                    <EditableText id="plan2-name" defaultContent="Flores Empresas" />
                  </h3>
                  <p className="text-white/90 text-sm">
                    <EditableText id="plan2-tagline" defaultContent="Gestión contable completa" />
                  </p>
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-white/70 mb-1">Desde</div>
                  <div className="text-5xl">
                    <EditableText id="plan2-price" defaultContent="$150" />
                  </div>
                  <div className="text-white/70 text-sm">Mensual</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Contabilidad mensual completa",
                    "Declaraciones de impuestos",
                    "Anexos y reportes SRI",
                    "Asesoría tributaria ilimitada",
                    "Análisis financiero mensual",
                    "Soporte prioritario"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="size-5 text-white flex-shrink-0 mt-0.5" />
                      <span className="text-white/95">
                        <EditableText id={`plan2-feature-${i}`} defaultContent={feature} />
                      </span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-white text-[#218089] py-3 rounded-full hover:bg-gray-100 transition-colors" onClick={() => window.open(getWhatsAppLinkForPlan('empresas'), '_blank')}>
                  <EditableText id="plan2-cta" defaultContent="Contactar un Asesor" />
                </button>
              </div>

              {/* Plan 3 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 hover:border-[#218089] transition-all">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <Users className="size-8 text-[#218089]" />
                  </div>
                  <h3 className="text-2xl mb-2 text-[#134252]">
                    <EditableText id="plan3-name" defaultContent="Pequeños" />
                  </h3>
                  <p className="text-gray-600 text-sm">
                    <EditableText id="plan3-tagline" defaultContent="Para emprendedores" />
                  </p>
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-gray-500 mb-1">Desde</div>
                  <div className="text-5xl text-[#134252]">
                    <EditableText id="plan3-price" defaultContent="$120" />
                  </div>
                  <div className="text-gray-500 text-sm">Mensual</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Facturación electrónica",
                    "Declaraciones básicas",
                    "Anexo transaccional",
                    "Asesoría contable mensual",
                    "Revisión de gastos"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Check className="size-5 text-[#218089] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">
                        <EditableText id={`plan3-feature-${i}`} defaultContent={feature} />
                      </span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-white border-2 border-[#218089] text-[#218089] py-3 rounded-full hover:bg-[#218089] hover:text-white transition-colors" onClick={() => window.open(getWhatsAppLinkForPlan('pequenos'), '_blank')}>
                  <EditableText id="plan3-cta" defaultContent="Contactar un Asesor" />
                </button>
              </div>
            </div>
          </div>
        </section>
      ),
      team: (
        <EditableColor id="team-bg" defaultColor="#134252" type="background">
          <section id="mm-equipo" className="py-20 text-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl mb-4">
                  <EditableText id="team-title" defaultContent="Conoce a Nuestro Equipo" />
                </h2>
                <p className="text-white/80 max-w-2xl mx-auto">
                  <EditableText id="team-subtitle" defaultContent="Profesionales certificados comprometidos con tu éxito financiero" />
                </p>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { name: 'María González', role: 'Contadora CPA', image: "https://images.unsplash.com/photo-1736939681295-bb2e6759dddc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
                  { name: 'Carlos Mendoza', role: 'Auditor Senior', image: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
                  { name: 'Ana Rodríguez', role: 'Asesora Tributaria', image: "https://images.unsplash.com/photo-1713947503588-8ff8196dc4a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
                  { name: 'Luis Torres', role: 'Contador Financiero', image: "https://images.unsplash.com/photo-1619418602850-35ad20aa1700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" }
                ].map((member, index) => (
                  <div key={index} className="group">
                    <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                      <EditableImage
                        id={`team-member-image-${index}`}
                        defaultUrl={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        allowResize={true}
                        maxWidth={600}
                        maxHeight={800}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#134252] to-transparent opacity-60"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-lg mb-1">
                          <EditableText id={`team-member-name-${index}`} defaultContent={member.name} />
                        </h3>
                        <p className="text-white/80 text-sm">
                          <EditableText id={`team-member-role-${index}`} defaultContent={member.role} />
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      testimonials: (
        <EditableColor id="testimonials-bg" defaultColor="#ffffff" type="background">
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <EditableColor id="testimonials-title-color" defaultColor="#134252" type="text">
                  <h2 className="text-4xl mb-4">
                    <EditableText id="testimonials-title" defaultContent="Lo que dicen nuestros clientes" />
                  </h2>
                </EditableColor>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  <EditableText id="testimonials-subtitle" defaultContent="Testimonios reales de empresas que confiaron en nosotros" />
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { image: "https://images.unsplash.com/photo-1574085727801-3992ff7ab11b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", name: "Restaurant El Sabor", text: "Excelente servicio. Nos ayudaron a organizar toda nuestra contabilidad." },
                  { image: "https://images.unsplash.com/photo-1650784854790-fb6c2ed400d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", name: "Tech Solutions SAS", text: "Profesionales confiables que siempre están disponibles para asesorarnos." },
                  { image: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", name: "Importadora XYZ", text: "Gracias a ellos, nuestras declaraciones siempre están al día y sin problemas." }
                ].map((testimonial, index) => (
                  <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                    <div className="aspect-video relative overflow-hidden">
                      <EditableImage
                        id={`testimonial-image-${index}`}
                        defaultUrl={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        allowResize={true}
                        maxWidth={800}
                        maxHeight={600}
                      />
                      <div className="absolute inset-0 bg-[#218089]/20"></div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-700 mb-4 italic">
                        "<EditableText id={`testimonial-text-${index}`} defaultContent={testimonial.text} />"
                      </p>
                      <EditableColor id={`testimonial-name-color-${index}`} defaultColor="#134252" type="text">
                        <p>
                          <EditableText id={`testimonial-name-${index}`} defaultContent={testimonial.name} />
                        </p>
                      </EditableColor>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      contactinfo: (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <EditableColor id="contactinfo-title-color" defaultColor="#134252" type="text">
                <h2 className="text-4xl mb-4">
                  <EditableText id="contactinfo-title" defaultContent="Encuéntranos" />
                </h2>
              </EditableColor>
              <p className="text-gray-600 max-w-2xl mx-auto">
                <EditableText id="contactinfo-subtitle" defaultContent="Visítanos en nuestra oficina o contáctanos por los medios de tu preferencia" />
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Contact Information Column */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl mb-6 text-[#134252]">
                    <EditableText id="contactinfo-section-title" defaultContent="Información de Contacto" />
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <EditableColor id="contactinfo-phone-icon-bg" defaultColor="#218089" type="background">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                          <Phone className="size-6 text-white" />
                        </div>
                      </EditableColor>
                      <div>
                        <h4 className="text-lg mb-1 text-[#134252]">
                          <EditableText id="contactinfo-phone-title" defaultContent="Teléfono" />
                        </h4>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-phone1" defaultContent="+593 99 999 9999" />
                        </p>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-phone2" defaultContent="+593 2 XXX XXXX" />
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <EditableColor id="contactinfo-email-icon-bg" defaultColor="#218089" type="background">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                          <Mail className="size-6 text-white" />
                        </div>
                      </EditableColor>
                      <div>
                        <h4 className="text-lg mb-1 text-[#134252]">
                          <EditableText id="contactinfo-email-title" defaultContent="Email" />
                        </h4>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-email1" defaultContent="info@elcontadorec.com" />
                        </p>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-email2" defaultContent="contacto@elcontadorec.com" />
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <EditableColor id="contactinfo-address-icon-bg" defaultColor="#218089" type="background">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                          <MapPin className="size-6 text-white" />
                        </div>
                      </EditableColor>
                      <div>
                        <h4 className="text-lg mb-1 text-[#134252]">
                          <EditableText id="contactinfo-address-title" defaultContent="Dirección" />
                        </h4>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-address1" defaultContent="Av. Amazonas N21-147 y Roca" />
                        </p>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-address2" defaultContent="Edificio Rio Amazonas, Piso 5" />
                        </p>
                        <p className="text-gray-600">
                          <EditableText id="contactinfo-address3" defaultContent="Quito, Ecuador" />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <h4 className="text-lg mb-4 text-[#134252]">
                    <EditableText id="contactinfo-schedule-title" defaultContent="Horario de Atención" />
                  </h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>
                        <EditableText id="schedule-weekdays" defaultContent="Lunes - Viernes:" />
                      </span>
                      <span className="text-[#134252]">
                        <EditableText id="schedule-weekdays-hours" defaultContent="8:00 AM - 6:00 PM" />
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>
                        <EditableText id="schedule-saturday" defaultContent="Sábados:" />
                      </span>
                      <span className="text-[#134252]">
                        <EditableText id="schedule-saturday-hours" defaultContent="9:00 AM - 1:00 PM" />
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>
                        <EditableText id="schedule-sunday" defaultContent="Domingos:" />
                      </span>
                      <span className="text-gray-400">
                        <EditableText id="schedule-sunday-hours" defaultContent="Cerrado" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Column */}
              <div className="h-full min-h-[500px]">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7938094347805!2d-78.48892492426884!3d-0.18036069977073967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a0a98db5ec7%3A0x8e1e0b7e5b3a5c6e!2sAv.%20Amazonas%2C%20Quito%20170143%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1702000000000!5m2!1ses!2sec"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '500px' }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación El Contador EC"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
      contactcta: (
        <EditableColor id="contactcta-bg" defaultColor="#134252" type="background">
          <section id="mm-contacto" className="py-20 text-white">
            <div className="container mx-auto px-4 text-center">
              <EditableElementWrapper elementId="contactcta-title" elementType="text">
                <h2 className="text-4xl mb-6">
                  <EditableText id="contactcta-title" defaultContent="¿Listo para ordenar tus finanzas?" />
                </h2>
              </EditableElementWrapper>
              
              <EditableElementWrapper elementId="contactcta-subtitle" elementType="text">
                <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                  <EditableText id="contactcta-subtitle" defaultContent="Agenda una consultoría gratuita y descubre cómo podemos ayudarte" />
                </p>
              </EditableElementWrapper>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <EditableElementWrapper elementId="contactcta-whatsapp-btn" elementType="button">
                  <a href={getWhatsAppLinkForPlan('plan2')} className="bg-[#25D366] text-white px-8 py-4 rounded-full hover:bg-[#20BA5A] transition-colors inline-flex items-center justify-center gap-2">
                    <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <EditableText id="contactcta-whatsapp" defaultContent="Escribir por WhatsApp" />
                  </a>
                </EditableElementWrapper>
                
                <EditableElementWrapper elementId="contactcta-email-btn" elementType="button">
                  <EditableColor id="contactcta-email-bg" defaultColor="#ffffff" type="background" className="px-8 py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2">
                    <EditableColor id="contactcta-email-text" defaultColor="#218089" type="text">
                      <a href="mailto:info@elcontadorec.com">
                        <Mail className="size-5" />
                        <EditableText id="contactcta-email" defaultContent="Enviar Email" />
                      </a>
                    </EditableColor>
                  </EditableColor>
                </EditableElementWrapper>
              </div>
            </div>
          </section>
        </EditableColor>
      ),
      footer: (
        <EditableColor id="footer-bg" defaultColor="#0a1f28" type="background">
          <footer className="text-white py-12">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <img src={image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4} alt="El Contador EC" className="h-8" />
                  </div>
                  <p className="text-white/70 text-sm">
                    <EditableText id="footer-tagline" defaultContent="Tu aliado estratégico en servicios contables y tributarios" />
                  </p>
                </div>
                <div>
                  <h4 className="mb-4">
                    <EditableText id="footer-col1-title" defaultContent="Servicios" />
                  </h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-service-1" defaultContent="Contabilidad" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-service-2" defaultContent="Auditoría" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-service-3" defaultContent="Consultoría" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-service-4" defaultContent="Declaraciones" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4">
                    <EditableText id="footer-col2-title" defaultContent="Empresa" />
                  </h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-company-1" defaultContent="Nosotros" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-company-2" defaultContent="Equipo" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-company-3" defaultContent="Blog" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="footer-company-4" defaultContent="Contacto" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4">
                    <EditableText id="footer-col3-title" defaultContent="Contacto" />
                  </h4>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li className="flex items-start gap-2">
                      <Phone className="size-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <EditableText id="footer-phone" defaultContent="+593 99 999 9999" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Mail className="size-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <EditableText id="footer-email" defaultContent="info@elcontadorec.com" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="size-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <EditableText id="footer-location" defaultContent="Quito, Ecuador" />
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-white/70">
                  <EditableText id="footer-copyright" defaultContent="© 2024 El Contador EC. Todos los derechos reservados." />
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Facebook className="size-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Instagram className="size-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                    <Linkedin className="size-5" />
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </EditableColor>
      ),
    };

    const content = sectionComponents[sectionId];
    
    // Header y Footer son secciones fijas que no se pueden mover
    if (sectionId === 'header' || sectionId === 'footer') {
      return <div key={sectionId}>{content}</div>;
    }

    return (
      <DraggableSection
        key={sectionId}
        id={sectionId}
        index={index}
        onMove={moveSection}
        sectionName={sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}
      >
        {content}
      </DraggableSection>
    );
  };

  return (
    <div className="min-h-screen bg-white pt-32 p-[0px]">
      {sectionOrder.map((sectionId, index) => renderSection(sectionId, index))}

      {/* WhatsApp Floating Button */}
      <a
        href={getWhatsAppLinkForPlan('consultoria')}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20BA5A] transition-all z-50 hover:scale-110"
        title="Contáctanos por WhatsApp"
      >
        <svg className="size-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      {/* Modal para agregar servicio */}
      <AddServiceModal
        isOpen={showAddServiceModal}
        onClose={() => setShowAddServiceModal(false)}
        onSave={addCustomService}
      />
    </div>
  );
}