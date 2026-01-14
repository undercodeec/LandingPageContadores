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

  // ============================================
  // TEXTOS - Busca con y sin prefijo pc-
  // ============================================
  // Hero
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

  const safeSiteName = escapeHtml(siteName || 'Goldline & Company');
  const currentYear = new Date().getFullYear();
  const whatsapp = contactPhone.replace(/\D/g, '');

  // Logo HTML - Usa logo subido o el logo por defecto del SRI
  // El logo del frontend es de: 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png'
  const defaultLogoUrl = 'https://lvjiagxynbhvfwcfbbay.supabase.co/storage/v1/object/public/assets/logo-sri-default.png';
  const logoUrl = getImage('logo') || getImage('pc-logo') || defaultLogoUrl;
  const logoHtml = logoUrl && logoUrl !== defaultLogoUrl
    ? `<img src="${escapeHtml(logoUrl)}" alt="Logo" class="h-12 max-w-[200px] rounded object-contain">`
    : `<img src="${escapeHtml(defaultLogoUrl)}" alt="Logo SRI" class="h-12 max-w-[200px] rounded object-contain">`;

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
          <a href="tel:${whatsapp}" style="background-color: ${escapeHtml(navCTAButtonColor)};" class="px-5 py-2 text-white text-sm font-semibold rounded transition-colors flex items-center gap-2 hover:opacity-90">
            📞 LLAMAR AHORA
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
        
        <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" style="background-color: ${escapeHtml(heroCTAButtonColor)};" class="inline-block mt-8 px-10 py-4 text-white font-bold text-lg rounded shadow-lg transition-all hover:opacity-90">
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
              <div class="text-6xl mb-4">👤</div>
              <h3 class="text-2xl font-bold text-center">${serviceIndividualTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceIndividualDesc}</p>
          </div>

          <!-- Empresas -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              <div class="text-6xl mb-4">🏢</div>
              <h3 class="text-2xl font-bold text-center">${serviceBusinessTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceBusinessDesc}</p>
          </div>

          <!-- Auditoria -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              <div class="text-6xl mb-4">🔍</div>
              <h3 class="text-2xl font-bold text-center">${serviceTaxTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceTaxDesc}</p>
          </div>

          <!-- Legales -->
          <div style="background: linear-gradient(to bottom right, #1a2c5b, #2d4a8c);" class="rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105">
            <div class="flex flex-col items-center mb-6">
              <div class="text-6xl mb-4">⚖️</div>
              <h3 class="text-2xl font-bold text-center">${serviceSoftwareTitle}</h3>
            </div>
            <p class="text-blue-100 text-center mb-4">${serviceSoftwareDesc}</p>
          </div>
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
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
              width="100%"
              height="100%"
              style="border: 0;"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación de Goldline & Company"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer style="background-color: ${escapeHtml(footerBg)};" class="text-white py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <!-- Columna 1: Sobre Nosotros -->
          <div>
            <h3 class="text-2xl font-bold mb-4">${footerTitle}</h3>
            <p class="text-gray-400 text-sm leading-relaxed">${footerDescription}</p>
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
  `;
}

export default ProfessionalClassicStatic;
