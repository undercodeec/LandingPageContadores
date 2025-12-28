/**
 * PLANTILLA ESTÁTICA: Executive Pro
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
 * Genera el HTML de la plantilla Executive Pro
 * @param {Object} options - Opciones de la plantilla
 * @param {Object} options.content - Contenido del sitio
 * @param {string} options.siteName - Nombre del sitio
 * @returns {string} - HTML generado
 */
export function ExecutiveProStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const colors = content?.colors || {};
  const customServices = content?.customServices || [];

  const heroTitle = escapeHtml(texts['hero-title'] || 'Asesoría Ejecutiva de Alto Nivel');
  const heroSubtitle = escapeHtml(texts['hero-subtitle'] || 'Soluciones contables estratégicas para líderes empresariales');
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'contacto@ejecutivo.ec';
  const whatsapp = (texts['whatsapp'] || phone).replace(/\D/g, '');
  const primaryColor = colors['primary'] || '#1e40af';

  const defaultServices = [
    { title: 'Planificación Financiera', description: 'Estrategias financieras personalizadas para el crecimiento de su empresa.' },
    { title: 'Gestión de Impuestos', description: 'Optimización tributaria legal y eficiente para maximizar beneficios.' },
    { title: 'Reportes Ejecutivos', description: 'Informes financieros claros y oportunos para la toma de decisiones.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;
  const safeSiteName = escapeHtml(siteName || 'Executive Pro');
  const currentYear = new Date().getFullYear();

  // Generar HTML de servicios
  const servicesHtml = services.map((service) => `
    <div class="bg-white p-8 rounded-2xl shadow-lg">
      <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mb-4">
        <span class="text-2xl text-white">📊</span>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-3">${escapeHtml(service.title)}</h3>
      <p class="text-gray-600">${escapeHtml(service.description)}</p>
    </div>
  `).join('');

  return `
    <!-- HERO -->
    <section class="relative min-h-screen flex items-center" style="background-color: ${primaryColor};">
      <div class="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-700 opacity-90"></div>
      <div class="container relative z-10">
        <div class="max-w-4xl mx-auto text-center text-white">
          <div class="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6">
            ✨ ${escapeHtml(texts['hero-badge'] || 'Excelencia Profesional')}
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            ${heroTitle}
          </h1>
          <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            ${heroSubtitle}
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <a href="#contacto" class="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              Agendar Consulta
            </a>
            <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section class="py-20 bg-white">
      <div class="container">
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-3xl">🎯</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Enfoque Estratégico</h3>
            <p class="text-gray-600">Soluciones diseñadas para impulsar el crecimiento de su negocio.</p>
          </div>
          <div class="text-center p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-3xl">📈</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Resultados Medibles</h3>
            <p class="text-gray-600">Métricas claras que demuestran el valor de nuestro trabajo.</p>
          </div>
          <div class="text-center p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-3xl">🤝</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Atención Exclusiva</h3>
            <p class="text-gray-600">Un ejecutivo dedicado a atender todas sus necesidades.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="servicios" class="py-20 bg-gray-50">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['services-title'] || 'Servicios Ejecutivos')}
          </h2>
          <p class="text-lg text-gray-600">
            ${escapeHtml(texts['services-subtitle'] || 'Diseñados para líderes que exigen excelencia')}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 bg-gradient-to-r from-blue-800 to-blue-600">
      <div class="container text-center text-white">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          ${escapeHtml(texts['cta-title'] || '¿Listo para el siguiente nivel?')}
        </h2>
        <p class="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          ${escapeHtml(texts['cta-subtitle'] || 'Programe una consulta estratégica sin compromiso')}
        </p>
        <a href="tel:${phone.replace(/\D/g, '')}" class="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
          📞 ${escapeHtml(phone)}
        </a>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contacto" class="py-20 bg-white">
      <div class="container">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl font-bold text-gray-900 mb-8">Información de Contacto</h2>
          <div class="space-y-4">
            <a href="tel:${phone.replace(/\D/g, '')}" class="block text-xl text-blue-600 hover:text-blue-800">
              📞 ${escapeHtml(phone)}
            </a>
            <a href="mailto:${escapeHtml(email)}" class="block text-xl text-blue-600 hover:text-blue-800">
              ✉️ ${escapeHtml(email)}
            </a>
            <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" class="inline-block mt-4 px-8 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600">
              WhatsApp Directo
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="bg-gray-900 text-white py-8">
      <div class="container text-center">
        <p class="text-gray-400">
          &copy; ${currentYear} ${safeSiteName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  `;
}

export default ExecutiveProStatic;
