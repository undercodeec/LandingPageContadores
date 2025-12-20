import { createContext, useContext, useState, ReactNode } from 'react';
import { ColumnLayout } from '../components/editor/ColumnLayoutSelector';

interface TextChange {
  id: string;
  content: string;
}

interface ImageChange {
  id: string;
  url: string;
  file?: File;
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

interface CustomSection {
  id: string;
  layout: ColumnLayout;
  position: number;
}

export interface CustomService {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  items: string[]; // Lista de items del servicio
}

interface TemplateChanges {
  texts: Record<string, string>;
  images: Record<string, { url: string; file?: File }>;
  colors: Record<string, string>;
  textStyles: Record<string, TextStyle>;
  buttonActions: Record<string, ButtonAction>;
  widgets: Widget[];
  sections: CustomSection[];
  customServices: CustomService[]; // Nuevos servicios agregados
  serviceImages: Record<string, { url: string; file?: File }>; // Imágenes de servicios editadas
  deletedSections: string[]; // IDs de secciones eliminadas
  deletedElements: string[]; // IDs de elementos individuales eliminados (textos, botones, imágenes)
}

interface TemplateEditorContextType {
  editMode: boolean;
  changes: TemplateChanges;
  toggleEditMode: () => void;
  updateText: (id: string, content: string) => void;
  updateImage: (id: string, url: string, file?: File) => void;
  updateColor: (id: string, color: string) => void;
  updateTextStyle: (id: string, style: Partial<TextStyle>) => void;
  updateButtonAction: (id: string, action: ButtonAction) => void;
  addWidget: (widget: Omit<Widget, 'id'>) => void;
  removeWidget: (id: string) => void;
  addSection: (section: Omit<CustomSection, 'id'>) => void;
  removeSection: (id: string) => void;
  addCustomService: (service: Omit<CustomService, 'id'>) => void; // Nueva función
  removeCustomService: (id: string) => void; // Nueva función
  deleteSection: (sectionId: string) => void; // Nueva función para eliminar secciones built-in
  restoreSection: (sectionId: string) => void; // Nueva función para restaurar secciones
  isSectionDeleted: (sectionId: string) => boolean; // Verificar si una sección está eliminada
  deleteElement: (elementId: string) => void; // Nueva función para eliminar elementos individuales
  restoreElement: (elementId: string) => void; // Nueva función para restaurar elementos
  isElementDeleted: (elementId: string) => boolean; // Verificar si un elemento está eliminado
  updateServiceImage: (id: string, url: string, file?: File) => void; // Nueva función para imágenes de servicios
  getServiceImageUrl: (id: string, defaultUrl: string) => string; // Nueva función para obtener imagen de servicio
  saveChanges: () => Promise<void>;
  resetChanges: () => void;
  getTextContent: (id: string, defaultContent: string) => string;
  getImageUrl: (id: string, defaultUrl: string) => string;
  getColor: (id: string, defaultColor: string) => string;
  getTextStyle: (id: string) => TextStyle;
  getButtonAction: (id: string) => ButtonAction | undefined;
}

const TemplateEditorContext = createContext<TemplateEditorContextType | undefined>(undefined);

export function TemplateEditorProvider({ children }: { children: ReactNode }) {
  const [editMode, setEditMode] = useState(false);
  
  // Cargar cambios desde localStorage al iniciar
  const loadFromLocalStorage = (): TemplateChanges => {
    try {
      const saved = localStorage.getItem('template-changes');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          texts: parsed.texts || {},
          images: parsed.images || {},
          colors: parsed.colors || {},
          textStyles: parsed.textStyles || {},
          buttonActions: parsed.buttonActions || {},
          widgets: parsed.widgets || [],
          sections: parsed.sections || [],
          customServices: parsed.customServices || [],
          serviceImages: parsed.serviceImages || {},
          deletedSections: parsed.deletedSections || [],
          deletedElements: parsed.deletedElements || []
        };
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    
    return {
      texts: {},
      images: {},
      colors: {},
      textStyles: {},
      buttonActions: {},
      widgets: [],
      sections: [],
      customServices: [],
      serviceImages: {},
      deletedSections: [],
      deletedElements: []
    };
  };

  const [changes, setChanges] = useState<TemplateChanges>(loadFromLocalStorage());

  const toggleEditMode = () => {
    setEditMode(prev => !prev);
  };

  const updateText = (id: string, content: string) => {
    setChanges(prev => ({
      ...prev,
      texts: {
        ...prev.texts,
        [id]: content
      }
    }));
  };

  const updateImage = (id: string, url: string, file?: File) => {
    setChanges(prev => ({
      ...prev,
      images: {
        ...prev.images,
        [id]: { url, file }
      }
    }));
  };

  const updateColor = (id: string, color: string) => {
    setChanges(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [id]: color
      }
    }));
  };

  const updateTextStyle = (id: string, style: Partial<TextStyle>) => {
    setChanges(prev => ({
      ...prev,
      textStyles: {
        ...prev.textStyles,
        [id]: {
          ...prev.textStyles[id],
          ...style
        }
      }
    }));
  };

  const updateButtonAction = (id: string, action: ButtonAction) => {
    setChanges(prev => ({
      ...prev,
      buttonActions: {
        ...prev.buttonActions,
        [id]: action
      }
    }));
  };

  const addWidget = (widget: Omit<Widget, 'id'>) => {
    const newWidget: Widget = {
      ...widget,
      id: `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    
    setChanges(prev => ({
      ...prev,
      widgets: [...prev.widgets, newWidget]
    }));
  };

  const removeWidget = (id: string) => {
    setChanges(prev => ({
      ...prev,
      widgets: prev.widgets.filter(w => w.id !== id),
      deletedElements: [...prev.deletedElements, id]
    }));
  };

  const addSection = (section: Omit<CustomSection, 'id'>) => {
    const newSection: CustomSection = {
      ...section,
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    
    setChanges(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));
  };

  const removeSection = (id: string) => {
    setChanges(prev => ({
      ...prev,
      sections: prev.sections.filter(s => s.id !== id),
      deletedSections: [...prev.deletedSections, id]
    }));
  };

  const addCustomService = (service: Omit<CustomService, 'id'>) => {
    const newService: CustomService = {
      ...service,
      id: `service-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    
    setChanges(prev => ({
      ...prev,
      customServices: [...prev.customServices, newService]
    }));
  };

  const removeCustomService = (id: string) => {
    setChanges(prev => ({
      ...prev,
      customServices: prev.customServices.filter(s => s.id !== id)
    }));
  };

  const deleteSection = (sectionId: string) => {
    setChanges(prev => ({
      ...prev,
      deletedSections: [...prev.deletedSections, sectionId]
    }));
  };

  const restoreSection = (sectionId: string) => {
    setChanges(prev => ({
      ...prev,
      deletedSections: prev.deletedSections.filter(id => id !== sectionId)
    }));
  };

  const isSectionDeleted = (sectionId: string) => {
    return changes.deletedSections.includes(sectionId);
  };

  const deleteElement = (elementId: string) => {
    setChanges(prev => ({
      ...prev,
      deletedElements: [...prev.deletedElements, elementId]
    }));
  };

  const restoreElement = (elementId: string) => {
    setChanges(prev => ({
      ...prev,
      deletedElements: prev.deletedElements.filter(id => id !== elementId)
    }));
  };

  const isElementDeleted = (elementId: string) => {
    return changes.deletedElements.includes(elementId);
  };

  const updateServiceImage = (id: string, url: string, file?: File) => {
    setChanges(prev => ({
      ...prev,
      serviceImages: {
        ...prev.serviceImages,
        [id]: { url, file }
      }
    }));
  };

  const getServiceImageUrl = (id: string, defaultUrl: string): string => {
    return changes.serviceImages[id]?.url || defaultUrl;
  };

  const saveChanges = async () => {
    // TODO: Implementar guardado en backend
    // Por ahora solo guardamos en localStorage para persistencia temporal
    try {
      const dataToSave = {
        ...changes,
        // Convertir File objects a base64 para localStorage
        images: Object.entries(changes.images).reduce((acc, [id, img]) => {
          acc[id] = { url: img.url };
          return acc;
        }, {} as Record<string, { url: string }>)
      };
      
      localStorage.setItem('template-changes', JSON.stringify(dataToSave));
      console.log('✅ Cambios guardados:', dataToSave);
      alert('¡Cambios guardados exitosamente!');
    } catch (error) {
      console.error('❌ Error al guardar cambios:', error);
      alert('Error al guardar los cambios');
    }
  };

  const resetChanges = () => {
    setChanges({
      texts: {},
      images: {},
      colors: {},
      textStyles: {},
      buttonActions: {},
      widgets: [],
      sections: [],
      customServices: [],
      serviceImages: {},
      deletedSections: [],
      deletedElements: []
    });
    localStorage.removeItem('template-changes');
  };

  const getTextContent = (id: string, defaultContent: string): string => {
    return changes.texts[id] || defaultContent;
  };

  const getImageUrl = (id: string, defaultUrl: string): string => {
    return changes.images[id]?.url || defaultUrl;
  };

  const getColor = (id: string, defaultColor: string): string => {
    return changes.colors[id] || defaultColor;
  };

  const getTextStyle = (id: string): TextStyle => {
    return changes.textStyles[id] || {};
  };

  const getButtonAction = (id: string): ButtonAction | undefined => {
    return changes.buttonActions[id];
  };

  return (
    <TemplateEditorContext.Provider 
      value={{
        editMode,
        changes,
        toggleEditMode,
        updateText,
        updateImage,
        updateColor,
        updateTextStyle,
        updateButtonAction,
        addWidget,
        removeWidget,
        addSection,
        removeSection,
        addCustomService,
        removeCustomService,
        deleteSection,
        restoreSection,
        isSectionDeleted,
        deleteElement,
        restoreElement,
        isElementDeleted,
        updateServiceImage,
        getServiceImageUrl,
        saveChanges,
        resetChanges,
        getTextContent,
        getImageUrl,
        getColor,
        getTextStyle,
        getButtonAction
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