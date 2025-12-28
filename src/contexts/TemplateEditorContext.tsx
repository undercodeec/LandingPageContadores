import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ColumnLayout } from '../components/editor/ColumnLayoutSelector';
import { saveSiteContent, SiteContent } from '../services/siteService';
import { useAuth } from './AuthContext';

interface TextChange {
  id: string;
  content: string;
}

interface ImageChange {
  id: string;
  url: string;
  file?: File;
}

interface ImageSize {
  width: number;
  height: number;
}

interface ColorChange {
  id: string;
  color: string;
}

export interface ButtonAction {
  type: 'phone' | 'whatsapp' | 'redirect';
  phoneNumber?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  redirectUrl?: string;
}

interface TextStyle {
  fontSize?: string;
  color?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
}

interface Widget {
  id: string;
  type: 'text' | 'image' | 'video' | 'button';
  content: string;
  insertAfter: string; // ID del elemento después del cual se inserta
  url?: string; // Para imágenes y videos
  buttonColor?: string; // Para botones
  buttonAction?: ButtonAction; // Para botones
}

// Interfaces para secciones personalizadas con columnas
export interface SectionWidget {
  id: string;
  type: 'text' | 'image' | 'video';
  content: string;
}

export interface SectionColumn {
  id: string;
  width: string;
  widgets: SectionWidget[];
}

interface CustomSection {
  id: string;
  layout: ColumnLayout;
  position: number;
  columns?: SectionColumn[]; // Contenido de las columnas
}

export interface CustomService {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  items: string[]; // Lista de items del servicio
}

export interface SocialNetwork {
  id: string;
  type: string;
  url: string;
}

export interface ContactInfo {
  id: string;
  type: string;
  label: string;
  content: string;
  color?: string;
}

// 🆕 Interface para items dinámicos de listas editables
export interface DynamicListItem {
  id: string;
  icon?: string;
  title: string;
  description: string;
  imageUrl?: string;
}

interface TemplateChanges {
  texts: Record<string, string>;
  images: Record<string, { url: string; file?: File }>;
  imageSizes: Record<string, ImageSize>;
  videos: Record<string, { url: string; file?: File }>; // 🆕 Nuevo: videos editables
  colors: Record<string, string>;
  textStyles: Record<string, TextStyle>;
  buttonActions: Record<string, ButtonAction>;
  widgets: Widget[];
  sections: CustomSection[];
  customServices: CustomService[]; // Nuevos servicios agregados
  serviceImages: Record<string, { url: string; file?: File }>; // Imágenes de servicios editadas
  serviceImageSizes: Record<string, ImageSize>; // Tamaños de imágenes de servicios
  deletedSections: string[]; // IDs de secciones eliminadas
  deletedElements: string[]; // IDs de elementos individuales eliminados (textos, botones, imágenes)
  sectionOrder: string[]; // Nuevo: orden de las secciones de la plantilla principal
  sectionReorderCount: number; // Nuevo: contador de reordenamientos de secciones principales
  layoutSwaps: Record<string, boolean>; // Nuevo: intercambios de layout de secciones (sectionId -> isSwapped)
  servicesOrder: string[]; // Nuevo: orden de los servicios dentro de ServicesSection
  servicesReorderCount: number; // Nuevo: contador de reordenamientos de servicios
  socialNetworks: SocialNetwork[]; // Nuevo: redes sociales personalizadas
  contactInfo: ContactInfo[]; // Nuevo: información de contacto personalizada
  dynamicListItems: Record<string, DynamicListItem[]>; // 🆕 Nuevo: items dinámicos de listas editables
  iconChanges: Record<string, string>; // 🆕 Nuevo: cambios de iconos (elementId -> iconName)
  changeTimestamp: number; // Timestamp del último cambio para forzar detección de cambios nuevos
}

