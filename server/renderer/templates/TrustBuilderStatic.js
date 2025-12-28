/**
 * PLANTILLA ESTÁTICA: Trust Builder
 * Versión de solo lectura para generación de HTML estático.
 */

import React from 'react';

export function TrustBuilderStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const customServices = content?.customServices || [];

  const heroTitle = texts['hero-title'] || 'Confianza y Transparencia en Cada Número';
  const heroSubtitle = texts['hero-subtitle'] || 'Tu socio contable de confianza para el crecimiento de tu negocio';
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'confianza@contador.ec';
  const whatsapp = texts['whatsapp'] || phone.replace(/\D/g, '');

  const defaultServices = [
    { title: 'Contabilidad Transparente', description: 'Procesos claros y reportes que puedes entender fácilmente.' },
    { title: 'Asesoría Personalizada', description: 'Atención directa y soluciones adaptadas a tu realidad.' },
    { title: 'Cumplimiento Garantizado', description: 'Nunca más preocupaciones con el SRI, nosotros nos encargamos.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;

  const testimonials = [
    { name: 'María García', role: 'Empresaria', text: 'Excelente servicio, siempre puntuales con mis declaraciones.' },
    { name: 'Carlos López', role: 'Comerciante', text: 'Por fin encontré un contador que explica todo de forma clara.' },
    { name: 'Ana Martínez', role: 'Profesional', text: 'Muy recomendados, me ayudaron a ordenar toda mi contabilidad.' }
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-emerald-600 to-teal-700">
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm mb-6">
              <span>⭐</span>
              <span>+500 clientes satisfechos</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {heroTitle}
            </h1>
            <p className="text-xl text-emerald-100 mb-8">
              {heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contacto" className="px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100">
                Solicitar Asesoría Gratis
              </a>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-emerald-800 text-white font-semibold rounded-lg hover:bg-emerald-900 flex items-center gap-2">
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="py-12 bg-white border-b">
        <div className="container">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 text-center">
            <div>
              <div className="text-3xl font-bold text-emerald-600">15+</div>
              <div className="text-gray-500 text-sm">Años de Experiencia</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600">500+</div>
              <div className="text-gray-500 text-sm">Clientes Activos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600">100%</div>
              <div className="text-gray-500 text-sm">Cumplimiento SRI</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600">24h</div>
              <div className="text-gray-500 text-sm">Tiempo de Respuesta</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {texts['services-title'] || 'Servicios de Confianza'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {texts['services-subtitle'] || 'Trabajamos con transparencia para que siempre sepas qué está pasando con tus finanzas'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-emerald-500">
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">✅</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                  {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-700 font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-emerald-600">
        <div className="container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {texts['cta-title'] || '¿Listo para trabajar con alguien de confianza?'}
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            {texts['cta-subtitle'] || 'Primera consulta gratuita, sin compromiso'}
          </p>
          <a href={`tel:${phone.replace(/\D/g, '')}`} className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100">
            📞 Llamar Ahora: {phone}
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="py-20 bg-gray-900 text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {texts['contact-title'] || 'Contáctanos'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <a href={`tel:${phone.replace(/\D/g, '')}`} className="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700">
              <div className="text-3xl mb-3">📞</div>
              <div className="font-semibold mb-1">Teléfono</div>
              <div className="text-emerald-400">{phone}</div>
            </a>
            <a href={`mailto:${email}`} className="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700">
              <div className="text-3xl mb-3">✉️</div>
              <div className="font-semibold mb-1">Email</div>
              <div className="text-emerald-400">{email}</div>
            </a>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700">
              <div className="text-3xl mb-3">💬</div>
              <div className="font-semibold mb-1">WhatsApp</div>
              <div className="text-green-400">Escribir ahora</div>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-8">
        <div className="container text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} {siteName || 'Trust Builder'}. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}

export default TrustBuilderStatic;
