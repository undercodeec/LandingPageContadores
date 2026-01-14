/**
 * PLANTILLA ESTÁTICA: Modern Minimalist
 * 
 * Versión para generación de HTML estático en Node.js.
 * Retorna strings HTML directamente, sin JSX.
 */

// Interfaces para tipado
interface SiteContent {
  texts?: Record<string, string>;
  images?: Record<string, { url: string }>;
  colors?: Record<string, string>;
  customServices?: Array<{
    id?: string;
    title?: string;
    name?: string;
    description: string;
    image?: string;
    imageUrl?: string;
    items?: string[];
  }>;
  socialNetworks?: Array<{
    id: string;
    url: string;
    platform?: string;
  }>;
  [key: string]: unknown;
}

interface TemplateProps {
  content: SiteContent;
  siteName: string;
}

// Iconos SVG como strings
const icons: Record<string, string> = {
  phone: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>`,
  mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>`,
  whatsapp: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>`,
  checkCircle: `<svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  clock: `<svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  lightning: `<svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
  </svg>`
};

// Función auxiliar para escapar HTML
function escapeHtml(text: string | null | undefined): string {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Genera el HTML de la plantilla Modern Minimalist
 */
export function ModernMinimalistStatic({ content, siteName }: TemplateProps): string {
  // Extraer datos del content
  const texts = content?.texts || {};
  const images = content?.images || {};
  const colors = content?.colors || {};
  const customServices = content?.customServices || [];
  const socialNetworks = content?.socialNetworks || [];

  // ============================================
  // TEXTOS - IDs sincronizados con frontend (mm-)
  // ============================================
  
  // Hero Section
  const heroBadge = escapeHtml(texts['mm-hero-badge'] || 'Servicios Contables Profesionales');
  const heroTitle = escapeHtml(texts['mm-hero-title'] || 'El Contador EC');
  const heroCTA1 = escapeHtml(texts['mm-hero-cta1'] || 'Solicitar Consultoría');
  const heroCTA2 = escapeHtml(texts['mm-hero-cta2'] || 'Ver Planes');
  
  // Why Choose Us
  const whyChooseTitle = escapeHtml(texts['mm-whychoose-title'] || '¿Por qué elegir El Contador EC?');
  const whyChooseDesc = escapeHtml(texts['mm-whychoose-description'] || 'Somos un equipo de profesionales comprometidos con el éxito financiero de tu empresa.');
  
  // Services
  const servicesTitle = escapeHtml(texts['mm-services-title'] || 'Soluciones Contables para Personas, Empresas y Auditorías');
  const servicesSubtitle = escapeHtml(texts['mm-services-subtitle'] || 'Ofrecemos servicios integrales adaptados a cada etapa de tu negocio');
  
  // Pricing
  const pricingBadge = escapeHtml(texts['mm-pricing-badge'] || 'Precios Transparentes');
  const pricingTitle = escapeHtml(texts['mm-pricing-title'] || 'Mantén tu Empresa en Orden con Nuestras Soluciones');
  const pricingSubtitle = escapeHtml(texts['mm-pricing-subtitle'] || 'Elige el plan que mejor se adapte a las necesidades de tu negocio');
  
  // Plans
  const plan1Name = escapeHtml(texts['mm-plan1-name'] || 'Auditoría Externa');
  const plan1Tagline = escapeHtml(texts['mm-plan1-tagline'] || 'Auditorías independientes');
  const plan1Price = escapeHtml(texts['mm-plan1-price'] || '$600');
  const plan1PriceSuffix = escapeHtml(texts['mm-plan1-price-suffix'] || 'Por proyecto');
  
  const plan2Name = escapeHtml(texts['mm-plan2-name'] || 'Flores Empresas');
  const plan2Tagline = escapeHtml(texts['mm-plan2-tagline'] || 'Gestión contable completa');
  const plan2Price = escapeHtml(texts['mm-plan2-price'] || '$150');
  const plan2PriceSuffix = escapeHtml(texts['mm-plan2-price-suffix'] || 'Mensual');
  
  const plan3Name = escapeHtml(texts['mm-plan3-name'] || 'Pequeños');
  const plan3Tagline = escapeHtml(texts['mm-plan3-tagline'] || 'Para emprendedores');
  const plan3Price = escapeHtml(texts['mm-plan3-price'] || '$120');
  const plan3PriceSuffix = escapeHtml(texts['mm-plan3-price-suffix'] || 'Mensual');
  
  // Team
  const teamTitle = escapeHtml(texts['mm-team-title'] || 'Conoce a Nuestro Equipo');
  const teamSubtitle = escapeHtml(texts['mm-team-subtitle'] || 'Profesionales certificados comprometidos con tu éxito financiero');
  
  // Testimonials
  const testimonialsTitle = escapeHtml(texts['mm-testimonials-title'] || 'Lo que dicen nuestros clientes');
  const testimonialsSubtitle = escapeHtml(texts['mm-testimonials-subtitle'] || 'Testimonios reales de empresas que confiaron en nosotros');
  
  // Contact Info
  const contactInfoTitle = escapeHtml(texts['mm-contactinfo-title'] || 'Encuéntranos');
  const contactInfoSubtitle = escapeHtml(texts['mm-contactinfo-subtitle'] || 'Visítanos en nuestra oficina o contáctanos');
  const contactPhone = texts['mm-contactinfo-phone1'] || '+593 99 999 9999';
  const contactEmail = texts['mm-contactinfo-email1'] || 'info@contador.ec';
  const contactAddress = escapeHtml(texts['mm-contactinfo-address1'] || 'Quito, Ecuador');
  
  // Footer
  const footerTitle = escapeHtml(texts['mm-footer-title'] || siteName || 'El Contador EC');
  const footerDescription = escapeHtml(texts['mm-footer-description'] || 'Servicios contables profesionales');
  const footerCopyright = escapeHtml(texts['mm-footer-copyright'] || `© ${new Date().getFullYear()} ${siteName}. Todos los derechos reservados.`);
  
  const whatsapp = contactPhone.replace(/\D/g, '');

  // ============================================
  // IMÁGENES - IDs sincronizados con frontend (mm-)
  // ============================================
  const getImageUrl = (img: any): string => {
    if (!img) return '';
    if (typeof img === 'string') return img;
    if (typeof img === 'object' && img.url) return img.url;
    return '';
  };
  
  const heroImage = getImageUrl(images['mm-hero-image']);
  const heroColor = colors['mm-hero-bg'] || '#1e3a5f';

  // Servicios por defecto si no hay personalizados
  const defaultServices = [
    {
      title: 'Contabilidad General',
      description: 'Llevamos la contabilidad de tu empresa de forma ordenada y al día con todas las normativas vigentes.',
      items: ['Balance General', 'Estado de Resultados', 'Libro Diario', 'Mayor General']
    },
    {
      title: 'Declaración de Impuestos',
      description: 'Nos encargamos de todas tus obligaciones tributarias ante el SRI de manera oportuna.',
      items: ['IVA Mensual', 'Retenciones', 'Impuesto a la Renta', 'Anexos Transaccionales']
    },
    {
      title: 'Asesoría Tributaria',
      description: 'Te ayudamos a optimizar tu carga fiscal de forma legal y eficiente.',
      items: ['Planificación Fiscal', 'Beneficios Tributarios', 'Consultas', 'Representación ante SRI']
    }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;

  // Generar HTML de servicios
  const servicesHtml = services.map((service, index) => `
    <div class="service-card">
      ${service.image ? `<img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.title)}" class="w-full h-48 object-cover rounded-lg mb-4">` : ''}
      <h3 class="text-xl font-semibold text-gray-900 mb-3">
        ${escapeHtml(service.title)}
      </h3>
      <p class="text-gray-600 mb-4">
        ${escapeHtml(service.description)}
      </p>
      ${service.items && service.items.length > 0 ? `
        <ul class="check-list">
          ${service.items.map(item => `<li class="text-gray-700">${escapeHtml(item)}</li>`).join('')}
        </ul>
      ` : ''}
    </div>
  `).join('');

  // Generar HTML de redes sociales
  const socialHtml = socialNetworks.length > 0 ? `
    <div class="flex gap-4">
      ${socialNetworks.map(social => `
        <a 
          href="${escapeHtml(social.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
        >
          <span class="text-sm">${escapeHtml(social.platform?.charAt(0).toUpperCase())}</span>
        </a>
      `).join('')}
    </div>
  ` : '';

  const currentYear = new Date().getFullYear();
  const safeSiteName = escapeHtml(siteName || 'Contador Profesional');

  // Hero background style
  const heroStyle = heroImage 
    ? `background-color: ${heroColor}; background-image: url('${escapeHtml(heroImage)}'); background-size: cover; background-position: center;`
    : `background-color: ${heroColor};`;

  return `
    <!-- ==================== HERO SECTION ==================== -->
    <section class="relative min-h-screen flex items-center py-20" style="${heroStyle}">
      ${heroImage ? '<div class="absolute inset-0 bg-black opacity-50"></div>' : ''}
      
      <div class="container relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            ${heroTitle}
          </h1>
          <p class="text-xl text-gray-200 mb-8 leading-relaxed">
            ${heroBadge}
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="#contacto" class="btn-primary">
              ${heroCTA1}
            </a>
            <a 
              href="https://wa.me/${whatsapp}?text=Hola, estoy interesado en sus servicios contables"
              class="btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${icons.whatsapp}
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== ABOUT SECTION ==================== -->
    <section id="nosotros" class="py-20 bg-white">
      <div class="container">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            ${escapeHtml(texts['about-title'] || '¿Por qué elegirnos?')}
          </h2>
          <p class="text-lg text-gray-600 leading-relaxed">
            ${escapeHtml(texts['about-description'] || 'Somos un equipo de contadores profesionales con más de 10 años de experiencia. Nos especializamos en brindar soluciones contables y tributarias personalizadas para pequeñas y medianas empresas en Ecuador.')}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mt-12">
          <div class="text-center p-6">
            <div class="icon-circle mx-auto">
              ${icons.checkCircle}
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mt-4 mb-2">
              ${escapeHtml(texts['feature-1-title'] || 'Experiencia Comprobada')}
            </h3>
            <p class="text-gray-600">
              ${escapeHtml(texts['feature-1-desc'] || 'Más de 10 años ayudando a empresas a cumplir con sus obligaciones tributarias.')}
            </p>
          </div>

          <div class="text-center p-6">
            <div class="icon-circle mx-auto">
              ${icons.clock}
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mt-4 mb-2">
              ${escapeHtml(texts['feature-2-title'] || 'Atención Personalizada')}
            </h3>
            <p class="text-gray-600">
              ${escapeHtml(texts['feature-2-desc'] || 'Cada cliente recibe atención directa y personalizada según sus necesidades.')}
            </p>
          </div>

          <div class="text-center p-6">
            <div class="icon-circle mx-auto">
              ${icons.lightning}
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mt-4 mb-2">
              ${escapeHtml(texts['feature-3-title'] || 'Respuesta Rápida')}
            </h3>
            <p class="text-gray-600">
              ${escapeHtml(texts['feature-3-desc'] || 'Respondemos a tus consultas en máximo 24 horas hábiles.')}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== SERVICES SECTION ==================== -->
    <section id="servicios" class="py-20 bg-gray-50">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['services-title'] || 'Nuestros Servicios')}
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            ${escapeHtml(texts['services-subtitle'] || 'Ofrecemos soluciones contables integrales para tu negocio')}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- ==================== CTA SECTION ==================== -->
    <section class="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
      <div class="container text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          ${escapeHtml(texts['cta-title'] || '¿Listo para ordenar tus finanzas?')}
        </h2>
        <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          ${escapeHtml(texts['cta-subtitle'] || 'Contáctanos hoy y recibe una asesoría gratuita sobre la situación contable de tu negocio.')}
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="tel:${contactPhone.replace(/\D/g, '')}" class="btn-secondary">
            ${icons.phone}
            <span class="ml-2">Llamar Ahora</span>
          </a>
          <a 
            href="https://wa.me/${whatsapp}"
            class="btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${icons.whatsapp}
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>

    <!-- ==================== CONTACT SECTION ==================== -->
    <section id="contacto" class="py-20 bg-white">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['contact-title'] || 'Contáctanos')}
          </h2>
          <p class="text-lg text-gray-600">
            ${escapeHtml(texts['contact-subtitle'] || 'Estamos aquí para ayudarte con tus necesidades contables')}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <!-- Teléfono -->
          <div class="text-center p-6 bg-gray-50 rounded-xl">
            <div class="icon-circle mx-auto">
              ${icons.phone}
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mt-4 mb-2">Teléfono</h3>
            <a href="tel:${contactPhone.replace(/\D/g, '')}" class="text-blue-600 hover:text-blue-700">
              ${escapeHtml(contactPhone)}
            </a>
          </div>

          <!-- Email -->
          <div class="text-center p-6 bg-gray-50 rounded-xl">
            <div class="icon-circle mx-auto">
              ${icons.mail}
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mt-4 mb-2">Email</h3>
            <a href="mailto:${escapeHtml(contactEmail)}" class="text-blue-600 hover:text-blue-700">
              ${escapeHtml(contactEmail)}
            </a>
          </div>

          <!-- Dirección -->
          <div class="text-center p-6 bg-gray-50 rounded-xl">
            <div class="icon-circle mx-auto">
              ${icons.mapPin}
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mt-4 mb-2">Ubicación</h3>
            <p class="text-gray-600">${contactAddress}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== FOOTER ==================== -->
    <footer class="bg-gray-900 text-white py-12">
      <div class="container">
        <div class="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 class="text-xl font-bold mb-2">${safeSiteName}</h3>
            <p class="text-gray-400">Servicios contables de confianza</p>
          </div>
          
          ${socialHtml}
        </div>
        
        <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; ${currentYear} ${safeSiteName}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  `;
}

export default ModernMinimalistStatic;