interface TemplateEditorContextType {
  editMode: boolean;
  toggleEditMode: () => void;
  changes: TemplateChanges;
  updateText: (id: string, content: string) => void;
  updateImage: (id: string, url: string, file?: File) => void;
  updateImageSize: (id: string, size: ImageSize) => void;
  updateVideo: (id: string, url: string, file?: File) => void; // 🆕 Nueva: actualizar videos
  updateColor: (id: string, color: string) => void;
  updateTextStyle: (id: string, style: TextStyle) => void;
  updateButtonAction: (id: string, action: ButtonAction) => void;
  addWidget: (widget: Omit<Widget, 'id'>) => void;
  updateWidget: (id: string, updates: Partial<Widget>) => void;
  removeWidget: (id: string) => void;
  addSection: (section: Omit<CustomSection, 'id'>) => void;
  updateSection: (id: string, updates: Partial<CustomSection>) => void;
  updateSectionContent: (id: string, columns: SectionColumn[]) => void; // ✅ Nueva: actualizar contenido de secciones
  removeSection: (id: string) => void;
  reorderSections: (dragIndex: number, hoverIndex: number) => void; // Nueva función para reordenar secciones
  updateSectionOrder: (newOrder: string[]) => void; // Nueva función para actualizar orden de secciones principales
  updateServicesOrder: (newOrder: string[]) => void; // Nueva función para actualizar orden de servicios
  addCustomService: (service: Omit<CustomService, 'id'>) => void; // Nueva función
  updateCustomService: (id: string, updates: Partial<CustomService>) => void; // Nueva función
  removeCustomService: (id: string) => void; // Nueva función
  updateServiceImage: (serviceId: string, url: string, file?: File) => void; // Nueva función
  updateServiceImageSize: (serviceId: string, size: ImageSize) => void; // Nueva función
  toggleLayoutSwap: (sectionId: string) => void; // Nueva función para intercambiar layouts
  swapSectionLayout: (sectionId: string) => void; // 🆕 Nueva función para intercambiar layouts de secciones
  deleteElement: (id: string, type: 'section' | 'element') => void; // Nueva función para marcar elementos como eliminados
  updateSocialNetworks: (networks: SocialNetwork[]) => void; // Nueva
  updateContactInfo: (contacts: ContactInfo[]) => void; // Nueva
  updateDynamicListItems: (sectionId: string, items: DynamicListItem[]) => void; // 🆕 Nueva función para actualizar items dinámicos de listas
  updateIcon: (elementId: string, iconName: string) => void; // 🆕 Nueva función para actualizar iconos
  saveChanges: () => void;
  saveToDatabase: () => Promise<{ success: boolean; siteId?: string; error?: string }>;
  currentSiteId: string | null;
  isSaving: boolean;
  resetChanges: () => void;
  resetKey: number; // Nuevo: key para forzar re-render de componentes
  getTextContent: (id: string, defaultContent: string) => string;
  getImageUrl: (id: string, defaultUrl: string) => string;
  getImageSize: (id: string, defaultSize?: ImageSize) => ImageSize | undefined;
  getVideoUrl: (id: string, defaultUrl: string) => string; // 🆕 Nueva: obtener URL de video
  getColor: (id: string, defaultColor: string) => string;
  getTextStyle: (id: string, defaultStyle?: TextStyle) => TextStyle | undefined;
  getButtonAction: (id: string) => ButtonAction | undefined;
  templateType: string;
  templateName: string;
  setTemplateInfo: (type: string, name: string) => void; // Nuevo: función para establecer tipo y nombre de plantilla
  isSectionDeleted: (id: string) => boolean; // Nueva: función para verificar si una sección/elemento está eliminado
  isElementDeleted: (id: string) => boolean; // Nueva: función para verificar si un elemento está eliminado
  getLayoutSwap: (sectionId: string) => boolean; // Nueva: función para obtener el estado de swap de layout
  getSectionLayoutSwap: (sectionId: string) => boolean; // 🆕 Alias para obtener el estado de swap de layout
  getServiceImageUrl: (serviceId: string, defaultUrl: string) => string; // Nueva: obtener URL de imagen de servicio
  getServiceImageSize: (serviceId: string, defaultSize?: ImageSize) => ImageSize | undefined; // Nueva: obtener tamaño de imagen de servicio
  getDynamicListItems: (sectionId: string) => DynamicListItem[]; // 🆕 Nueva función para obtener items dinámicos de listas
  getIcon: (elementId: string) => string; // 🆕 Nueva función para obtener iconos
}

