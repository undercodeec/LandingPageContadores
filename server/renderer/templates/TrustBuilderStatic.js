/**
 * PLANTILLA ESTÁTICA: Trust Builder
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
 * Genera el HTML de la plantilla Trust Builder
 * @param {Object} options - Opciones de la plantilla
 * @param {Object} options.content - Contenido del sitio
 * @param {string} options.siteName - Nombre del sitio
 * @returns {string} - HTML generado
 */
export function TrustBuilderStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const customServices = content?.customServices || [];

  const heroTitle = escapeHtml(texts['hero-title'] || 'Confianza y Transparencia en Cada Número');
  const heroSubtitle = escapeHtml(texts['hero-subtitle'] || 'Tu socio contable de confianza para el crecimiento de tu negocio');
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'confianza@contador.ec';
  const whatsapp = (texts['whatsapp'] || phone).replace(/\D/g, '');

  const defaultServices = [
    { title: 'Contabilidad Transparente', description: 'Procesos claros y reportes que puedes entender fácilmente.' },
    { title: 'Asesoría Personalizada', description: 'Atención directa y soluciones adaptadas a tu realidad.' },
    { title: 'Cumplimiento Garantizado', description: 'Nunca más preocupaciones con el SRI, nosotros nos encargamos.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;
  const safeSiteName = escapeHtml(siteName || 'Trust Builder');
  const currentYear = new Date().getFullYear();

  const testimonials = [
    { name: 'María García', role: 'Empresaria', text: 'Excelente servicio, siempre puntuales con mis declaraciones.' },
    { name: 'Carlos López', role: 'Comerciante', text: 'Por fin encontré un contador que explica todo de forma clara.' },
    { name: 'Ana Martínez', role: 'Profesional', text: 'Muy recomendados, me ayudaron a ordenar toda mi contabilidad.' }
  ];

  // Generar HTML de servicios
  const servicesHtml = services.map((service) => `
    <div class="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-emerald-500">
      <div class="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
        <span class="text-2xl">✅</span>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-3">${escapeHtml(service.title)}</h3>
      <p class="text-gray-600">${escapeHtml(service.description)}</p>
    </div>
  `).join('');

  // Generar HTML de testimonios
  const testimonialsHtml = testimonials.map((testimonial) => `
    <div class="bg-gray-50 p-6 rounded-xl">
      <div class="flex items-center gap-1 text-yellow-400 mb-4">
        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
      </div>
      <p class="text-gray-700 mb-4 italic">"${escapeHtml(testimonial.text)}"</p>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-700 font-bold">
          ${escapeHtml(testimonial.name.charAt(0))}
        </div>
        <div>
          <div class="font-semibold text-gray-900">${escapeHtml(testimonial.name)}</div>
          <div class="text-sm text-gray-500">${escapeHtml(testimonial.role)}</div>
        </div>
      </div>
    </div>
  `).join('');

  return `
    <!-- HERO -->
    <section class="relative min-h-screen flex items-center bg-gradient-to-br from-emerald-600 to-teal-700">
      <div class="container">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm mb-6">
            <span>⭐</span>
            <span>+500 clientes satisfechos</span>
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            ${heroTitle}
          </h1>
          <p class="text-xl text-emerald-100 mb-8">
            ${heroSubtitle}
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="#contacto" class="px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100">
              Solicitar Asesoría Gratis
            </a>
            <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" class="px-8 py-4 bg-emerald-800 text-white font-semibold rounded-lg hover:bg-emerald-900 flex items-center gap-2">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- TRUST INDICATORS -->
    <section class="py-12 bg-white border-b">
      <div class="container">
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16 text-center">
          <div>
            <div class="text-3xl font-bold text-emerald-600">15+</div>
            <div class="text-gray-500 text-sm">Años de Experiencia</div>
          </div>
          <div>
            <div class="text-3xl font-bold text-emerald-600">500+</div>
            <div class="text-gray-500 text-sm">Clientes Activos</div>
          </div>
          <div>
            <div class="text-3xl font-bold text-emerald-600">100%</div>
            <div class="text-gray-500 text-sm">Cumplimiento SRI</div>
          </div>
          <div>
            <div class="text-3xl font-bold text-emerald-600">24h</div>
            <div class="text-gray-500 text-sm">Tiempo de Respuesta</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="servicios" class="py-20 bg-gray-50">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ${escapeHtml(texts['services-title'] || 'Servicios de Confianza')}
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            ${escapeHtml(texts['services-subtitle'] || 'Trabajamos con transparencia para que siempre sepas qué está pasando con tus finanzas')}
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="py-20 bg-white">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          ${testimonialsHtml}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-emerald-600">
      <div class="container text-center text-white">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          ${escapeHtml(texts['cta-title'] || '¿Listo para trabajar con alguien de confianza?')}
        </h2>
        <p class="text-xl text-emerald-100 mb-8">
          ${escapeHtml(texts['cta-subtitle'] || 'Primera consulta gratuita, sin compromiso')}
        </p>
        <a href="tel:${phone.replace(/\D/g, '')}" class="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100">
          📞 Llamar Ahora: ${escapeHtml(phone)}
        </a>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contacto" class="py-20 bg-gray-900 text-white">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            ${escapeHtml(texts['contact-title'] || 'Contáctanos')}
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <a href="tel:${phone.replace(/\D/g, '')}" class="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700">
            <div class="text-3xl mb-3">📞</div>
            <div class="font-semibold mb-1">Teléfono</div>
            <div class="text-emerald-400">${escapeHtml(phone)}</div>
          </a>
          <a href="mailto:${escapeHtml(email)}" class="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700">
            <div class="text-3xl mb-3">✉️</div>
            <div class="font-semibold mb-1">Email</div>
            <div class="text-emerald-400">${escapeHtml(email)}</div>
          </a>
          <a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener noreferrer" class="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700">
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

export default TrustBuilderStatic;
