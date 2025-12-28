/**
 * PLANTILLA ESTÁTICA: Corporate Elite
 * Versión de solo lectura para generación de HTML estático.
 */

import React from 'react';

export function CorporateEliteStatic({ content, siteName }) {
  const texts = content?.texts || {};
  const images = content?.images || {};
  const colors = content?.colors || {};
  const customServices = content?.customServices || [];

  const heroTitle = texts['hero-title'] || 'Excelencia Contable para su Empresa';
  const heroSubtitle = texts['hero-subtitle'] || 'Soluciones financieras corporativas de alto nivel';
  const phone = texts['phone'] || '+593 99 999 9999';
  const email = texts['email'] || 'info@corporativo.ec';
  const whatsapp = texts['whatsapp'] || phone.replace(/\D/g, '');
  const heroBg = colors['hero-bg'] || '#0f172a';

  const defaultServices = [
    { title: 'Auditoría Financiera', description: 'Revisión exhaustiva de estados financieros y procesos contables.' },
    { title: 'Consultoría Tributaria', description: 'Optimización fiscal y cumplimiento normativo empresarial.' },
    { title: 'Outsourcing Contable', description: 'Tercerización completa de su departamento contable.' },
    { title: 'NIIF/NIC', description: 'Implementación de normas internacionales de información financiera.' }
  ];

  const services = customServices.length > 0 ? customServices : defaultServices;

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-gray-900">{siteName || 'Corporate Elite'}</div>
          <nav className="hidden md:flex gap-8">
            <a href="#inicio" className="text-gray-600 hover:text-blue-600">Inicio</a>
            <a href="#servicios" className="text-gray-600 hover:text-blue-600">Servicios</a>
            <a href="#nosotros" className="text-gray-600 hover:text-blue-600">Nosotros</a>
            <a href="#contacto" className="text-gray-600 hover:text-blue-600">Contacto</a>
          </nav>
          <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn-primary">
            Contactar
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="min-h-screen flex items-center pt-20" style={{ backgroundColor: heroBg }}>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-blue-400 font-semibold mb-4 uppercase tracking-wide">
                {texts['hero-label'] || 'Servicios Corporativos'}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                {heroTitle}
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                {heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contacto" className="btn-primary">Solicitar Consulta</a>
                <a href="#servicios" className="btn-secondary">Ver Servicios</a>
              </div>
            </div>
            <div className="hidden md:block">
              {images['hero-image'] ? (
                <img src={images['hero-image']} alt="Corporate" className="rounded-2xl shadow-2xl" />
              ) : (
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-12 text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <div className="text-white text-xl font-semibold">Soluciones Corporativas</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-blue-600">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold">{texts['stat-1-value'] || '15+'}</div>
              <div className="text-blue-200">{texts['stat-1-label'] || 'Años de Experiencia'}</div>
            </div>
            <div>
              <div className="text-4xl font-bold">{texts['stat-2-value'] || '500+'}</div>
              <div className="text-blue-200">{texts['stat-2-label'] || 'Clientes Satisfechos'}</div>
            </div>
            <div>
              <div className="text-4xl font-bold">{texts['stat-3-value'] || '98%'}</div>
              <div className="text-blue-200">{texts['stat-3-label'] || 'Tasa de Retención'}</div>
            </div>
            <div>
              <div className="text-4xl font-bold">{texts['stat-4-value'] || '24/7'}</div>
              <div className="text-blue-200">{texts['stat-4-label'] || 'Soporte Disponible'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {texts['services-title'] || 'Nuestros Servicios Corporativos'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {texts['services-subtitle'] || 'Soluciones integrales para empresas que buscan excelencia'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📋</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="nosotros" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {texts['about-title'] || 'Líderes en Servicios Contables Corporativos'}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {texts['about-description'] || 
                  'Somos una firma de contadores certificados con amplia experiencia en el sector corporativo. Nuestro equipo de profesionales está comprometido con brindar servicios de la más alta calidad.'}
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                  <span className="text-gray-700">Equipo de profesionales certificados</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                  <span className="text-gray-700">Tecnología de vanguardia</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                  <span className="text-gray-700">Confidencialidad garantizada</span>
                </li>
              </ul>
            </div>
            <div>
              {images['about-image'] ? (
                <img src={images['about-image']} alt="Equipo" className="rounded-2xl shadow-xl" />
              ) : (
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-12 text-center">
                  <div className="text-8xl mb-4">👥</div>
                  <div className="text-gray-600 text-xl">Equipo Profesional</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" className="py-20 bg-gray-900 text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {texts['contact-title'] || 'Contáctenos'}
            </h2>
            <p className="text-lg text-gray-400">
              {texts['contact-subtitle'] || 'Estamos listos para atender sus requerimientos empresariales'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <a href={`tel:${phone.replace(/\D/g, '')}`} className="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700 transition-colors">
              <div className="text-3xl mb-3">📞</div>
              <div className="font-semibold mb-1">Teléfono</div>
              <div className="text-blue-400">{phone}</div>
            </a>
            <a href={`mailto:${email}`} className="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700 transition-colors">
              <div className="text-3xl mb-3">✉️</div>
              <div className="font-semibold mb-1">Email</div>
              <div className="text-blue-400">{email}</div>
            </a>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-6 rounded-xl text-center hover:bg-gray-700 transition-colors">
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
            &copy; {new Date().getFullYear()} {siteName || 'Corporate Elite'}. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}

export default CorporateEliteStatic;