const TemplateEditorContext = createContext<TemplateEditorContextType | undefined>(undefined);

export function TemplateEditorProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [currentSiteId, setCurrentSiteId] = useState<string | null>(() => {
    return sessionStorage.getItem('currentSiteId') || null;
  });
  const [isSaving, setIsSaving] = useState(false);
  
  // Cargar tipo y nombre de plantilla desde sessionStorage al iniciar
  const loadTemplateInfo = () => {
    const savedType = sessionStorage.getItem('currentTemplateType') || sessionStorage.getItem('previewTemplateType') || '';
    const savedName = sessionStorage.getItem('currentTemplateName') || sessionStorage.getItem('previewTemplateName') || '';
    return { type: savedType, name: savedName };
  };
  
  const initialTemplateInfo = loadTemplateInfo();
  const [templateType, setTemplateType] = useState<string>(initialTemplateInfo.type);
  const [templateName, setTemplateName] = useState<string>(initialTemplateInfo.name);
  
  // Cargar cambios desde localStorage al iniciar
  const loadFromLocalStorage = (): TemplateChanges => {
    try {
      // Primero intentar cargar desde sessionStorage (para preview)
      let saved = sessionStorage.getItem('templateChanges');
      
      // Si no hay en sessionStorage, cargar desde localStorage (persistente)
      if (!saved) {
        saved = localStorage.getItem('template-changes');
      }
      
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          texts: parsed.texts || {},
          images: parsed.images || {},
          imageSizes: parsed.imageSizes || {},
          videos: parsed.videos || {}, // 🆕 Nuevo: videos editables
          colors: parsed.colors || {},
          textStyles: parsed.textStyles || {},
          buttonActions: parsed.buttonActions || {},
          widgets: parsed.widgets || [],
          sections: parsed.sections || [],
          customServices: parsed.customServices || [],
          serviceImages: parsed.serviceImages || {},
          serviceImageSizes: parsed.serviceImageSizes || {},
          deletedSections: parsed.deletedSections || [],
          deletedElements: parsed.deletedElements || [],
          sectionOrder: parsed.sectionOrder || [],
          sectionReorderCount: parsed.sectionReorderCount || 0,
          layoutSwaps: parsed.layoutSwaps || {},
          servicesOrder: parsed.servicesOrder || [],
          servicesReorderCount: parsed.servicesReorderCount || 0,
          socialNetworks: parsed.socialNetworks || [],
          contactInfo: parsed.contactInfo || [],
          dynamicListItems: parsed.dynamicListItems || {}, // 🆕 Nuevo: items dinámicos de listas editables
          iconChanges: parsed.iconChanges || {}, // 🆕 Nuevo: cambios de iconos
          changeTimestamp: parsed.changeTimestamp || Date.now()
        };
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    
    return {
      texts: {},
      images: {},
      imageSizes: {},
      videos: {}, // 🆕 Nuevo: videos editables
      colors: {},
      textStyles: {},
      buttonActions: {},
      widgets: [],
      sections: [],
      customServices: [],
      serviceImages: {},
      serviceImageSizes: {},
      deletedSections: [],
      deletedElements: [],
      sectionOrder: [],
      sectionReorderCount: 0,
      layoutSwaps: {},
      servicesOrder: [],
      servicesReorderCount: 0,
      socialNetworks: [],
      contactInfo: [],
      dynamicListItems: {}, // 🆕 Nuevo: items dinámicos de listas editables
      iconChanges: {}, // 🆕 Nuevo: cambios de iconos
      changeTimestamp: Date.now()
    };
  };

  const [changes, setChanges] = useState<TemplateChanges>(loadFromLocalStorage());

  // ✅ NUEVO: Auto-guardar cambios en sessionStorage cada vez que cambian
  useEffect(() => {
    // Guardar en sessionStorage para persistencia temporal (usado en preview)
    sessionStorage.setItem('templateChanges', JSON.stringify(changes));
    // También guardar en localStorage para persistencia entre sesiones
    localStorage.setItem('template-changes', JSON.stringify(changes));
  }, [changes]);

  const setTemplateInfo = (type: string, name: string) => {
    setTemplateType(type);
    setTemplateName(name);
    sessionStorage.setItem('currentTemplateType', type);
    sessionStorage.setItem('currentTemplateName', name);
  };

  const toggleEditMode = () => {
    setEditMode(prev => !prev);
  };

  const updateText = (id: string, content: string) => {
    setChanges(prev => ({
      ...prev,
      texts: {
        ...prev.texts,
        [id]: content
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateImage = (id: string, url: string, file?: File) => {
    setChanges(prev => ({
      ...prev,
      images: {
        ...prev.images,
        [id]: { url, file }
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateImageSize = (id: string, size: ImageSize) => {
    setChanges(prev => ({
      ...prev,
      imageSizes: {
        ...prev.imageSizes,
        [id]: size
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateVideo = (id: string, url: string, file?: File) => {
    setChanges(prev => ({
      ...prev,
      videos: {
        ...prev.videos,
        [id]: { url, file }
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateColor = (id: string, color: string) => {
    setChanges(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [id]: color
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateTextStyle = (id: string, style: TextStyle) => {
    setChanges(prev => ({
      ...prev,
      textStyles: {
        ...prev.textStyles,
        [id]: style
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateButtonAction = (id: string, action: ButtonAction) => {
    setChanges(prev => ({
      ...prev,
      buttonActions: {
        ...prev.buttonActions,
        [id]: action
      },
      changeTimestamp: Date.now()
    }));
  };

  const addWidget = (widget: Omit<Widget, 'id'>) => {
    const newWidget: Widget = {
      ...widget,
      id: `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    
    console.log('✨ Agregando widget:', newWidget);
    
    setChanges(prev => {
      const updated = {
        ...prev,
        widgets: [...prev.widgets, newWidget],
        changeTimestamp: Date.now()
      };
      console.log('📦 Estado actualizado - Total widgets:', updated.widgets.length);
      return updated;
    });
  };

  const updateWidget = (id: string, updates: Partial<Widget>) => {
    setChanges(prev => ({
      ...prev,
      widgets: prev.widgets.map(w => w.id === id ? { ...w, ...updates } : w),
      changeTimestamp: Date.now()
    }));
  };

  const removeWidget = (id: string) => {
    setChanges(prev => ({
      ...prev,
      widgets: prev.widgets.filter(w => w.id !== id),
      deletedElements: [...prev.deletedElements, id],
      changeTimestamp: Date.now()
    }));
  };

  const addSection = (section: Omit<CustomSection, 'id'>) => {
    const newSection: CustomSection = {
      ...section,
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    
    setChanges(prev => ({
      ...prev,
      sections: [...prev.sections, newSection],
      changeTimestamp: Date.now()
    }));
  };

  const updateSection = (id: string, updates: Partial<CustomSection>) => {
    setChanges(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, ...updates } : s),
      changeTimestamp: Date.now()
    }));
  };

  const updateSectionContent = (id: string, columns: SectionColumn[]) => {
    setChanges(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, columns } : s),
      changeTimestamp: Date.now()
    }));
  };

  const removeSection = (id: string) => {
    setChanges(prev => ({
      ...prev,
      sections: prev.sections.filter(s => s.id !== id),
      deletedSections: [...prev.deletedSections, id],
      changeTimestamp: Date.now()
    }));
  };

  const reorderSections = (dragIndex: number, hoverIndex: number) => {
    setChanges(prev => {
      const newSections = [...prev.sections];
      const [movedSection] = newSections.splice(dragIndex, 1);
      newSections.splice(hoverIndex, 0, movedSection);
      return {
        ...prev,
        sections: newSections,
        changeTimestamp: Date.now()
      };
    });
  };

  const updateSectionOrder = (newOrder: string[]) => {
    setChanges(prev => {
      const newCount = prev.sectionReorderCount + 1;
      console.log(`🔄 Reordenamiento de Secciones #${newCount}:`, { 
        newOrder, 
        totalReorderings: newCount,
        timestamp: Date.now() 
      });
      return {
        ...prev,
        sectionOrder: newOrder,
        sectionReorderCount: newCount,
        changeTimestamp: Date.now()
      };
    });
  };

  const updateServicesOrder = (newOrder: string[]) => {
    setChanges(prev => {
      const newCount = prev.servicesReorderCount + 1;
      console.log(`🔄 Reordenamiento de Servicios #${newCount}:`, { 
        newOrder, 
        totalReorderings: newCount,
        timestamp: Date.now() 
      });
      return {
        ...prev,
        servicesOrder: newOrder,
        servicesReorderCount: newCount,
        changeTimestamp: Date.now()
      };
    });
  };

  const addCustomService = (service: Omit<CustomService, 'id'>) => {
    const newService: CustomService = {
      ...service,
      id: `service-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    
    setChanges(prev => ({
      ...prev,
      customServices: [...prev.customServices, newService],
      changeTimestamp: Date.now()
    }));
  };

  const updateCustomService = (id: string, updates: Partial<CustomService>) => {
    setChanges(prev => ({
      ...prev,
      customServices: prev.customServices.map(s => s.id === id ? { ...s, ...updates } : s),
      changeTimestamp: Date.now()
    }));
  };

  const removeCustomService = (id: string) => {
    setChanges(prev => ({
      ...prev,
      customServices: prev.customServices.filter(s => s.id !== id),
      changeTimestamp: Date.now()
    }));
  };

  const updateServiceImage = (serviceId: string, url: string, file?: File) => {
    setChanges(prev => ({
      ...prev,
      serviceImages: {
        ...prev.serviceImages,
        [serviceId]: { url, file }
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateServiceImageSize = (serviceId: string, size: ImageSize) => {
    setChanges(prev => ({
      ...prev,
      serviceImageSizes: {
        ...prev.serviceImageSizes,
        [serviceId]: size
      },
      changeTimestamp: Date.now()
    }));
  };

  const toggleLayoutSwap = (sectionId: string) => {
    console.log('🔄 toggleLayoutSwap llamado:', { sectionId, timestamp: Date.now() });
    setChanges(prev => {
      const currentValue = prev.layoutSwaps[sectionId] || false;
      const newValue = !currentValue;
      console.log('  Estado anterior:', currentValue, '→ Nuevo estado:', newValue);
      
      // Si el nuevo valor es false, eliminarlo del objeto en vez de guardarlo
      // Esto evita acumular keys con valor false
      if (!newValue) {
        const { [sectionId]: removed, ...rest } = prev.layoutSwaps;
        return {
          ...prev,
          layoutSwaps: rest,
          changeTimestamp: Date.now()
        };
      }
      
      // Si el nuevo valor es true, agregarlo
      return {
        ...prev,
        layoutSwaps: {
          ...prev.layoutSwaps,
          [sectionId]: true
        },
        changeTimestamp: Date.now()
      };
    });
  };

  const swapSectionLayout = (sectionId: string) => {
    toggleLayoutSwap(sectionId);
  };

  const deleteElement = (id: string, type: 'section' | 'element') => {
    setChanges(prev => {
      if (type === 'section') {
        return {
          ...prev,
          deletedSections: [...prev.deletedSections, id],
          changeTimestamp: Date.now()
        };
      } else {
        return {
          ...prev,
          deletedElements: [...prev.deletedElements, id],
          changeTimestamp: Date.now()
        };
      }
    });
  };

  const updateSocialNetworks = (networks: SocialNetwork[]) => {
    setChanges(prev => ({
      ...prev,
      socialNetworks: networks,
      changeTimestamp: Date.now()
    }));
  };

  const updateContactInfo = (contacts: ContactInfo[]) => {
    setChanges(prev => ({
      ...prev,
      contactInfo: contacts,
      changeTimestamp: Date.now()
    }));
  };

  const updateDynamicListItems = (sectionId: string, items: DynamicListItem[]) => {
    setChanges(prev => ({
      ...prev,
      dynamicListItems: {
        ...prev.dynamicListItems,
        [sectionId]: items
      },
      changeTimestamp: Date.now()
    }));
  };

  const updateIcon = (elementId: string, iconName: string) => {
    setChanges(prev => ({
      ...prev,
      iconChanges: {
        ...prev.iconChanges,
        [elementId]: iconName
      },
      changeTimestamp: Date.now()
    }));
  };

  // Función legacy para compatibilidad (guarda solo en localStorage)
  const saveChanges = () => {
    console.log('💾 Guardando cambios en localStorage...');
    localStorage.setItem('template-changes', JSON.stringify(changes));
    sessionStorage.setItem('templateChanges', JSON.stringify(changes));
  };

  // Nueva función: Guardar en el backend (Supabase)
  const saveToDatabase = async (): Promise<{ success: boolean; siteId?: string; error?: string }> => {
    if (!user?.id) {
      console.error('❌ Usuario no autenticado');
      return { success: false, error: 'Usuario no autenticado' };
    }

    setIsSaving(true);
    console.log('💾 GUARDANDO EN BASE DE DATOS...', { userId: user.id, siteId: currentSiteId });

    try {
      // Preparar contenido para enviar (sin files que no son serializables)
      const contentToSave: SiteContent = {
        texts: changes.texts,
        images: Object.fromEntries(
          Object.entries(changes.images).map(([k, v]) => [k, { url: v.url }])
        ),
        colors: changes.colors,
        customServices: changes.customServices,
        socialNetworks: changes.socialNetworks,
        deletedSections: changes.deletedSections,
        sectionOrder: changes.sectionOrder,
        // Incluir todos los demás campos relevantes
        textStyles: changes.textStyles,
        buttonActions: changes.buttonActions,
        widgets: changes.widgets,
        sections: changes.sections,
        serviceImages: Object.fromEntries(
          Object.entries(changes.serviceImages).map(([k, v]) => [k, { url: v.url }])
        ),
        videos: Object.fromEntries(
          Object.entries(changes.videos).map(([k, v]) => [k, { url: v.url }])
        ),
        imageSizes: changes.imageSizes,
        serviceImageSizes: changes.serviceImageSizes,
        deletedElements: changes.deletedElements,
        layoutSwaps: changes.layoutSwaps,
        servicesOrder: changes.servicesOrder,
        contactInfo: changes.contactInfo,
        dynamicListItems: changes.dynamicListItems,
        iconChanges: changes.iconChanges,
      };

      const result = await saveSiteContent(
        user.id,
        templateType || 'modern-minimalist',
        templateName || 'Mi Sitio',
        contentToSave,
        currentSiteId || undefined
      );

      if (result.success && result.site) {
        console.log('✅ Guardado exitoso en BD:', result.site.id);
        setCurrentSiteId(result.site.id);
        sessionStorage.setItem('currentSiteId', result.site.id);
        setIsSaving(false);
        return { success: true, siteId: result.site.id };
      } else {
        console.error('❌ Error guardando:', result.error);
        setIsSaving(false);
        return { success: false, error: result.error };
      }
    } catch (error) {
      console.error('❌ Error inesperado:', error);
      setIsSaving(false);
      return { success: false, error: 'Error inesperado al guardar' };
    }
  };

  const [resetKey, setResetKey] = useState(0);

  const resetChanges = () => {
    console.log('🔄 RESETEANDO TODOS LOS CAMBIOS...');
    
    // Resetear el estado a valores iniciales
    setChanges({
      texts: {},
      images: {},
      imageSizes: {},
      videos: {}, // 🆕 Nuevo: videos editables
      colors: {},
      textStyles: {},
      buttonActions: {},
      widgets: [],
      sections: [],
      customServices: [],
      serviceImages: {},
      serviceImageSizes: {},
      deletedSections: [],
      deletedElements: [],
      sectionOrder: [],
      sectionReorderCount: 0,
      layoutSwaps: {},
      servicesOrder: [],
      servicesReorderCount: 0,
      socialNetworks: [],
      contactInfo: [],
      dynamicListItems: {}, // 🆕 Nuevo: items dinámicos de listas editables
      iconChanges: {}, // 🆕 Nuevo: cambios de iconos
      changeTimestamp: Date.now()
    });
    
    // Limpiar AMBOS storages
    localStorage.removeItem('template-changes');
    sessionStorage.removeItem('templateChanges');
    
    // Incrementar resetKey para forzar re-render de todos los componentes
    setResetKey(prev => prev + 1);
    
    console.log('✅ Cambios reseteados completamente');
  };

  const getTextContent = (id: string, defaultContent: string): string => {
    return changes.texts[id] || defaultContent;
  };

  const getImageUrl = (id: string, defaultUrl: string): string => {
    return changes.images[id]?.url || defaultUrl;
  };

  const getImageSize = (id: string, defaultSize?: ImageSize): ImageSize | undefined => {
    return changes.imageSizes[id] || defaultSize;
  };

  const getVideoUrl = (id: string, defaultUrl: string): string => {
    return changes.videos[id]?.url || defaultUrl;
  };

  const getColor = (id: string, defaultColor: string): string => {
    return changes.colors[id] || defaultColor;
  };

  const getTextStyle = (id: string, defaultStyle?: TextStyle): TextStyle | undefined => {
    return changes.textStyles[id] || defaultStyle;
  };

  const getButtonAction = (id: string): ButtonAction | undefined => {
    return changes.buttonActions[id];
  };

  const isSectionDeleted = (id: string): boolean => {
    return changes.deletedSections.includes(id) || changes.deletedElements.includes(id);
  };

  const isElementDeleted = (id: string): boolean => {
    return changes.deletedElements.includes(id);
  };

  const getLayoutSwap = (sectionId: string): boolean => {
    return changes.layoutSwaps[sectionId] || false;
  };

  const getSectionLayoutSwap = (sectionId: string): boolean => {
    return changes.layoutSwaps[sectionId] || false;
  };

  const getServiceImageUrl = (serviceId: string, defaultUrl: string): string => {
    return changes.serviceImages[serviceId]?.url || defaultUrl;
  };

  const getServiceImageSize = (serviceId: string, defaultSize?: ImageSize): ImageSize | undefined => {
    return changes.serviceImageSizes[serviceId] || defaultSize;
  };

  const getDynamicListItems = (sectionId: string): DynamicListItem[] => {
    return changes.dynamicListItems[sectionId] || [];
  };

  const getIcon = (elementId: string): string => {
    return changes.iconChanges[elementId] || '';
  };

  return (
    <TemplateEditorContext.Provider 
      value={{
        editMode,
        toggleEditMode,
        changes,
        updateText,
        updateImage,
        updateImageSize,
        updateVideo, // 🆕 Nueva: actualizar videos
        updateColor,
        updateTextStyle,
        updateButtonAction,
        addWidget,
        updateWidget,
        removeWidget,
        addSection,
        updateSection,
        updateSectionContent,
        removeSection,
        reorderSections,
        updateSectionOrder,
        updateServicesOrder,
        addCustomService,
        updateCustomService,
        removeCustomService,
        updateServiceImage,
        updateServiceImageSize,
        toggleLayoutSwap,
        swapSectionLayout,
        deleteElement,
        updateSocialNetworks,
        updateContactInfo,
        updateDynamicListItems,
        updateIcon,
        saveChanges,
        saveToDatabase,
        currentSiteId,
        isSaving,
        resetChanges,
        resetKey,
        getTextContent,
        getImageUrl,
        getImageSize,
        getVideoUrl, // 🆕 Nueva: obtener URL de video
        getColor,
        getTextStyle,
        getButtonAction,
        templateType,
        templateName,
        setTemplateInfo,
        isSectionDeleted,
        isElementDeleted,
        getLayoutSwap,
        getSectionLayoutSwap,
        getServiceImageUrl,
        getServiceImageSize,
        getDynamicListItems,
        getIcon
      }}
    >
      {children}
    </TemplateEditorContext.Provider>
  );
}

export function useTemplateEditor() {
  const context = useContext(TemplateEditorContext);
  if (context === undefined) {
    throw new Error('useTemplateEditor must be used within a TemplateEditorProvider');
  }
  return context;
}