/**
 * PLANTILLA ESTÁTICA: Corporate Elite
 * Versión para generación de HTML estático en Node.js.
 * Retorna strings HTML directamente, sin JSX.
 */

// Función auxiliar para escapar HTML
function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Genera el HTML de la plantilla Corporate Elite
 * @param {Object} options - Opciones de la plantilla
 * @param {Object} options.content - Contenido del sitio
 * @param {string} options.siteName - Nombre del sitio
 * @returns {string} - HTML generado
 */
export function CorporateEliteStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const colors = content?.colors || {};
  const customServices = content?.customServices || [];

  const heroTitle = escapeHtml(texts['hero-title'] || 'Excelencia Contable para su Empresa');
  const heroSubtitle = escapeHtml(texts['hero-subtitle'] || 'Soluciones financieras corporativas de alto nivel');
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'info@corporativo.ec';
  const whatsapp = (texts['whatsapp'] || phone).replace(/\D/g, '');
  const heroBg = colors['hero-bg'] || '#0f172a';

  const defaultServices = [
    { title: 'Auditoría Financiera', description: 'Revisión exhaustiva de estados financieros y procesos contables.' },
    { title: 'Consultoría Tributaria', description: 'Optimización fiscal y cumplimiento normativo empresarial.' },
    { title: 'Outsourcing Contable', description: 'Tercerización completa de su departamento contable.' },
    { title: 'NIIF/NIC', description: 'Implementación de normas internacionales de información financiera.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;
  const safeSiteName = escapeHtml(siteName || 'Corporate Elite');
  const currentYear = new Date().getFullYear();

  // Generar HTML de servicios
  const servicesHtml = services.map((service) => `
    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
      <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
        <span class="text-2xl">📋</span>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">${escapeHtml(service.title)}</h3>
      <p class="text-gray-600">${escapeHtml(service.description)}</p>
    </div>
  `).join('');

  // Hero image or placeholder
  const heroImageHtml = images['hero-image']
    ? `<img src="${escapeHtml(images['hero-image'])}" alt="Corporate" class="rounded-2xl shadow-2xl">`
    : `<div class="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-12 text-center">
        <div class="text-6xl mb-4">📊</div>
        <div class="text-white text-xl font-semibold">Soluciones Corporativas</div>
      </div>`;

  // About image or placeholder
  const aboutImageHtml = images['about-image']
    ? `<img src="${escapeHtml(images['about-image'])}" alt="Equipo" class="rounded-2xl shadow-xl">`
    : `<div class="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-12 text-center">
        <div class="text-8xl mb-4">👥</div>
        <div class="text-gray-600 text-xl">Equipo Profesional</div>
      </div>`;

  return `
    <!-- HEADER -->
    <header class="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div class="container flex items-center justify-between py-4">
        <div class="text-2xl font-bold text-gray-900">${safeSiteName}</div>
        <nav class="hidden md:flex gap-8">
          <a href="#inicio" class="text-gray-600 hover:text-blue-600">Inicio</a>
          <a href="#servicios" class="text-gray-600 hover:text-blue-600">Servicios</a>
          <a href="#nosotros" class="text-gray-600 hover:text-blue-600">Nosotros</a>
          <a href="#contacto" class="text-gray-600 hover:text-blue-600">Contacto</a>
        </nav>
        <a href="tel:${phone.replace(/\D/g, '')}" class="btn-primary">
          Contactar
        </a>
      </div>
    </header>

    <!-- HERO -->
    <section id="inicio" class="min-h-screen flex items-center pt-20" style="background-color: ${heroBg};">
      <div class="container">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div class="text-blue-400 font-semibold mb-4 uppercase tracking-wide">
              ${escapeHtml(texts['hero-label'] || 'Servicios Corporativos')}
            </div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              ${heroTitle}
            </h1>
            <p class="text-xl text-gray-300 mb-8">
              ${heroSubtitle}
            </p>
            <div class="flex flex-wrap gap-4">
              <a href="#contacto" class="btn-primary">Solicitar Consulta</a>
              <a href="#servicios" class="btn-secondary">Ver Servicios</a>
            </div>
          </div>
          <div class="hidden md:block">
            ${heroImageHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="py-16 bg-blue-600">
      <div class="container">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div>
            <div class="text-4xl font-bold">${escapeHtml(texts['stat-1-value'] || '15+')}</div>
            <div class="text-blue-200">${escapeHtml(texts['stat-1-label'] || 'Años de Experiencia')}</div>
          </div>
          <div>
            <div class="text-4xl font-bold">${escapeHtml(texts['stat-2-value'] || '500+')}</div>
            <div class="text-blue-200">${escapeHtml(texts['stat-2-label'] || 'Clientes Satisfechos')}</div>
          </div>
          <div>
            <div class="text-4xl font-bold">${escapeHtml(texts['stat-3-value'] || '98%')}</div>
            <div class="text-blue-200">${escapeHtml(texts['stat-3-label'] || 'Tasa de Retención')}</div>
          </div>
          <div>
            <div class="text-4xl font-bold">${escapeHtml(texts['stat-4-value'] || '24/7')}</div>
            <div class="text-blue-200">${escapeHtml(texts['stat-4-label'] || 'Soporte Disponible')}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="servicios" class="py-20 bg-gray-50">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['services-title'] || 'Nuestros Servicios Corporativos')}
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            ${escapeHtml(texts['services-subtitle'] || 'Soluciones integrales para empresas que buscan excelencia')}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section id="nosotros" class="py-20 bg-white">
      <div class="container">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              ${escapeHtml(texts['about-title'] || 'Líderes en Servicios Contables Corporativos')}
            </h2>
            <p class="text-lg text-gray-600 mb-6">
              ${escapeHtml(texts['about-description'] || 'Somos una firma de contadores certificados con amplia experiencia en el sector corporativo. Nuestro equipo de profesionales está comprometido con brindar servicios de la más alta calidad.')}
            </p>
            <ul class="space-y-3">
              <li class="flex items-center gap-3">
                <span class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                <span class="text-gray-700">Equipo de profesionales certificados</span>
              </li>
              <li class="flex items-center gap-3">
                <span class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                <span class="text-gray-700">Tecnología de vanguardia</span>
              </li>
              <li class="flex items-center gap-3">
                <span class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                <span class="text-gray-700">Confidencialidad garantizada</span>
              </li>
            </ul>
          </div>
          <div>
            ${aboutImageHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contacto" class="py-20 bg-gray-900 text-white">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            ${escapeHtml(texts['contact-title'] || 'Contáctenos')}
          </h2>
          <p class="text-lg text-gray-400">
            ${escapeHtml(texts['contact-subtitle'] || 'Estamos listos para atender sus requerimientos empresariales')}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <a href="tel:${phone.replace(/\D/g, '')}" class="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700 transition-colors">
            <div class="text-3xl mb-3">📞</div>
            <div class="font-semibold mb-1">Teléfono</div>
            <div class="text-blue-400">${escapeHtml(phone)}</div>
          </a>
          <a href="mailto:${escapeHtml(email)}" class="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700 transition-colors">
            <div class="text-3xl mb-3">✉️</div>
            <div class="font-semibold mb-1">Email</div>
            <div class="text-blue-400">${escapeHtml(email)}</div>
          </a>
          <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" class="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700 transition-colors">
            <div class="text-3xl mb-3">💬</div>
            <div class="font-semibold mb-1">WhatsApp</div>
            <div class="text-green-400">Escribir ahora</div>
          </a>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="bg-black text-white py-8">
      <div class="container text-center">
        <p class="text-gray-400">
          &copy; ${currentYear} ${safeSiteName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  `;
}

export default CorporateEliteStatic;
