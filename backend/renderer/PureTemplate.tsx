/**
 * PureTemplate.tsx
 * 
 * Componente puro de React que renderiza la plantilla Professional Classic
 * usando datos JSON directamente (sin contexto). Diseñado para:
 * - Server-Side Rendering (SSR) en el backend
 * - Renderizado idéntico al editor
 * 
 * Recibe todos los datos como props, no usa useContext ni hooks de browser.
 */

import React from 'react';

// Tipos para los datos del template
interface ButtonAction {
  type: 'phone' | 'whatsapp' | 'redirect';
  phoneNumber?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  redirectUrl?: string;
}

interface SocialNetwork {
  id: string;
  type: string;
  name: string;
  url: string;
  color?: string;
}

interface CustomService {
  id: string;
  title?: string;
  name?: string;  // Frontend uses 'name' for custom services
  description: string;
  icon?: string;
  imageUrl?: string;  // Frontend stores image URL here
  bgColor?: string;
  bgColorEnd?: string;
  features?: string[];
  items?: string[];  // Alternative to features in frontend
}

interface TemplateData {
  texts: Record<string, string>;
  images: Record<string, { url: string }>;
  colors: Record<string, string>;
  borderRadius: Record<string, string>;
  buttonActions: Record<string, ButtonAction>;
  customServices: CustomService[];
  serviceImages: Record<string, { url: string }>;
  servicesOrder: string[];
  socialNetworks: SocialNetwork[];
  contactInfo: any[];
  imageSizes: Record<string, { width?: number; height?: number }>;
  mapIframe?: string;
  deletedSections: string[];
  layoutSwaps: Record<string, boolean>;
}

interface PureTemplateProps {
  data: TemplateData;
  siteName: string;
}

// Helpers
const getText = (data: TemplateData, id: string, defaultValue: string): string => {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  return data.texts[prefixedId] || data.texts[unprefixedId] || data.texts[id] || defaultValue;
};

const getImage = (data: TemplateData, id: string, defaultUrl: string): string => {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  const img = data.images[prefixedId] || data.images[unprefixedId] || data.images[id];
  if (!img) return defaultUrl;
  return typeof img === 'string' ? img : img.url || defaultUrl;
};

const getServiceImage = (data: TemplateData, serviceId: string, defaultUrl: string): string => {
  const imageId = `service-${serviceId}-image`;
  const img = data.serviceImages[imageId] || data.serviceImages[serviceId];
  if (!img) return defaultUrl;
  return typeof img === 'string' ? img : img.url || defaultUrl;
};

const getColor = (data: TemplateData, id: string, defaultValue: string): string => {
  // Editor saves colors as "pc-nav-cta-button-color" in colors object
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  // Try with -color suffix first (how editor saves button colors)
  const colorSuffixId = `${prefixedId}-color`;
  const colorSuffixUnprefixed = `${unprefixedId}-color`;
  
  return data.colors[colorSuffixId] || 
         data.colors[colorSuffixUnprefixed] ||
         data.colors[prefixedId] || 
         data.colors[unprefixedId] || 
         data.colors[id] || 
         defaultValue;
};

const getBorderRadius = (data: TemplateData, id: string, defaultValue: string): string => {
  // Editor saves border radius in COLORS object as "pc-xxx-radius"
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  // Try in colors with -radius suffix (how editor saves it)
  const radiusSuffixId = `${prefixedId}-radius`;
  const radiusSuffixUnprefixed = `${unprefixedId}-radius`;
  
  // Check colors first (where editor saves it), then borderRadius as fallback
  return data.colors?.[radiusSuffixId] ||
         data.colors?.[radiusSuffixUnprefixed] ||
         data.borderRadius?.[prefixedId] || 
         data.borderRadius?.[unprefixedId] || 
         data.borderRadius?.[id] || 
         defaultValue;
};

// Check if element is deleted
const isDeleted = (data: TemplateData, id: string): boolean => {
  const deletedElements = (data as any).deletedElements || [];
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  return deletedElements.includes(id) || 
         deletedElements.includes(prefixedId) || 
         deletedElements.includes(unprefixedId);
};

const getButtonAction = (data: TemplateData, id: string): ButtonAction | undefined => {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  return data.buttonActions?.[prefixedId] || data.buttonActions?.[unprefixedId] || data.buttonActions?.[id];
};

