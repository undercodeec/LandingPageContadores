/**
 * PLANTILLA ESTÁTICA: Professional Classic
 * Versión para generación de HTML estático en Node.js.
 * Retorna strings HTML directamente, sin JSX.
 * 
 * IDs sincronizados con ProfessionalClassicTemplateEditable.tsx (prefijo pc-)
 */

// Función auxiliar para escapar HTML
function escapeHtml(text: string | undefined): string {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Función para obtener URL de imagen (soporta objeto {url} o string directo)
function getImageUrl(img: any): string {
  if (!img) return '';
  if (typeof img === 'string') return img;
  if (typeof img === 'object' && img.url) return img.url;
  return '';
}

// Función para obtener icono de red social
function getSocialIcon(type: string): string {
  const icons: Record<string, string> = {
    'facebook': '𝑓',
    'twitter': '𝕏',
    'instagram': '📷',
    'linkedin': 'in',
    'youtube': '▶',
    'tiktok': '♪',
    'whatsapp': '📱',
    'email': '✉',
    'website': '🌐'
  };
  return icons[type?.toLowerCase()] || '🔗';
}

interface TemplateProps {
  content: any;
  siteName: string;
}

/**
 * Genera el HTML de la plantilla Professional Classic
 */
export function ProfessionalClassicStatic({ content, siteName }: TemplateProps): string {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const colors = content?.colors || {};
  const customServices = content?.customServices || [];
  // ✅ Extraer datos adicionales del content
  const serviceImages = content?.serviceImages || {};
  const servicesOrder = content?.servicesOrder || [];
  const textStyles = content?.textStyles || {};
  const serviceImageSizes = content?.serviceImageSizes || {};
  // ✅ NUEVOS: Datos adicionales para renderizado completo
  const socialNetworks = content?.socialNetworks || [];
  const contactInfo = content?.contactInfo || [];
  const imageSizes = content?.imageSizes || {};
  const iconChanges = content?.iconChanges || {};
  const mapIframe = content?.mapIframe || texts['map-iframe'] || '';

  // ============================================
  // HELPER: Buscar texto con fallback de IDs
  // Primero intenta con prefijo pc-, luego sin prefijo
  // ============================================
  const getText = (id: string, defaultValue: string): string => {
    const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
    const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
    
    return texts[prefixedId] || texts[unprefixedId] || defaultValue;
  };

  const getImage = (id: string): string => {
    const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
    const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
    
    return getImageUrl(images[prefixedId]) || getImageUrl(images[unprefixedId]) || '';
  };

  const getColor = (id: string, defaultValue: string): string => {
    const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
    const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
    
    return colors[prefixedId] || colors[unprefixedId] || defaultValue;
  };

  // ✅ NUEVO: Helper para obtener imágenes de servicios
  const getServiceImage = (serviceId: string, defaultUrl: string): string => {
    // Las imágenes de servicios se guardan con IDs como 'service-persona-image'
    const imageId = `service-${serviceId}-image`;
    const url = getImageUrl(serviceImages[imageId]) || getImageUrl(serviceImages[serviceId]) || '';
    return url || defaultUrl;
  };
  const heroTitle = escapeHtml(getText('hero-title', 'No tiene que enfrentar sus impuestos solo.'));
  const heroSubtitle = escapeHtml(getText('hero-subtitle', 'Ese es nuestro trabajo.'));
  const heroButtonText = escapeHtml(getText('hero-button', 'AGENDAR UNA CONSULTA'));
  const heroContactText = escapeHtml(getText('hero-contact-text', '¿Tiene preguntas? Llámenos al (212) 714-0655'));
  const heroHelpText = escapeHtml(getText('hero-help-text', 'Estamos aquí para ayudarle. Le guiaremos en el camino.'));

  // Servicios (estos se manejan diferente, son dinámicos)
  const serviceIndividualTitle = escapeHtml(getText('service-persona-title', 'Persona'));
  const serviceIndividualDesc = escapeHtml(getText('service-persona-desc', 'Servicios contables y tributarios personalizados.'));
  const serviceBusinessTitle = escapeHtml(getText('service-empresas-title', 'Empresas'));
  const serviceBusinessDesc = escapeHtml(getText('service-empresas-desc', 'Optimiza tus impuestos y mantén tu contabilidad personal al día.'));
  const serviceTaxTitle = escapeHtml(getText('service-auditoria-title', 'Auditoría Externa'));
  const serviceTaxDesc = escapeHtml(getText('service-auditoria-desc', 'Cumple con la Superintendencia de Compañías sin complicaciones.'));
  const serviceSoftwareTitle = escapeHtml(getText('service-legales-title', 'Legales'));
  const serviceSoftwareDesc = escapeHtml(getText('service-legales-desc', 'Trámites legales contables sin enredos.'));

  // About
  const aboutTitle = escapeHtml(getText('about-title', 'Goldline & Company CPA PC está licenciada en Ecuador y se especializa en Contabilidad.'));
  const aboutDesc1 = escapeHtml(getText('about-description-1', 'Hemos sido su socio contable experimentado y confiable por más de 15 años, ofreciendo un amplio abanico de servicios para dueños de negocios, ejecutivos e individuos independientes.'));
  const aboutDesc2 = escapeHtml(getText('about-description-2', 'Nuestra misión es ayudar a nuestros clientes a mantener registros financieros y cumplir con sus obligaciones tributarias de manera eficiente y efectiva.'));

  // Tax section
  const taxSectionTitle = escapeHtml(getText('tax-section-title', 'Las leyes tributarias de hoy son complicadas.'));
  const taxSectionDesc = escapeHtml(getText('tax-section-description', 'Presentar una declaración de impuestos puede parecer complicado. Si usted también se siente abrumado, desconcertado y confundido por todo lo que necesita hacer, entonces puede usar un programa de software como QuickBooks para ayudar con la contabilidad de su pequeña empresa.'));

  // Contact
  const contactTitle = escapeHtml(getText('contact-title', 'Contáctanos'));
  const contactSubtitle = escapeHtml(getText('contact-subtitle', 'Estamos aquí para ayudarle con todas sus necesidades contables y tributarias.'));
  const contactAddress = escapeHtml(getText('contact-address', 'Av. Principal 123, Edificio Corporativo, Piso 5, Oficina 501, Quito, Ecuador'));
  const contactPhone = getText('contact-phone', '+593 99 999 9999');
  const contactEmail = getText('contact-email', 'info@goldlinecpa.com');

  // Footer
  const footerTitle = escapeHtml(getText('footer-title', 'Goldline & Company'));
  const footerDescription = escapeHtml(getText('footer-description', 'Firma contable especializada con más de 15 años de experiencia brindando servicios de excelencia en contabilidad, tributación y asesoría financiera.'));
  const footerAddress = escapeHtml(getText('footer-address', 'Av. Principal 123, Edificio Corporativo, Piso 5, Quito, Ecuador'));
  const footerPhone = getText('footer-phone', '+593 99 999 9999');
  const footerEmail = getText('footer-email', 'info@goldlinecpa.com');
  const footerHours = escapeHtml(getText('footer-hours', 'Lun - Vie: 9:00 AM - 6:00 PM'));

  // ============================================
  // IMÁGENES - Busca con y sin prefijo pc-
  // ============================================
  const heroBackgroundUrl = getImage('hero-background') || 'https://images.unsplash.com/photo-1699441206677-40330fa8e393?w=1080';
  const companyLogoUrl = getImage('company-logo');
  const aboutImageUrl = getImage('about-image') || 'https://images.unsplash.com/photo-1758518727077-ffb66ffccced?w=1080';
  const taxSectionImageUrl = getImage('tax-section-image') || 'https://images.unsplash.com/photo-1762427907123-c7ab022a5de7?w=1080';

  // ============================================
  // COLORES - Busca con y sin prefijo pc-
  // ============================================
  const navbarBg = getColor('navbar-bg', '#1a3a52');
  const footerBg = getColor('footer-bg', '#0f1f2e');
  
  // Colores de botones (se guardan cuando el usuario cambia el color)
  const heroCTAButtonColor = getColor('hero-cta-button', '#f97316');
  const navCTAButtonColor = getColor('nav-cta-button', '#f97316');

  // ============================================
  // BUTTON ACTIONS - URLs dinámicas configuradas por el usuario
  // ============================================
  const buttonActions = content?.buttonActions || {};
  
  const getButtonAction = (id: string) => {
    const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
    const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
    return buttonActions[prefixedId] || buttonActions[unprefixedId] || buttonActions[id];
  };

  const getButtonHref = (id: string, fallbackPhone: string): string => {
    const action = getButtonAction(id);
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

  // ============================================
  // BORDER RADIUS - Configurados por el usuario
  // ============================================
  const borderRadius = content?.borderRadius || {};
  
  const getBorderRadius = (id: string, defaultValue: string): string => {
    const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
    const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
    return borderRadius[prefixedId] || borderRadius[unprefixedId] || borderRadius[id] || defaultValue;
  };

  // ============================================
  // SECTION ORDER & LAYOUT - Orden configurado por el usuario
  // ============================================
  const sectionOrder = content?.sectionOrder || [];
  const deletedSections = content?.deletedSections || [];
  const layoutSwaps = content?.layoutSwaps || {};

  const isSectionVisible = (sectionId: string): boolean => {
    return !deletedSections.includes(sectionId);
  };

  const isLayoutSwapped = (sectionId: string): boolean => {
    return layoutSwaps[sectionId] || false;
  };

  // Hero button uses buttonActions
  const heroBtnHref = getButtonHref('hero-cta-button', contactPhone.replace(/\D/g, ''));
  const heroBtnRadius = getBorderRadius('hero-cta-button', '4px');
  const navBtnHref = getButtonHref('nav-cta-button', contactPhone.replace(/\D/g, ''));
  const navBtnRadius = getBorderRadius('nav-cta-button', '4px');

  // ============================================
  // IMAGE SIZES - Para logo y otras imágenes redimensionables
  // ============================================
  const getImageSize = (id: string): { width?: number; height?: number } | null => {
    const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
    const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
    return imageSizes[prefixedId] || imageSizes[unprefixedId] || imageSizes[id] || null;
  };

  const safeSiteName = escapeHtml(siteName || 'Goldline & Company');
  const currentYear = new Date().getFullYear();
  const whatsapp = contactPhone.replace(/\D/g, '');

  // Logo HTML - Usa logo subido con tamaños personalizados
  const defaultLogoUrl = 'https://lvjiagxynbhvfwcfbbay.supabase.co/storage/v1/object/public/assets/logo-sri-default.png';
  const logoUrl = getImage('logo') || getImage('pc-logo') || defaultLogoUrl;
  const logoSize = getImageSize('logo') || getImageSize('pc-logo');
  const logoSizeStyle = logoSize 
    ? `width: ${logoSize.width}px; height: ${logoSize.height}px;`
    : 'height: 48px; max-width: 200px;';
  const logoHtml = `<img src="${escapeHtml(logoUrl)}" alt="Logo" style="${logoSizeStyle}" class="rounded object-contain">`;

  // Footer Logo HTML
  const footerLogoUrl = getImage('footer-logo') || getImage('pc-footer-logo') || logoUrl;
  const footerLogoSize = getImageSize('footer-logo') || getImageSize('pc-footer-logo');
  const footerLogoSizeStyle = footerLogoSize 
    ? `width: ${footerLogoSize.width}px; height: ${footerLogoSize.height}px;`
    : 'height: 48px; max-width: 200px;';
  const footerLogoHtml = `<img src="${escapeHtml(footerLogoUrl)}" alt="Logo" style="${footerLogoSizeStyle}" class="rounded object-contain mb-4">`;

  return `
    <!-- HEADER / NAVBAR -->
    <header style="background-color: ${escapeHtml(navbarBg)};" class="text-white py-3 px-4">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <!-- Logo -->
        <div class="flex items-center gap-3">
          ${logoHtml}
        </div>

        <!-- Navigation Links -->
        <div class="hidden lg:flex items-center gap-6 text-sm">
          <a href="#inicio" class="hover:text-orange-400 transition-colors">${escapeHtml(getText('nav-inicio', 'Inicio'))}</a>
          <a href="#sobre-nosotros" class="hover:text-orange-400 transition-colors">${escapeHtml(getText('nav-nosotros', 'Sobre Nosotros'))}</a>
          <a href="#servicios" class="hover:text-orange-400 transition-colors">${escapeHtml(getText('nav-servicios', 'Servicios'))}</a>
          <a href="#contacto" class="hover:text-orange-400 transition-colors">${escapeHtml(getText('nav-contacto', 'Contáctanos'))}</a>
        </div>

        <!-- CTA Button -->
        <div class="flex items-center gap-3">
          <a href="${escapeHtml(navBtnHref)}" style="background-color: ${escapeHtml(navCTAButtonColor)}; border-radius: ${escapeHtml(navBtnRadius)};" class="px-5 py-2 text-white text-sm font-semibold transition-colors flex items-center gap-2 hover:opacity-90"${navBtnHref.includes('wa.me') ? ' target="_blank" rel="noopener noreferrer"' : ''}>
            📞 ${escapeHtml(getText('nav-cta-text', 'LLAMAR AHORA'))}
          </a>
        </div>
      </div>
    </header>

    <!-- HERO SECTION -->
    <section id="inicio" class="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      <!-- Background Image with Overlay -->
      <div class="absolute inset-0">
        <img src="${escapeHtml(heroBackgroundUrl)}" alt="Hero background" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-[#1a3a52]/70"></div>
      </div>

      <!-- Hero Content -->
      <div class="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 class="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">
          ${heroTitle}
        </h1>
        <p class="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          ${heroSubtitle}
        </p>
        
        <a href="${escapeHtml(heroBtnHref)}"${heroBtnHref.includes('wa.me') || heroBtnHref.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''} style="background-color: ${escapeHtml(heroCTAButtonColor)}; border-radius: ${escapeHtml(heroBtnRadius)};" class="inline-block mt-8 px-10 py-4 text-white font-bold text-lg shadow-lg transition-all hover:opacity-90">
          ${heroButtonText}
        </a>

        <div class="mt-6">
          <p class="text-lg text-gray-200">${heroContactText}</p>
          <span class="text-sm text-gray-200 mt-2 block">${heroHelpText}</span>
        </div>
      </div>
    </section>

    <!-- QUICK LINKS BAR -->
    <section style="background-color: ${escapeHtml(getColor('quicklinks-bg', '#1a3a52'))};" class="py-4">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <a href="#sobre-nosotros" class="flex items-center gap-3 text-white hover:text-orange-400 transition-colors">
            <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            </div>
            <span class="text-sm font-medium">${escapeHtml(getText('quicklink-about', 'Nosotros'))}</span>
          </a>
          <a href="#servicios" class="flex items-center gap-3 text-white hover:text-orange-400 transition-colors">
            <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
            </div>
            <span class="text-sm font-medium">${escapeHtml(getText('quicklink-services', 'Servicios'))}</span>
          </a>
          <a href="#guias" class="flex items-center gap-3 text-white hover:text-orange-400 transition-colors">
            <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            <span class="text-sm font-medium">${escapeHtml(getText('quicklink-tax-guides', 'Guías Tributarias'))}</span>
          </a>
          <a href="#recursos" class="flex items-center gap-3 text-white hover:text-orange-400 transition-colors">
            <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            </div>
            <span class="text-sm font-medium">${escapeHtml(getText('quicklink-resources', 'Recursos Contables'))}</span>
          </a>
          <a href="#consultoria" class="flex items-center gap-3 text-white hover:text-orange-400 transition-colors">
            <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
            </div>
            <span class="text-sm font-medium">${escapeHtml(getText('quicklink-consulting', 'Consultoría'))}</span>
          </a>
          <a href="#contacto" class="flex items-center gap-3 text-white hover:text-orange-400 transition-colors">
            <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            </div>
            <span class="text-sm font-medium">${escapeHtml(getText('quicklink-contact', 'Contacto'))}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- SERVICES SECTION -->
    <section id="servicios" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-6">
          <!-- Persona -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              ${getServiceImage('persona', '') 
                ? `<img src="${escapeHtml(getServiceImage('persona', ''))}" alt="${serviceIndividualTitle}" class="w-24 h-24 object-contain mb-4">` 
                : `<div class="text-6xl mb-4">👤</div>`}
              <h3 class="text-2xl font-bold text-center">${serviceIndividualTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceIndividualDesc}</p>
          </div>

          <!-- Empresas -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              ${getServiceImage('empresas', '') 
                ? `<img src="${escapeHtml(getServiceImage('empresas', ''))}" alt="${serviceBusinessTitle}" class="w-24 h-24 object-contain mb-4">` 
                : `<div class="text-6xl mb-4">🏢</div>`}
              <h3 class="text-2xl font-bold text-center">${serviceBusinessTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceBusinessDesc}</p>
          </div>

          <!-- Auditoria -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              ${getServiceImage('auditoria', '') 
                ? `<img src="${escapeHtml(getServiceImage('auditoria', ''))}" alt="${serviceTaxTitle}" class="w-24 h-24 object-contain mb-4">` 
                : `<div class="text-6xl mb-4">🔍</div>`}
              <h3 class="text-2xl font-bold text-center">${serviceTaxTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceTaxDesc}</p>
          </div>

          <!-- Legales -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              ${getServiceImage('legales', '') 
                ? `<img src="${escapeHtml(getServiceImage('legales', ''))}" alt="${serviceSoftwareTitle}" class="w-24 h-24 object-contain mb-4">` 
                : `<div class="text-6xl mb-4">⚖️</div>`}
              <h3 class="text-2xl font-bold text-center">${serviceSoftwareTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceSoftwareDesc}</p>
          </div>

          <!-- Devolución -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              ${getServiceImage('devolucion', '') 
                ? `<img src="${escapeHtml(getServiceImage('devolucion', ''))}" alt="${escapeHtml(getText('service-devolucion-title', 'Devolución de Impuestos'))}" class="w-24 h-24 object-contain mb-4">` 
                : `<div class="text-6xl mb-4">💰</div>`}
              <h3 class="text-2xl font-bold text-center">${escapeHtml(getText('service-devolucion-title', 'Devolución de Impuestos'))}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${escapeHtml(getText('service-devolucion-desc', 'Recupera lo que el SRI te debe.'))}</p>
          </div>

          <!-- Supercias -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              ${getServiceImage('supercias', '') 
                ? `<img src="${escapeHtml(getServiceImage('supercias', ''))}" alt="${escapeHtml(getText('service-supercias-title', 'Supercias'))}" class="w-24 h-24 object-contain mb-4">` 
                : `<div class="text-6xl mb-4">📊</div>`}
              <h3 class="text-2xl font-bold text-center">${escapeHtml(getText('service-supercias-title', 'Supercias'))}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${escapeHtml(getText('service-supercias-desc', 'Evita multas con tus obligaciones ante la Superintendencia.'))}</p>
          </div>

          <!-- Custom Services created by user -->
          ${customServices.map((service: any) => `
            <div style="background: linear-gradient(to bottom right, ${escapeHtml(service.bgColor || '#1a2c5b')}, ${escapeHtml(service.bgColorEnd || '#2d4a8c')});" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
              <div class="flex flex-col items-center mb-6">
                ${getServiceImage(service.id, '') 
                  ? `<img src="${escapeHtml(getServiceImage(service.id, ''))}" alt="${escapeHtml(service.title)}" class="w-24 h-24 object-contain mb-4">` 
                  : service.icon 
                    ? `<div class="text-6xl mb-4">${service.icon}</div>`
                    : `<div class="text-6xl mb-4">📋</div>`}
                <h3 class="text-2xl font-bold text-center">${escapeHtml(service.title || 'Nuevo Servicio')}</h3>
              </div>
              <p class="text-blue-100 text-center mb-4">${escapeHtml(service.description || '')}</p>
              ${service.features && service.features.length > 0 ? `
                <ul class="text-blue-100 text-sm space-y-2">
                  ${service.features.map((feature: string) => `<li class="flex items-center gap-2">✓ ${escapeHtml(feature)}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ABOUT SECTION -->
    <section id="sobre-nosotros" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Image -->
          <div class="order-2 lg:order-1">
            <img src="${escapeHtml(aboutImageUrl)}" alt="Profesionales de negocios" class="w-full h-[400px] object-cover rounded-lg shadow-xl">
          </div>

          <!-- Content -->
          <div class="order-1 lg:order-2">
            <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">${aboutTitle}</h2>
            <p class="text-lg text-gray-600 mb-4 leading-relaxed">${aboutDesc1}</p>
            <p class="text-lg text-gray-600 leading-relaxed">${aboutDesc2}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- TAX LAWS SECTION -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">${taxSectionTitle}</h2>
            <p class="text-lg text-gray-600 leading-relaxed">${taxSectionDesc}</p>
          </div>

          <!-- Image -->
          <div>
            <img src="${escapeHtml(taxSectionImageUrl)}" alt="Documentos contables" class="w-full h-[400px] object-cover rounded-lg shadow-xl">
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT SECTION -->
    <section id="contacto" class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">${contactTitle}</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">${contactSubtitle}</p>
        </div>

        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Contact Information -->
          <div class="space-y-6">
            <div class="bg-white rounded-lg shadow-md p-8">
              <h3 class="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
              
              <!-- Address -->
              <div class="flex items-start gap-4 mb-6">
                <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white">📍</span>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 mb-1">Dirección</h4>
                  <p class="text-gray-600">${contactAddress}</p>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-4 mb-6">
                <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white">📞</span>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 mb-1">Teléfono</h4>
                  <p class="text-gray-600">${escapeHtml(contactPhone)}</p>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white">✉️</span>
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 mb-1">Email</h4>
                  <p class="text-gray-600">${escapeHtml(contactEmail)}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Google Maps -->
          <div class="bg-white rounded-lg shadow-md overflow-hidden h-[400px]">
            ${mapIframe ? mapIframe : `
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
                width="100%"
                height="100%"
                style="border: 0;"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación"
              ></iframe>
            `}
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer style="background-color: ${escapeHtml(footerBg)};" class="text-white py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <!-- Columna 1: Sobre Nosotros con Logo -->
          <div>
            ${footerLogoHtml}
            <p class="text-gray-400 text-sm leading-relaxed">${footerDescription}</p>
            
            <!-- Redes Sociales -->
            ${socialNetworks.length > 0 ? `
              <div class="flex gap-3 mt-4">
                ${socialNetworks.map((network: any) => `
                  <a href="${escapeHtml(network.url || '#')}" target="_blank" rel="noopener noreferrer" 
                     class="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                     style="background-color: ${escapeHtml(network.color || '#218089')};">
                    <span class="text-white text-lg">${getSocialIcon(network.type || network.name)}</span>
                  </a>
                `).join('')}
              </div>
            ` : `
              <div class="flex gap-3 mt-4">
                <a href="#" class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <span class="text-white">f</span>
                </a>
                <a href="#" class="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors">
                  <span class="text-white">t</span>
                </a>
                <a href="#" class="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                  <span class="text-white">i</span>
                </a>
              </div>
            `}
          </div>

          <!-- Columna 2: Enlaces Rápidos -->
          <div>
            <h4 class="text-xl font-bold mb-4">Enlaces Rápidos</h4>
            <div class="space-y-2">
              <a href="#servicios" class="text-gray-400 hover:text-white transition-colors block text-sm">→ Servicios</a>
              <a href="#sobre-nosotros" class="text-gray-400 hover:text-white transition-colors block text-sm">→ Sobre Nosotros</a>
              <a href="#contacto" class="text-gray-400 hover:text-white transition-colors block text-sm">→ Contacto</a>
            </div>
          </div>

          <!-- Columna 3: Contacto -->
          <div>
            <h4 class="text-xl font-bold mb-4">Contacto</h4>
            <div class="space-y-3">
              <div class="flex items-start gap-2">
                <span class="text-teal-400 mt-1">📍</span>
                <p class="text-gray-400 text-sm">${footerAddress}</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-teal-400">📞</span>
                <p class="text-gray-400 text-sm">${escapeHtml(footerPhone)}</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-teal-400">✉️</span>
                <p class="text-gray-400 text-sm">${escapeHtml(footerEmail)}</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-teal-400">🕐</span>
                <p class="text-gray-400 text-sm">${footerHours}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Separador -->
        <div class="border-t border-gray-700 pt-8">
          <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-sm text-gray-400">
              &copy; ${currentYear} ${safeSiteName}. Todos los derechos reservados.
            </p>
            <div class="flex gap-4">
              <span class="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Política de Privacidad</span>
              <span class="text-gray-600">|</span>
              <span class="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Términos de Servicio</span>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <!-- WhatsApp FAB Button -->
    <a href="https://wa.me/${whatsapp}" 
       target="_blank" 
       rel="noopener noreferrer"
       class="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 z-50"
       title="Contáctanos por WhatsApp">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  `;
}

export default ProfessionalClassicStatic;
