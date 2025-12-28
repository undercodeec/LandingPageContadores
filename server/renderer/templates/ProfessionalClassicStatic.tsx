/**
 * PLANTILLA ESTÁTICA: Professional Classic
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
 * Genera el HTML de la plantilla Professional Classic
 * @param {Object} options - Opciones de la plantilla
 * @param {Object} options.content - Contenido del sitio
 * @param {string} options.siteName - Nombre del sitio
 * @returns {string} - HTML generado
 */
export function ProfessionalClassicStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const customServices = content?.customServices || [];

  const heroTitle = escapeHtml(texts['hero-title'] || 'Contador Público Autorizado');
  const heroSubtitle = escapeHtml(texts['hero-subtitle'] || 'Servicios contables profesionales con más de 20 años de experiencia');
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'contador@profesional.ec';
  const address = escapeHtml(texts['address'] || 'Av. Principal 123, Quito, Ecuador');
  const whatsapp = (texts['whatsapp'] || phone).replace(/\D/g, '');

  const defaultServices = [
    { title: 'Contabilidad General', description: 'Registro y control de todas las operaciones financieras de su empresa.' },
    { title: 'Declaraciones SRI', description: 'Presentación oportuna de todas las obligaciones tributarias.' },
    { title: 'Estados Financieros', description: 'Elaboración de balances y estados de resultados.' },
    { title: 'Nómina de Personal', description: 'Administración completa de sueldos y beneficios.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;
  const safeSiteName = escapeHtml(siteName || 'CPA Profesional');
  const currentYear = new Date().getFullYear();

  // Generar HTML de servicios
  const servicesHtml = services.map((service, index) => `
    <div class="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
      <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
        <span class="text-2xl">📋</span>
      </div>
      <h3 class="text-lg font-semibold text-gray-900 mb-2">${escapeHtml(service.title)}</h3>
      <p class="text-gray-600 text-sm">${escapeHtml(service.description)}</p>
    </div>
  `).join('');

  // Hero image or placeholder
  const heroImageHtml = images['hero-image'] 
    ? `<img src="${escapeHtml(images['hero-image'])}" alt="Profesional" class="rounded-2xl shadow-xl">`
    : `<div class="bg-blue-900 rounded-2xl p-12 text-center text-white">
        <div class="text-8xl mb-4">👔</div>
        <div class="text-xl font-semibold">Profesionalismo y Experiencia</div>
      </div>`;

  return `
    <!-- HEADER -->
    <header class="bg-white shadow-sm py-4">
      <div class="container flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xl">
            ${escapeHtml((siteName || 'CP').charAt(0))}
          </div>
          <div>
            <div class="font-bold text-gray-900">${safeSiteName}</div>
            <div class="text-sm text-gray-500">Contador Público Autorizado</div>
          </div>
        </div>
        <div class="hidden md:flex items-center gap-6">
          <a href="tel:${phone.replace(/\D/g, '')}" class="text-gray-600 hover:text-blue-600">
            📞 ${escapeHtml(phone)}
          </a>
          <a href="#contacto" class="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">
            Contactar
          </a>
        </div>
      </div>
    </header>

    <!-- HERO -->
    <section class="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div class="container">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 class="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              ${heroTitle}
            </h1>
            <p class="text-xl text-gray-600 mb-8">
              ${heroSubtitle}
            </p>
            <div class="flex flex-wrap gap-4">
              <a href="#servicios" class="px-8 py-4 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800">
                Ver Servicios
              </a>
              <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" class="px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 flex items-center gap-2">
                💬 WhatsApp
              </a>
            </div>
          </div>
          <div class="hidden md:block">
            ${heroImageHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="servicios" class="py-20 bg-white">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['services-title'] || 'Servicios Profesionales')}
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            ${escapeHtml(texts['services-subtitle'] || 'Ofrecemos servicios contables de alta calidad para empresas y personas naturales')}
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="py-20 bg-blue-900 text-white">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            ${escapeHtml(texts['why-title'] || '¿Por qué elegirnos?')}
          </h2>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="text-4xl mb-4">🏆</div>
            <h3 class="text-xl font-semibold mb-2">Experiencia</h3>
            <p class="text-blue-200">Más de 20 años en el mercado ecuatoriano</p>
          </div>
          <div class="text-center p-6">
            <div class="text-4xl mb-4">✅</div>
            <h3 class="text-xl font-semibold mb-2">Confiabilidad</h3>
            <p class="text-blue-200">Cumplimiento puntual de todas las obligaciones</p>
          </div>
          <div class="text-center p-6">
            <div class="text-4xl mb-4">💼</div>
            <h3 class="text-xl font-semibold mb-2">Profesionalismo</h3>
            <p class="text-blue-200">Ética y responsabilidad en cada servicio</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contacto" class="py-20 bg-gray-50">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['contact-title'] || 'Contácteme')}
          </h2>
          <p class="text-lg text-gray-600">
            ${escapeHtml(texts['contact-subtitle'] || 'Estoy a su disposición para atender sus consultas')}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div class="bg-white p-6 rounded-xl shadow-sm text-center">
            <div class="text-3xl mb-3">📞</div>
            <div class="font-semibold text-gray-900 mb-1">Teléfono</div>
            <a href="tel:${phone.replace(/\D/g, '')}" class="text-blue-600">${escapeHtml(phone)}</a>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-sm text-center">
            <div class="text-3xl mb-3">✉️</div>
            <div class="font-semibold text-gray-900 mb-1">Email</div>
            <a href="mailto:${escapeHtml(email)}" class="text-blue-600">${escapeHtml(email)}</a>
          </div>
          <div class="bg-white p-6 rounded-xl shadow-sm text-center">
            <div class="text-3xl mb-3">📍</div>
            <div class="font-semibold text-gray-900 mb-1">Dirección</div>
            <p class="text-gray-600 text-sm">${address}</p>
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

export default ProfessionalClassicStatic;