const getButtonHref = (data: TemplateData, id: string, fallbackPhone: string): string => {
  const action = getButtonAction(data, id);
  if (!action) return `tel:${fallbackPhone}`;
  
  switch (action.type) {
    case 'phone':
      return `tel:${action.phoneNumber || fallbackPhone}`;
    case 'whatsapp':
      const num = action.whatsappNumber || fallbackPhone;
      const msg = action.whatsappMessage || '';
      return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    case 'redirect':
      return action.redirectUrl || '#';
    default:
      return `tel:${fallbackPhone}`;
  }
};

const getImageSize = (data: TemplateData, id: string): { width?: number; height?: number } | null => {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  return data.imageSizes?.[prefixedId] || data.imageSizes?.[unprefixedId] || data.imageSizes?.[id] || null;
};
// Catálogo de redes sociales con SVGs (mismo que frontend)
const socialCatalog: Record<string, { color: string; gradient?: boolean; svg: React.ReactElement }> = {
  'facebook': {
    color: '#1877F2',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
  },
  'instagram': {
    color: '#E4405F',
    gradient: true,
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
  },
  'linkedin': {
    color: '#0A66C2',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  },
  'twitter': {
    color: '#000000',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  },
  'youtube': {
    color: '#FF0000',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
  },
  'tiktok': {
    color: '#000000',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
  },
  'whatsapp': {
    color: '#25D366',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  },
  'telegram': {
    color: '#0088cc',
    svg: <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
  }
};

// Obtener SVG de red social
const getSocialSvg = (type: string): React.ReactElement => {
  const network = socialCatalog[type?.toLowerCase()];
  return network?.svg || <span className="text-white text-lg">🔗</span>;
};

// Obtener color de red social
const getSocialColor = (type: string): string => {
  const network = socialCatalog[type?.toLowerCase()];
  return network?.color || '#218089';
};

// Verificar si es gradiente
const isSocialGradient = (type: string): boolean => {
  return socialCatalog[type?.toLowerCase()]?.gradient || false;
};

