/**
 * PLANTILLA ESTÁTICA: Professional Classic
 * Versión de solo lectura para generación de HTML estático.
 */

import React from 'react';

export function ProfessionalClassicStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const customServices = content?.customServices || [];

  const heroTitle = texts['hero-title'] || 'Contador Público Autorizado';
  const heroSubtitle = texts['hero-subtitle'] || 'Servicios contables profesionales con más de 20 años de experiencia';
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'contador@profesional.ec';
  const address = texts['address'] || 'Av. Principal 123, Quito, Ecuador';
  const whatsapp = texts['whatsapp'] || phone.replace(/\D/g, '');

  const defaultServices = [
    { title: 'Contabilidad General', description: 'Registro y control de todas las operaciones financieras de su empresa.' },
    { title: 'Declaraciones SRI', description: 'Presentación oportuna de todas las obligaciones tributarias.' },
    { title: 'Estados Financieros', description: 'Elaboración de balances y estados de resultados.' },
    { title: 'Nómina de Personal', description: 'Administración completa de sueldos y beneficios.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;

  return (
    <>
      {/* HEADER */}
      <header className="bg-white shadow-sm py-4">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {(siteName || 'CP').charAt(0)}
            </div>
            <div>
              <div className="font-bold text-gray-900">{siteName || 'CPA Profesional'}</div>
              <div className="text-sm text-gray-500">Contador Público Autorizado</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href={`tel:${phone.replace(/\D/g, '')}`} className="text-gray-600 hover:text-blue-600">
              📞 {phone}
            </a>
            <a href="#contacto" className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">
              Contactar
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                {heroTitle}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#servicios" className="px-8 py-4 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800">
                  Ver Servicios
                </a>
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 flex items-center gap-2">
                  💬 WhatsApp
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              {images['hero-image'] ? (
                <img src={images['hero-image']} alt="Profesional" className="rounded-2xl shadow-xl" />
              ) : (
                <div className="bg-blue-900 rounded-2xl p-12 text-center text-white">
                  <div className="text-8xl mb-4">👔</div>
                  <div className="text-xl font-semibold">Profesionalismo y Experiencia</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {texts['services-title'] || 'Servicios Profesionales'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {texts['services-subtitle'] || 'Ofrecemos servicios contables de alta calidad para empresas y personas naturales'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📋</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {texts['why-title'] || '¿Por qué elegirnos?'}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold mb-2">Experiencia</h3>
              <p className="text-blue-200">Más de 20 años en el mercado ecuatoriano</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-semibold mb-2">Confiabilidad</h3>
              <p className="text-blue-200">Cumplimiento puntual de todas las obligaciones</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-semibold mb-2">Profesionalismo</h3>
              <p className="text-blue-200">Ética y responsabilidad en cada servicio</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {texts['contact-title'] || 'Contácteme'}
            </h2>
            <p className="text-lg text-gray-600">
              {texts['contact-subtitle'] || 'Estoy a su disposición para atender sus consultas'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="text-3xl mb-3">📞</div>
              <div className="font-semibold text-gray-900 mb-1">Teléfono</div>
              <a href={`tel:${phone.replace(/\D/g, '')}`} className="text-blue-600">{phone}</a>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="text-3xl mb-3">✉️</div>
              <div className="font-semibold text-gray-900 mb-1">Email</div>
              <a href={`mailto:${email}`} className="text-blue-600">{email}</a>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="text-3xl mb-3">📍</div>
              <div className="font-semibold text-gray-900 mb-1">Dirección</div>
              <p className="text-gray-600 text-sm">{address}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} {siteName || 'CPA Profesional'}. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}

export default ProfessionalClassicStatic;
