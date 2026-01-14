import { Phone, Home } from 'lucide-react';
import { useState, useCallback, useEffect } from 'react';
import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { EditableColor } from '../editor/EditableColor';
import { EditableButton } from '../editor/EditableButton';
import { CustomWidgets } from '../editor/CustomWidgets';
import { CustomSectionsArea } from '../editor/CustomSectionsArea';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { DraggableSection } from '../editor/DraggableSection';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

// Secciones separadas
import { HeroSection } from './sections/HeroSection';
import { QuickLinksSection } from './sections/QuickLinksSection';
import { ServicesSection } from './sections/ServicesSection';
import { AboutSection } from './sections/AboutSection';
import { TaxLawsSection } from './sections/TaxLawsSection';
import { ContactSection } from './sections/ContactSection';
import { MapPin, Mail, MessageCircle } from 'lucide-react';

// Definir tipos de secciones
type SectionKey = 'hero' | 'quicklinks' | 'services' | 'about' | 'taxlaws' | 'contact' | 'widgets' | 'custom';

interface SectionConfig {
  id: SectionKey;
  component: React.ComponentType;
  name: string;
}

export function ProfessionalClassicTemplateEditableV2() {
  const { editMode, changes, updateSectionOrder, updateButtonAction, getButtonAction } = useTemplateEditor();

  // Estado para el orden de las secciones
  const [sectionOrder, setSectionOrder] = useState<SectionKey[]>([
    'hero',
    'quicklinks',
    'services',
    'about',
    'taxlaws',
    'contact',
    'widgets',
    'custom',
  ]);

  // Estado para configuración de WhatsApp
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('593999999999');
  const [whatsappMessage, setWhatsappMessage] = useState('Hola, me interesa obtener información sobre sus servicios contables.');

  // Lista de secciones válidas
  const validSectionKeys: SectionKey[] = ['hero', 'quicklinks', 'services', 'about', 'taxlaws', 'contact', 'widgets', 'custom'];

  // ✅ NUEVO: Cargar el orden guardado desde el contexto al montar el componente
  useEffect(() => {
    if (changes.sectionOrder.length > 0) {
      console.log('📋 Cargando orden guardado de secciones:', changes.sectionOrder);
      // Filtrar solo las secciones que son válidas
      const validSections = changes.sectionOrder.filter(key => 
        validSectionKeys.includes(key as SectionKey)
      );
      console.log('✅ Secciones válidas:', validSections);
      if (validSections.length > 0) {
        setSectionOrder(validSections as SectionKey[]);
      }
    }
  }, []); // Solo ejecutar al montar

  // ✅ NUEVO: Cargar configuración guardada de WhatsApp al abrir el modal
  useEffect(() => {
    if (showWhatsAppModal) {
      const savedAction = getButtonAction('whatsapp-fab-button');
      if (savedAction && savedAction.type === 'whatsapp') {
        setWhatsappNumber(savedAction.whatsappNumber || '593999999999');
        setWhatsappMessage(savedAction.whatsappMessage || 'Hola, me interesa obtener información sobre sus servicios contables.');
      }
    }
  }, [showWhatsAppModal, getButtonAction]);

  // Función para mover secciones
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

  const handleWhatsApp = () => {
    if (editMode) {
      // En modo edición, abrir modal para configurar
      setShowWhatsAppModal(true);
    } else {
      // En modo normal, abrir WhatsApp con valores guardados o por defecto
      const savedAction = getButtonAction('whatsapp-fab-button');
      const number = savedAction?.whatsappNumber || whatsappNumber;
      const msg = savedAction?.whatsappMessage || whatsappMessage;
      const message = encodeURIComponent(msg);
      window.open(`https://wa.me/${number}?text=${message}`, '_blank');
    }
  };

  // Configuración de secciones
  const sections: Record<SectionKey, SectionConfig> = {
    hero: { id: 'hero', component: HeroSection, name: 'Hero / Portada' },
    quicklinks: { id: 'quicklinks', component: QuickLinksSection, name: 'Enlaces Rápidos' },
    services: { id: 'services', component: ServicesSection, name: 'Servicios' },
    about: { id: 'about', component: AboutSection, name: 'Sobre Nosotros' },
    taxlaws: { id: 'taxlaws', component: TaxLawsSection, name: 'Leyes Tributarias' },
    contact: { id: 'contact', component: ContactSection, name: 'Contáctanos' },
    widgets: { id: 'widgets', component: CustomWidgets, name: 'Widgets Personalizados' },
    custom: { id: 'custom', component: CustomSectionsArea, name: 'Secciones Personalizadas' },
  };

  return (
    <div className={`min-h-screen bg-white ${editMode ? 'pt-16' : ''}`}>
      {/* Top Navigation Bar - FIJA */}
      <EditableColor id="pc-navbar-bg" defaultColor="#1a3a52" type="background">
        <nav className="text-white py-3 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <EditableImage
                id="pc-logo"
                defaultUrl={logoSri}
                alt="Logo de la empresa"
                className="w-50 h-12 rounded object-contain"
                maxWidth={500}
                maxHeight={500}
                allowResize={true}
              />
            </div>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 text-sm">
              <a 
                href="#inicio" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <Home size={14} />
                <EditableText
                  id="pc-nav-inicio"
                  defaultContent="Inicio"
                  tag="span"
                />
              </a>
              <a 
                href="#sobre-nosotros" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <EditableText
                  id="pc-nav-nosotros"
                  defaultContent="Sobre Nosotros"
                  tag="span"
                />
              </a>
              <a 
                href="#servicios" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <EditableText
                  id="pc-nav-servicios"
                  defaultContent="Servicios"
                  tag="span"
                />
              </a>
              <a 
                href="#contacto" 
                className="hover:text-orange-400 transition-colors flex items-center gap-1"
                onClick={(e) => editMode && e.preventDefault()}
              >
                <Phone size={14} />
                <EditableText
                  id="pc-nav-contacto"
                  defaultContent="Contáctanos"
                  tag="span"
                />
              </a>
            </div>

            {/* Action Button */}
            <div className="flex items-center gap-3">
              <EditableButton
                id="pc-nav-cta-button"
                defaultColor="#f97316"
                defaultBorderRadius="4px"
                defaultAction={{
                  type: 'phone',
                  phoneNumber: '+593999999999'
                }}
                className="px-5 py-2 text-white text-sm font-semibold transition-colors flex items-center gap-2"
                onClick={handleWhatsApp}
                panelPosition="left"
              >
                <Phone size={16} />
                <EditableText
                  id="pc-nav-cta-text"
                  defaultContent="LLAMAR AHORA"
                  tag="span"
                />
              </EditableButton>
            </div>
          </div>
        </nav>
      </EditableColor>

      {/* SECCIONES ARRASTRABLES */}
      {editMode && (
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 py-3 px-4 border-b-4 border-purple-300">
          <div className="max-w-7xl mx-auto">
            <p className="text-center text-purple-900 text-sm">
              🎨 Modo Edición Activo: Arrastra las secciones para reorganizar tu landing page
            </p>
          </div>
        </div>
      )}

      <div className="space-y-0">
        {sectionOrder.map((sectionKey, index) => {
          const section = sections[sectionKey];
          
          // Si la sección no existe, saltarla
          if (!section) {
            console.warn(`⚠️ Sección "${sectionKey}" no encontrada en sections`);
            return null;
          }
          
          const SectionComponent = section.component;
          
          // Saltar la sección de widgets si no hay widgets
          if (sectionKey === 'widgets' && changes.widgets.length === 0) {
            return null;
          }
          
          return (
            <DraggableSection
              key={sectionKey}
              id={sectionKey}
              index={index}
              onMove={moveSection}
              sectionName={section.name}
            >
              <SectionComponent />
            </DraggableSection>
          );
        })}
      </div>

      {/* Footer - FIJA */}
      <EditableColor id="pc-footer-bg" defaultColor="#0f1f2e" type="background">
        <footer className="text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              {/* Columna 1: Sobre Nosotros */}
              <div>
                <EditableImage
                  id="pc-footer-logo"
                  defaultUrl={logoSri}
                  alt="Logo de la empresa"
                  className="w-48 h-auto mb-4"
                  maxWidth={500}
                  maxHeight={500}
                  allowResize={true}
                />
                <EditableText
                  id="pc-footer-description"
                  defaultContent="Firma contable especializada con más de 15 años de experiencia brindando servicios de excelencia en contabilidad, tributación y asesoría financiera."
                  className="text-gray-400 text-sm leading-relaxed"
                  tag="p"
                />
              </div>

              {/* Columna 2: Enlaces Rápidos */}
              <div>
                <EditableText
                  id="pc-footer-links-title"
                  defaultContent="Enlaces Rápidos"
                  className="text-xl font-bold mb-4"
                  tag="h4"
                />
                <div className="space-y-2">
                  <EditableText
                    id="pc-footer-link-1"
                    defaultContent="→ Servicios"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                  <EditableText
                    id="pc-footer-link-2"
                    defaultContent="→ Sobre Nosotros"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                  <EditableText
                    id="pc-footer-link-3"
                    defaultContent="→ Contacto"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                  <EditableText
                    id="pc-footer-link-4"
                    defaultContent="→ Blog"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer block text-sm"
                    tag="p"
                  />
                </div>
              </div>

              {/* Columna 3: Contacto */}
              <div>
                <EditableText
                  id="pc-footer-contact-title"
                  defaultContent="Contacto"
                  className="text-xl font-bold mb-4"
                  tag="h4"
                />
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                    <EditableText
                      id="pc-footer-address"
                      defaultContent="Av. Principal 123, Edificio Corporativo, Piso 5, Quito, Ecuador"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-teal-400 flex-shrink-0" />
                    <EditableText
                      id="pc-footer-phone"
                      defaultContent="+593 99 999 9999"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-teal-400 flex-shrink-0" />
                    <EditableText
                      id="pc-footer-email"
                      defaultContent="info@goldlinecpa.com"
                      className="text-gray-400 text-sm"
                      tag="p"
                    />
                  </div>
                                    
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="pt-8 border-t border-gray-700">
              <EditableText
                id="pc-footer-copyright"
                defaultContent="© 2024 Goldline & Company CPA PC. Todos los derechos reservados."
                className="text-center text-gray-400 text-sm"
                tag="p"
              />
            </div>
          </div>
        </footer>
      </EditableColor>

      {/* Botón Flotante de WhatsApp */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#128C7E] hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] transition-all duration-300 flex items-center justify-center z-50 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Animación de pulso */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
        
        {/* Ícono de WhatsApp OFICIAL */}
        <svg 
          className="relative z-10" 
          width="36" 
          height="36" 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M16 0C7.164 0 0 7.164 0 16C0 18.777 0.722 21.389 1.974 23.661L0.207 30.621C0.093 31.077 0.461 31.507 0.929 31.449L8.165 30.347C10.333 31.394 12.794 32 15.391 32H16C24.836 32 32 24.836 32 16C32 7.164 24.836 0 16 0ZM16 2C23.756 2 30 8.244 30 16C30 23.756 23.756 30 16 30H15.391C13.026 30 10.792 29.428 8.812 28.394L8.502 28.225L3.177 29.098L4.317 24.111L4.125 23.777C2.847 21.674 2 19.176 2 16.5C2.079 8.372 8.372 2.079 16 2ZM11.826 8.659C11.554 8.659 11.107 8.759 10.732 9.155C10.358 9.552 9.234 10.604 9.234 12.732C9.234 14.861 10.782 16.915 11.006 17.214C11.23 17.513 14.166 22.109 18.697 23.913C22.458 25.424 23.228 25.133 24.053 25.059C24.878 24.985 26.65 24.008 27.024 23.006C27.398 22.005 27.398 21.152 27.299 20.978C27.199 20.803 26.9 20.704 26.451 20.48C26.002 20.256 23.901 19.204 23.502 19.055C23.103 18.906 22.805 18.831 22.506 19.279C22.207 19.728 21.404 20.704 21.154 21.003C20.905 21.302 20.655 21.327 20.206 21.103C19.757 20.879 18.302 20.405 16.571 18.856C15.223 17.65 14.315 16.164 14.065 15.716C13.816 15.267 14.038 15.018 14.262 14.794C14.461 14.595 14.711 14.272 14.935 14.023C15.159 13.773 15.234 13.598 15.383 13.299C15.532 13 15.458 12.751 15.346 12.527C15.234 12.303 14.364 10.162 13.99 9.279C13.666 8.514 13.329 8.659 13.055 8.659C12.806 8.659 12.507 8.659 12.208 8.659C11.909 8.659 11.436 8.759 11.037 9.155C10.638 9.552 9.514 10.604 9.514 12.732C9.514 14.861 11.062 16.915 11.286 17.214C11.51 17.513 14.327 21.895 18.547 23.663C21.928 25.149 22.767 24.96 23.617 24.861C24.467 24.762 26.005 23.788 26.354 22.762C26.704 21.736 26.704 20.879 26.604 20.704C26.505 20.529 26.206 20.43 25.757 20.206C25.308 19.982 23.207 18.93 22.808 18.781C22.409 18.632 22.11 18.557 21.811 19.005C21.512 19.454 20.709 20.43 20.459 20.729C20.21 21.028 19.96 21.053 19.511 20.829C19.062 20.605 17.607 20.131 15.876 18.582C14.528 17.376 13.62 15.89 13.37 15.442C13.121 14.993 13.343 14.744 13.567 14.52C13.766 14.321 14.016 13.998 14.24 13.749C14.464 13.499 14.539 13.324 14.688 13.025C14.837 12.726 14.763 12.477 14.651 12.253C14.539 12.029 13.669 9.888 13.295 9.005C12.971 8.24 12.634 8.385 12.36 8.385C12.111 8.385 11.812 8.385 11.513 8.385L11.826 8.659Z" 
            fill="white"
          />
        </svg>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          ¿Necesitas ayuda? Chatea con nosotros
        </span>
      </button>

      {/* Modal de Configuración de WhatsApp */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4" onClick={() => setShowWhatsAppModal(false)}>
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Configurar WhatsApp</h3>
              </div>
              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* Número de WhatsApp */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Número de WhatsApp
                </label>
                <input
                  type="text"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="593999999999"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25D366] focus:border-transparent outline-none"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Formato: código de país + número (sin +, espacios ni guiones)
                </p>
              </div>

              {/* Mensaje Predeterminado */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensaje Predeterminado (Opcional)
                </label>
                <textarea
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  placeholder="Hola, me interesa obtener información..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25D366] focus:border-transparent outline-none resize-none"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Este mensaje se enviará automáticamente al abrir WhatsApp
                </p>
              </div>

              {/* Vista Previa */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2">VISTA PREVIA:</p>
                <p className="text-sm text-gray-700 break-words">
                  <span className="font-semibold">Número:</span> +{whatsappNumber}
                </p>
                {whatsappMessage && (
                  <p className="text-sm text-gray-700 mt-2">
                    <span className="font-semibold">Mensaje:</span> {whatsappMessage}
                  </p>
                )}
              </div>

              {/* Botones */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowWhatsAppModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    setShowWhatsAppModal(false);
                    // Aquí se guardaría en el contexto/estado global
                    updateButtonAction('whatsapp-fab-button', {
                      type: 'whatsapp',
                      whatsappNumber,
                      whatsappMessage,
                    });
                  }}
                  className="flex-1 px-4 py-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold rounded-lg transition-colors"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}