// Componente Principal
export function PureTemplate({ data, siteName }: PureTemplateProps) {
  const d = data;
  
  // Extraer todos los textos
  const heroTitle = getText(d, 'hero-title', 'No tiene que enfrentar sus impuestos solo.');
  const heroSubtitle = getText(d, 'hero-subtitle', 'Ese es nuestro trabajo.');
  const heroButtonText = getText(d, 'hero-button', 'AGENDAR UNA CONSULTA');
  const heroContactText = getText(d, 'hero-contact-text', '¿Tiene preguntas? Llámenos al (212) 714-0655');
  const heroHelpText = getText(d, 'hero-help-text', 'Estamos aquí para ayudarle. Le guiaremos en el camino.');
  
  const aboutTitle = getText(d, 'about-title', 'Goldline & Company CPA PC está licenciada en Ecuador.');
  const aboutDesc1 = getText(d, 'about-description-1', 'Hemos sido su socio contable experimentado y confiable por más de 15 años.');
  const aboutDesc2 = getText(d, 'about-description-2', 'Nuestra misión es ayudar a nuestros clientes a mantener registros financieros.');
  
  const taxTitle = getText(d, 'tax-section-title', 'Las leyes tributarias de hoy son complicadas.');
  const taxDesc = getText(d, 'tax-section-description', 'Presentar una declaración de impuestos puede parecer complicado.');
  
  const contactTitle = getText(d, 'contact-title', 'Contáctanos');
  const contactSubtitle = getText(d, 'contact-subtitle', 'Estamos aquí para ayudarle con todas sus necesidades contables.');
  const contactAddress = getText(d, 'contact-address', 'Av. Principal 123, Quito, Ecuador');
  const contactPhone = getText(d, 'contact-phone', '+593 99 999 9999');
  const contactEmail = getText(d, 'contact-email', 'info@goldlinecpa.com');
  
  const footerDescription = getText(d, 'footer-description', 'Firma contable especializada con más de 15 años de experiencia.');
  const footerAddress = getText(d, 'footer-address', 'Av. Principal 123, Quito, Ecuador');
  const footerPhone = getText(d, 'footer-phone', '+593 99 999 9999');
  const footerEmail = getText(d, 'footer-email', 'info@goldlinecpa.com');
  const footerHours = getText(d, 'footer-hours', 'Lun - Vie: 9:00 AM - 6:00 PM');
  
  // Colores
  const navbarBg = getColor(d, 'navbar-bg', '#1a3a52');
  const footerBg = getColor(d, 'footer-bg', '#0f1f2e');
  const heroBtnColor = getColor(d, 'hero-cta-button', '#f97316');
  const navBtnColor = getColor(d, 'nav-cta-button', '#f97316');
  
  // Border radius
  const heroBtnRadius = getBorderRadius(d, 'hero-cta-button', '4px');
  const navBtnRadius = getBorderRadius(d, 'nav-cta-button', '4px');
  
  // Imágenes
  const heroBackground = getImage(d, 'hero-background', 'https://www.wya.cl/wp-content/uploads/2024/08/iStock-950986656-1030x687.jpg');
  const aboutImage = getImage(d, 'about-image', 'https://images.unsplash.com/photo-1758518727077-ffb66ffccced?w=1080');
  const taxImage = getImage(d, 'tax-section-image', 'https://images.unsplash.com/photo-1762427907123-c7ab022a5de7?w=1080');
  const logoUrl = getImage(d, 'logo', '') || getImage(d, 'pc-logo', '');
  const footerLogoUrl = getImage(d, 'footer-logo', '') || logoUrl;
  
  // Logo size
  const logoSize = getImageSize(d, 'logo') || getImageSize(d, 'pc-logo');
  const logoStyle = logoSize 
    ? { width: logoSize.width, height: logoSize.height }
    : { height: 48, maxWidth: 200 };
  
  // Buttons
  const whatsapp = contactPhone.replace(/\D/g, '');
  const heroBtnHref = getButtonHref(d, 'hero-cta-button', whatsapp);
  const navBtnHref = getButtonHref(d, 'nav-cta-button', whatsapp);
  
  // Servicios fijos
  const fixedServices = [
    { id: 'persona', defaultTitle: 'Persona', defaultDesc: 'Servicios contables y tributarios personalizados.', defaultIcon: '👤' },
    { id: 'empresas', defaultTitle: 'Empresas', defaultDesc: 'Optimiza tus impuestos y mantén tu contabilidad al día.', defaultIcon: '🏢' },
    { id: 'auditoria', defaultTitle: 'Auditoría Externa', defaultDesc: 'Cumple con la Superintendencia de Compañías.', defaultIcon: '🔍' },
    { id: 'legales', defaultTitle: 'Legales', defaultDesc: 'Trámites legales contables sin enredos.', defaultIcon: '⚖️' },
    { id: 'devolucion', defaultTitle: 'Devolución de Impuestos', defaultDesc: 'Recupera lo que el SRI te debe.', defaultIcon: '💰' },
    { id: 'supercias', defaultTitle: 'Supercias', defaultDesc: 'Evita multas con tus obligaciones.', defaultIcon: '📊' },
  ];
  
  const currentYear = new Date().getFullYear();
  const socialNetworks = d.socialNetworks || [];
  const customServices = d.customServices || [];
  const mapIframe = d.mapIframe || '';

  return (
    <>
      {/* HEADER */}
      <header style={{ backgroundColor: navbarBg }} className="text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" style={logoStyle} className="rounded object-contain" />
            ) : (
              <span className="text-xl font-bold">{siteName}</span>
            )}
          </div>
          
          <div className="hidden lg:flex items-center gap-6 text-sm">
            <a href="#inicio" className="hover:text-orange-400 transition-colors">Inicio</a>
            <a href="#sobre-nosotros" className="hover:text-orange-400 transition-colors">Sobre Nosotros</a>
            <a href="#servicios" className="hover:text-orange-400 transition-colors">Servicios</a>
            <a href="#contacto" className="hover:text-orange-400 transition-colors">Contáctanos</a>
          </div>
          
          <a 
            href={navBtnHref}
            style={{ backgroundColor: navBtnColor, borderRadius: navBtnRadius }}
            className="px-6 py-2 text-white font-semibold transition-transform hover:scale-105"
          >
            {getText(d, 'nav-cta-button-text', 'Llamar Ahora')}
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBackground} alt="Hero background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1a3a52]/70"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">{heroTitle}</h1>
          <span className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight block">{heroSubtitle}</span>
          
          <a 
            href={heroBtnHref}
            style={{ backgroundColor: heroBtnColor, borderRadius: heroBtnRadius }}
            className="inline-block mt-8 px-10 py-4 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            {heroButtonText}
          </a>
          
          {/* Only show if not deleted */}
          {!isDeleted(d, 'hero-contact-text') && !isDeleted(d, 'hero-help-text') && (
            <div className="mt-6">
              <p className="text-lg text-gray-200">{heroContactText}</p>
              <span className="text-sm text-gray-200 mt-2 block">{heroHelpText}</span>
            </div>
          )}
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="bg-[#1f4d6b] py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {['Persona', 'Empresas', 'Auditoría', 'Legales', 'Devolución', 'Contacto'].map((link, i) => (
              <a key={i} href={`#${link.toLowerCase()}`} className="flex items-center gap-2 text-white hover:text-orange-400 transition-colors">
                <span className="text-sm font-medium">{link}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES - Ordered by servicesOrder */}
      <section id="servicios" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Render services in order from servicesOrder */}
            {((d as any).servicesOrder || ['persona', 'empresas', 'auditoria', 'legales', 'devolucion', 'supercias']).map((serviceId: string) => {
              // Check if it's a fixed service
              const fixedService = fixedServices.find(s => s.id === serviceId);
              
              if (fixedService) {
                // Render fixed service
                const title = getText(d, `service-${fixedService.id}-title`, fixedService.defaultTitle);
                const desc = getText(d, `service-${fixedService.id}-desc`, fixedService.defaultDesc);
                const imgUrl = getServiceImage(d, fixedService.id, '');
                
                return (
                  <div key={fixedService.id} style={{ background: 'linear-gradient(to bottom right, #1a2c5b, #2d4a8c)' }} className="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
                    <div className="flex flex-col items-center mb-6">
                      {imgUrl ? (
                        <img src={imgUrl} alt={title} className="w-24 h-24 object-contain mb-4" />
                      ) : (
                        <div className="text-6xl mb-4">{fixedService.defaultIcon}</div>
                      )}
                      <h3 className="text-2xl font-bold text-center">{title}</h3>
                    </div>
                    <p className="text-blue-100 text-center mb-4">{desc}</p>
                  </div>
                );
              }
              
              // Check if it's a custom service
              const customService = customServices.find((s: any) => s.id === serviceId);
              
              if (customService) {
                // For custom services, check imageUrl first (how frontend stores it)
                const imgUrl = customService.imageUrl || getServiceImage(d, customService.id, '');
                
                return (
                  <div 
                    key={customService.id} 
                    style={{ background: `linear-gradient(to bottom right, ${customService.bgColor || '#1a2c5b'}, ${customService.bgColorEnd || '#2d4a8c'})` }} 
                    className="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105"
                  >
                    <div className="flex flex-col items-center mb-6">
                      {imgUrl ? (
                        <img src={imgUrl} alt={customService.title || customService.name} className="w-24 h-24 object-contain mb-4" />
                      ) : (
                        <div className="text-6xl mb-4">{customService.icon || '📋'}</div>
                      )}
                      <h3 className="text-2xl font-bold text-center">{customService.title || customService.name}</h3>
                    </div>
                    <p className="text-blue-100 text-center mb-4">{customService.description}</p>
                    {customService.features && customService.features.length > 0 && (
                      <ul className="text-blue-100 text-sm space-y-2">
                        {customService.features.map((f: string, i: number) => <li key={i} className="flex items-center gap-2">✓ {f}</li>)}
                      </ul>
                    )}
                    {customService.items && customService.items.length > 0 && (
                      <ul className="text-blue-100 text-sm space-y-2 mt-4">
                        {customService.items.map((item: string, i: number) => <li key={i} className="flex items-center gap-2">• {item}</li>)}
                      </ul>
                    )}
                  </div>
                );
              }
              
              return null; // Service not found
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="sobre-nosotros" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img src={aboutImage} alt="Profesionales" className="w-full h-[400px] object-cover rounded-lg shadow-xl" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">{aboutTitle}</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">{aboutDesc1}</p>
              <p className="text-lg text-gray-600 leading-relaxed">{aboutDesc2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TAX LAWS */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">{taxTitle}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{taxDesc}</p>
            </div>
            <div>
              <img src={taxImage} alt="Documentos" className="w-full h-[400px] object-cover rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{contactTitle}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{contactSubtitle}</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {getText(d, 'contact-info-title', 'Información de Contacto')}
              </h3>
              
              <div className="space-y-6">
                {/* Render contactInfo array dynamically */}
                {(d.contactInfo && d.contactInfo.length > 0 ? d.contactInfo : [
                  { id: 'contact-1', type: 'address', label: 'Dirección', content: 'Av. Principal 123, Quito, Ecuador' },
                  { id: 'contact-2', type: 'phone', label: 'Teléfono', content: '+593 99 999 9999' },
                  { id: 'contact-3', type: 'email', label: 'Email', content: 'info@goldlinecpa.com' }
                ]).map((info: any) => {
                  // Try to read edited label and content from texts (dynamic IDs)
                  const label = getText(d, `${info.id}-label`, info.label || 'Contacto');
                  const content = getText(d, `${info.id}-content`, info.content || '');
                  const iconType = info.type || 'phone';
                  
                  const icons: Record<string, string> = {
                    'address': '📍',
                    'phone': '📞',
                    'email': '✉️',
                    'fax': '📠',
                    'office': '🏢',
                    'website': '🌐',
                    'hours': '🕐'
                  };
                  
                  return (
                    <div key={info.id} className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white">{icons[iconType] || '📞'}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">{label}</h4>
                        <p className="text-gray-600">{content}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Map */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-[400px]">
              {mapIframe ? (
                <div dangerouslySetInnerHTML={{ __html: mapIframe }} className="w-full h-full" />
              ) : (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Ubicación"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: footerBg }} className="text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Column 1 */}
            <div>
              {footerLogoUrl ? (
                <img src={footerLogoUrl} alt="Logo" className="h-12 max-w-[200px] rounded object-contain mb-4" />
              ) : (
                <h3 className="text-2xl font-bold mb-4">{siteName}</h3>
              )}
              <p className="text-gray-400 text-sm leading-relaxed">{footerDescription}</p>
              
              {socialNetworks.length > 0 && (
                <div className="flex gap-3 mt-4">
                  {socialNetworks.map(network => {
                    const isGradient = isSocialGradient(network.type);
                    const bgColor = getSocialColor(network.type);
                    return (
                      <a 
                        key={network.id} 
                        href={network.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={isGradient 
                          ? { background: 'linear-gradient(45deg, #833AB4, #FD1D1D, #F77737)' }
                          : { backgroundColor: bgColor }
                        }
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                      >
                        {getSocialSvg(network.type)}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
            
            {/* Column 2 */}
            <div>
              <h4 className="text-xl font-bold mb-4">Enlaces Rápidos</h4>
              <div className="space-y-2">
                <a href="#servicios" className="text-gray-400 hover:text-white transition-colors block text-sm">→ Servicios</a>
                <a href="#sobre-nosotros" className="text-gray-400 hover:text-white transition-colors block text-sm">→ Sobre Nosotros</a>
                <a href="#contacto" className="text-gray-400 hover:text-white transition-colors block text-sm">→ Contacto</a>
              </div>
            </div>
            
            {/* Column 3 - Contact Info from array */}
            <div>
              <h4 className="text-xl font-bold mb-4">Contacto</h4>
              <div className="space-y-3">
                {(d.contactInfo && d.contactInfo.length > 0 ? d.contactInfo : [
                  { id: 'contact-1', type: 'address', content: 'Av. Principal 123, Quito, Ecuador' },
                  { id: 'contact-2', type: 'phone', content: '+593 99 999 9999' },
                  { id: 'contact-3', type: 'email', content: 'info@goldlinecpa.com' }
                ]).map((info: any) => {
                  const content = getText(d, `${info.id}-content`, info.content || '');
                  const icons: Record<string, string> = {
                    'address': '📍',
                    'phone': '📞',
                    'email': '✉️',
                    'fax': '📠',
                    'office': '🏢',
                    'website': '🌐',
                    'hours': '🕐'
                  };
                  return (
                    <div key={info.id} className="flex items-center gap-2">
                      <span className="text-teal-400">{icons[info.type] || '📞'}</span>
                      <p className="text-gray-400 text-sm">{content}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                © {currentYear} {siteName}. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a 
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 z-50"
        title="Contáctanos por WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  );
}

export default PureTemplate;
