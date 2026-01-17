/**
 * RENDERER - Generador de HTML Estático
 * 
 * Este módulo convierte las plantillas editadas (sites.content)
 * en archivos HTML estáticos listos para desplegar.
 * 
 * Para professional-classic: Usa React SSR para renderizado idéntico al editor
 */

import React, { ComponentType } from 'react';
import ReactDOMServer from 'react-dom/server';

// Importar SSR Renderer para professional-classic (nuevo método)
import { renderTemplateSSR } from './ssrRenderer.js';

// Importar plantillas estáticas (legacy - para otras plantillas)
import { ModernMinimalistStatic } from './templates/ModernMinimalistStatic.js';
import { CorporateEliteStatic } from './templates/CorporateEliteStatic.js';
import { ExecutiveProStatic } from './templates/ExecutiveProStatic.js';
import { ProfessionalClassicStatic } from './templates/ProfessionalClassicStatic.js';
import { TrustBuilderStatic } from './templates/TrustBuilderStatic.js';

// Interfaces para tipado
export interface SiteContent {
  texts?: Record<string, string>;
  images?: Record<string, { url: string }>;
  colors?: Record<string, string>;
  customServices?: Array<{
    id: string;
    name: string;
    description: string;
    imageUrl?: string;
    items: string[];
  }>;
  socialNetworks?: Array<{
    id: string;
    type: string;
    url: string;
  }>;
  seoTitle?: string;
  seoDescription?: string;
  [key: string]: unknown;
}

export interface Site {
  id: string;
  template_id: string;
  content: SiteContent;
  name: string;
}

interface TemplateProps {
  content: SiteContent;
  siteName: string;
}

// Mapeo de plantillas por ID
const TEMPLATES: Record<string, ComponentType<TemplateProps>> = {
  'modern-minimalist': ModernMinimalistStatic,
  'corporate-elite': CorporateEliteStatic,
  'executive-pro': ExecutiveProStatic,
  'professional-classic': ProfessionalClassicStatic,
  'trust-builder': TrustBuilderStatic,
  'audit': TrustBuilderStatic, // Alias para trust-builder
};

/**
 * Genera HTML estático a partir de un sitio guardado en la BD
 */
export async function generateStaticHTML(site: Site): Promise<{ html: string; css: string }> {
  const { template_id, content, name } = site;

  // Determinar qué plantilla usar:
  // 1. Primero intentar con content.templateName (nuevo método)
  // 2. Si no existe, usar template_id (método legacy)
  const templateName = (content as any)?.templateName || template_id;

  console.log(`🎨 Renderizando plantilla: ${templateName}`);
  console.log('📦 Content recibido:', JSON.stringify({
    templateName: (content as any)?.templateName,
    textsCount: Object.keys((content as any)?.texts || {}).length,
    imagesCount: Object.keys((content as any)?.images || {}).length,
    serviceImagesCount: Object.keys((content as any)?.serviceImages || {}).length,
    customServicesCount: ((content as any)?.customServices || []).length,
    socialNetworksCount: ((content as any)?.socialNetworks || []).length,
  }, null, 2));

  // ✅ NUEVO: Usar React SSR para professional-classic (renderizado idéntico al editor)
  if (templateName === 'professional-classic') {
    console.log('🚀 Usando React SSR para professional-classic');
    
    const fullHtml = renderTemplateSSR({
      content: content || {},
      siteName: name || 'Mi Sitio'
    });
    
    // Obtener CSS
    const css = getTailwindCSS();
    
    return {
      html: fullHtml,
      css,
    };
  }

  // Para otras plantillas: usar método legacy (static templates)
  const TemplateComponent = TEMPLATES[templateName];

  if (!TemplateComponent) {
    throw new Error(`Template not found: ${templateName}. Available: ${Object.keys(TEMPLATES).join(', ')}. Use 'professional-classic' para SSR.`);
  }

  // Renderizar a HTML estático (método legacy)
  let bodyHtml = '';

  try {
    console.log(`📄 Usando plantilla estática legacy: ${templateName}`);
    
    // 🔍 DEBUG: Mostrar contenido que se está pasando a la plantilla
    console.log('📦 Content recibido:', JSON.stringify({
      templateName: (content as any)?.templateName,
      textsCount: Object.keys((content as any)?.texts || {}).length,
      imagesCount: Object.keys((content as any)?.images || {}).length,
      sampleTexts: Object.entries((content as any)?.texts || {}).slice(0, 5),
    }, null, 2));
    
    // Ejecutar la plantilla como función que retorna string HTML
    const result = (TemplateComponent as any)({
      content: content || {},
      siteName: name || 'Mi Sitio'
    });

    if (typeof result === 'string') {
      // ✅ La plantilla retornó un string HTML - usarlo directamente
      bodyHtml = result;
      console.log(`✅ Plantilla renderizada correctamente (${result.length} caracteres)`);
    } else if (result && typeof result === 'object') {
      // Si es un objeto React (JSX), convertirlo a string
      // Pero las plantillas actuales ya retornan strings, esto es un fallback
      console.log('⚠️ Plantilla retornó objeto, intentando renderToStaticMarkup...');
      bodyHtml = ReactDOMServer.renderToStaticMarkup(result);
    } else {
      throw new Error(`Resultado inesperado de plantilla: ${typeof result}`);
    }
  } catch (e) {
    const error = e as Error;
    console.error('❌ Error renderizando plantilla:', error.message);
    console.error('Stack:', error.stack);
    
    // En caso de error, intentar con React.createElement como último recurso
    // Pero esto probablemente escapará el HTML si la plantilla retorna string
    try {
      console.log('🔄 Intentando fallback con React.createElement...');
      const element = React.createElement(TemplateComponent, {
        content: content || {},
        siteName: name || 'Mi Sitio',
      });
      
      // Solo usar renderToStaticMarkup si el elemento es un React element válido
      if (React.isValidElement(element)) {
        bodyHtml = ReactDOMServer.renderToStaticMarkup(element);
        console.log('✅ Fallback exitoso');
      } else {
        throw new Error('No se pudo crear un elemento React válido');
      }
    } catch (fallbackError) {
      console.error('❌ Fallback también falló:', fallbackError);
      // Retornar HTML de error
      bodyHtml = `
        <div style="padding: 40px; text-align: center; font-family: sans-serif;">
          <h1 style="color: #dc2626;">Error al renderizar plantilla</h1>
          <p style="color: #666;">${error.message}</p>
          <p style="color: #999; font-size: 12px;">Template: ${templateName}</p>
        </div>
      `;
    }
  }

  // Construir HTML completo con DOCTYPE y estructura
  const seoTitle = content?.texts?.['seo-title'] || content?.seoTitle || name || 'Contador Profesional';
  const seoDescription = content?.texts?.['seo-description'] || content?.seoDescription || 'Servicios contables profesionales en Ecuador';

  const fullHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeHtml(seoDescription)}">
  <meta name="robots" content="index, follow">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${escapeHtml(seoTitle)}">
  <meta property="og:description" content="${escapeHtml(seoDescription)}">
  <meta property="og:type" content="website">
  
  <title>${escapeHtml(seoTitle)}</title>
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  
  <!-- Styles -->
  <link rel="stylesheet" href="./styles.css">
  
  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💼</text></svg>">
</head>
<body class="font-inter antialiased">
${bodyHtml}

<!-- Scripts mínimos -->
<script>
  // Smooth scroll para anclas
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
</script>
</body>
</html>`;

  // Obtener CSS
  const css = getTailwindCSS();

  return {
    html: fullHtml,
    css,
  };
}

/**
 * Escapa caracteres HTML para prevenir XSS
 */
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
 * Retorna CSS de Tailwind precompilado + estilos custom
 */
function getTailwindCSS(): string {
  return `
/* ========================================
   TAILWIND CSS - Versión Mínima para Builds
   ======================================== */

/* Reset básico */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #1f2937;
  background-color: #ffffff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Link Reset - Quita text-decoration por defecto */
a {
  text-decoration: none;
  color: inherit;
}

a:hover {
  text-decoration: none;
}

/* Image Reset */
img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* List Reset */
ul, ol {
  list-style: none;
}

/* ========================================
   UTILIDADES DE LAYOUT
   ======================================== */
.container {
  width: 100%;
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

/* Flexbox */
.flex { display: flex; }
.inline-flex { display: inline-flex; }
.flex-col { flex-direction: column; }
.flex-row { flex-direction: row; }
.flex-wrap { flex-wrap: wrap; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.items-end { align-items: flex-end; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.justify-start { justify-content: flex-start; }
.justify-end { justify-content: flex-end; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.gap-4 { gap: 1rem; }
.gap-6 { gap: 1.5rem; }
.gap-8 { gap: 2rem; }
.gap-10 { gap: 2.5rem; }
.gap-12 { gap: 3rem; }

/* Grid */
.grid { display: grid; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }

/* ========================================
   ESPACIADO (Padding & Margin)
   ======================================== */
.p-0 { padding: 0; }
.p-2 { padding: 0.5rem; }
.p-3 { padding: 0.75rem; }
.p-4 { padding: 1rem; }
.p-5 { padding: 1.25rem; }
.p-6 { padding: 1.5rem; }
.p-8 { padding: 2rem; }
.p-10 { padding: 2.5rem; }
.p-12 { padding: 3rem; }

.px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
.px-8 { padding-left: 2rem; padding-right: 2rem; }
.px-10 { padding-left: 2.5rem; padding-right: 2.5rem; }
.py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
.py-4 { padding-top: 1rem; padding-bottom: 1rem; }
.py-5 { padding-top: 1.25rem; padding-bottom: 1.25rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.py-8 { padding-top: 2rem; padding-bottom: 2rem; }
.py-10 { padding-top: 2.5rem; padding-bottom: 2.5rem; }
.py-12 { padding-top: 3rem; padding-bottom: 3rem; }
.py-16 { padding-top: 4rem; padding-bottom: 4rem; }
.py-20 { padding-top: 5rem; padding-bottom: 5rem; }
.py-24 { padding-top: 6rem; padding-bottom: 6rem; }
.pt-16 { padding-top: 4rem; }
.pl-4 { padding-left: 1rem; }
.pr-4 { padding-right: 1rem; }

/* Special overlay class with opacity */
.bg-\\[\\#1a3a52\\]\\/70 { background-color: rgba(26, 58, 82, 0.7); }

.m-0 { margin: 0; }
.m-auto { margin: auto; }
.mx-auto { margin-left: auto; margin-right: auto; }
.mt-2 { margin-top: 0.5rem; }
.mt-4 { margin-top: 1rem; }
.mt-6 { margin-top: 1.5rem; }
.mt-8 { margin-top: 2rem; }
.mt-10 { margin-top: 2.5rem; }
.mt-12 { margin-top: 3rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-8 { margin-bottom: 2rem; }
.mb-10 { margin-bottom: 2.5rem; }
.mb-12 { margin-bottom: 3rem; }

/* ========================================
   DIMENSIONES
   ======================================== */
.w-full { width: 100%; }
.w-auto { width: auto; }
.w-1\\/2 { width: 50%; }
.w-1\\/3 { width: 33.333333%; }
.w-2\\/3 { width: 66.666667%; }
.max-w-sm { max-width: 24rem; }
.max-w-md { max-width: 28rem; }
.max-w-lg { max-width: 32rem; }
.max-w-xl { max-width: 36rem; }
.max-w-2xl { max-width: 42rem; }
.max-w-3xl { max-width: 48rem; }
.max-w-4xl { max-width: 56rem; }
.max-w-5xl { max-width: 64rem; }
.max-w-6xl { max-width: 72rem; }
.max-w-7xl { max-width: 80rem; }

.h-auto { height: auto; }
.h-full { height: 100%; }
.h-screen { height: 100vh; }
.h-10 { height: 2.5rem; }
.h-12 { height: 3rem; }
.h-16 { height: 4rem; }
.h-20 { height: 5rem; }
.h-24 { height: 6rem; }
.h-48 { height: 12rem; }
.h-\\[400px\\] { height: 400px; }
.h-\\[500px\\] { height: 500px; }
.h-\\[600px\\] { height: 600px; }
.min-h-screen { min-height: 100vh; }
.min-h-\\[600px\\] { min-height: 600px; }
.min-h-\\[700px\\] { min-height: 700px; }

.w-4 { width: 1rem; }
.w-5 { width: 1.25rem; }
.w-6 { width: 1.5rem; }
.w-8 { width: 2rem; }
.w-10 { width: 2.5rem; }
.w-12 { width: 3rem; }
.w-16 { width: 4rem; }
.w-20 { width: 5rem; }
.w-24 { width: 6rem; }
.w-48 { width: 12rem; }

.h-4 { height: 1rem; }
.h-5 { height: 1.25rem; }

/* Flex grow/shrink */
.flex-shrink-0 { flex-shrink: 0; }
.flex-grow { flex-grow: 1; }
.flex-1 { flex: 1 1 0%; }

/* Space utilities */
.space-y-2 > * + * { margin-top: 0.5rem; }
.space-y-3 > * + * { margin-top: 0.75rem; }
.space-y-4 > * + * { margin-top: 1rem; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-8 > * + * { margin-top: 2rem; }
.space-x-2 > * + * { margin-left: 0.5rem; }
.space-x-4 > * + * { margin-left: 1rem; }

/* Border left */
.border-l-4 { border-left-width: 4px; }
.border-orange-500 { border-color: #f97316; }

/* Whitespace */
.whitespace-pre-line { white-space: pre-line; }
.whitespace-nowrap { white-space: nowrap; }

/* Pointer events */
.pointer-events-none { pointer-events: none; }

/* Order for flex/grid */
.order-1 { order: 1; }
.order-2 { order: 2; }
.lg\\:order-1 { }
.lg\\:order-2 { }

/* ========================================
   TIPOGRAFÍA
   ======================================== */
.text-xs { font-size: 0.75rem; line-height: 1rem; }
.text-sm { font-size: 0.875rem; line-height: 1.25rem; }
.text-base { font-size: 1rem; line-height: 1.5rem; }
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
.text-5xl { font-size: 3rem; line-height: 1.16; }
.text-6xl { font-size: 3.75rem; line-height: 1; }

.font-light { font-weight: 300; }
.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }

.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }

.uppercase { text-transform: uppercase; }
.lowercase { text-transform: lowercase; }
.capitalize { text-transform: capitalize; }

.leading-tight { line-height: 1.25; }
.leading-snug { line-height: 1.375; }
.leading-normal { line-height: 1.5; }
.leading-relaxed { line-height: 1.625; }

.tracking-tight { letter-spacing: -0.025em; }
.tracking-normal { letter-spacing: 0; }
.tracking-wide { letter-spacing: 0.025em; }

/* ========================================
   COLORES DE TEXTO
   ======================================== */
.text-white { color: #ffffff; }
.text-black { color: #000000; }
.text-gray-50 { color: #f9fafb; }
.text-gray-100 { color: #f3f4f6; }
.text-gray-200 { color: #e5e7eb; }
.text-gray-300 { color: #d1d5db; }
.text-gray-400 { color: #9ca3af; }
.text-gray-500 { color: #6b7280; }
.text-gray-600 { color: #4b5563; }
.text-gray-700 { color: #374151; }
.text-gray-800 { color: #1f2937; }
.text-gray-900 { color: #111827; }

.text-blue-500 { color: #3b82f6; }
.text-blue-600 { color: #2563eb; }
.text-blue-700 { color: #1d4ed8; }
.text-blue-800 { color: #1e40af; }
.text-blue-900 { color: #1e3a5f; }

.text-green-500 { color: #22c55e; }
.text-green-600 { color: #16a34a; }

.text-yellow-500 { color: #eab308; }
.text-amber-500 { color: #f59e0b; }

/* ========================================
   COLORES DE FONDO
   ======================================== */
.bg-white { background-color: #ffffff; }
.bg-black { background-color: #000000; }
.bg-transparent { background-color: transparent; }

.bg-gray-50 { background-color: #f9fafb; }
.bg-gray-100 { background-color: #f3f4f6; }
.bg-gray-200 { background-color: #e5e7eb; }
.bg-gray-800 { background-color: #1f2937; }
.bg-gray-900 { background-color: #111827; }

.bg-blue-50 { background-color: #eff6ff; }
.bg-blue-100 { background-color: #dbeafe; }
.bg-blue-500 { background-color: #3b82f6; }
.bg-blue-600 { background-color: #2563eb; }
.bg-blue-700 { background-color: #1d4ed8; }
.bg-blue-800 { background-color: #1e40af; }
.bg-blue-900 { background-color: #1e3a5f; }

.bg-green-500 { background-color: #22c55e; }
.bg-green-600 { background-color: #16a34a; }

.bg-amber-500 { background-color: #f59e0b; }
.bg-yellow-400 { background-color: #facc15; }

/* Orange colors */
.text-orange-400 { color: #fb923c; }
.text-orange-500 { color: #f97316; }
.bg-orange-500 { background-color: #f97316; }
.bg-orange-600 { background-color: #ea580c; }
.hover\\:bg-orange-600:hover { background-color: #ea580c; }
.hover\\:text-orange-400:hover { color: #fb923c; }

/* Blue additional */
.text-blue-100 { color: #dbeafe; }
.text-blue-300 { color: #93c5fd; }
.bg-blue-400 { background-color: #60a5fa; }

/* Gradientes */
.bg-gradient-to-r { background-image: linear-gradient(to right, var(--tw-gradient-stops)); }
.bg-gradient-to-br { background-image: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
.bg-gradient-to-b { background-image: linear-gradient(to bottom, var(--tw-gradient-stops)); }
.from-blue-600 { --tw-gradient-from: #2563eb; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.to-blue-800 { --tw-gradient-to: #1e40af; }
.from-gray-800 { --tw-gradient-from: #1f2937; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.to-gray-900 { --tw-gradient-to: #111827; }
.from-slate-100 { --tw-gradient-from: #f1f5f9; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.to-blue-50 { --tw-gradient-to: #eff6ff; }
.from-\\[\\#1a2c5b\\] { --tw-gradient-from: #1a2c5b; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.to-\\[\\#2d4a8c\\] { --tw-gradient-to: #2d4a8c; }

/* ========================================
   BORDES
   ======================================== */
.border { border-width: 1px; }
.border-0 { border-width: 0; }
.border-2 { border-width: 2px; }
.border-t { border-top-width: 1px; }
.border-b { border-bottom-width: 1px; }

.border-gray-100 { border-color: #f3f4f6; }
.border-gray-200 { border-color: #e5e7eb; }
.border-gray-300 { border-color: #d1d5db; }
.border-white { border-color: #ffffff; }
.border-blue-500 { border-color: #3b82f6; }

.rounded { border-radius: 0.25rem; }
.rounded-md { border-radius: 0.375rem; }
.rounded-lg { border-radius: 0.5rem; }
.rounded-xl { border-radius: 0.75rem; }
.rounded-2xl { border-radius: 1rem; }
.rounded-3xl { border-radius: 1.5rem; }
.rounded-full { border-radius: 9999px; }

/* ========================================
   SOMBRAS
   ======================================== */
.shadow { box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1); }
.shadow-md { box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); }
.shadow-lg { box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); }
.shadow-xl { box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1); }
.shadow-2xl { box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25); }

/* ========================================
   DISPLAY Y POSICIÓN
   ======================================== */
.block { display: block; }
.inline-block { display: inline-block; }
.inline { display: inline; }
.hidden { display: none; }

.relative { position: relative; }
.absolute { position: absolute; }
.fixed { position: fixed; }
.sticky { position: sticky; }

.top-0 { top: 0; }
.right-0 { right: 0; }
.bottom-0 { bottom: 0; }
.left-0 { left: 0; }
.inset-0 { top: 0; right: 0; bottom: 0; left: 0; }

.z-0 { z-index: 0; }
.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
.z-50 { z-index: 50; }

/* ========================================
   OVERFLOW
   ======================================== */
.overflow-hidden { overflow: hidden; }
.overflow-auto { overflow: auto; }
.overflow-x-auto { overflow-x: auto; }
.overflow-y-auto { overflow-y: auto; }

/* ========================================
   OPACIDAD Y EFECTOS
   ======================================== */
.opacity-0 { opacity: 0; }
.opacity-50 { opacity: 0.5; }
.opacity-75 { opacity: 0.75; }
.opacity-90 { opacity: 0.9; }
.opacity-100 { opacity: 1; }

.bg-opacity-50 { --tw-bg-opacity: 0.5; }
.bg-opacity-80 { --tw-bg-opacity: 0.8; }
.bg-opacity-90 { --tw-bg-opacity: 0.9; }

/* ========================================
   TRANSICIONES
   ======================================== */
.transition { transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
.transition-all { transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
.transition-colors { transition-property: color, background-color, border-color; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
.duration-200 { transition-duration: 200ms; }
.duration-300 { transition-duration: 300ms; }

/* ========================================
   IMÁGENES
   ======================================== */
.object-cover { object-fit: cover; }
.object-contain { object-fit: contain; }
.object-center { object-position: center; }

/* ========================================
   CURSOR
   ======================================== */
.cursor-pointer { cursor: pointer; }

/* ========================================
   TRANSFORMACIONES
   ======================================== */
.scale-100 { transform: scale(1); }
.scale-105 { transform: scale(1.05); }
.rotate-45 { transform: rotate(45deg); }

/* ========================================
   HOVER STATES
   ======================================== */
.hover\\:bg-blue-700:hover { background-color: #1d4ed8; }
.hover\\:bg-blue-800:hover { background-color: #1e40af; }
.hover\\:bg-gray-100:hover { background-color: #f3f4f6; }
.hover\\:bg-white:hover { background-color: #ffffff; }
.hover\\:text-blue-600:hover { color: #2563eb; }
.hover\\:text-white:hover { color: #ffffff; }
.hover\\:shadow-lg:hover { box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); }
.hover\\:scale-105:hover { transform: scale(1.05); }

/* ========================================
   RESPONSIVE - Mobile First
   ======================================== */
@media (min-width: 640px) {
  .sm\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sm\\:text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
  .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
}

@media (min-width: 768px) {
  .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .md\\:flex-row { flex-direction: row; }
  .md\\:text-5xl { font-size: 3rem; line-height: 1.16; }
  .md\\:text-6xl { font-size: 3.75rem; line-height: 1; }
  .md\\:w-1\\/2 { width: 50%; }
  .md\\:px-8 { padding-left: 2rem; padding-right: 2rem; }
}

@media (min-width: 1024px) {
  .lg\\:flex { display: flex; }
  .lg\\:hidden { display: none; }
  .lg\\:block { display: block; }
  .lg\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .lg\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .lg\\:grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .lg\\:grid-cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .lg\\:text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
  .lg\\:text-5xl { font-size: 3rem; line-height: 1.16; }
  .lg\\:text-6xl { font-size: 3.75rem; line-height: 1; }
  .lg\\:px-12 { padding-left: 3rem; padding-right: 3rem; }
  .lg\\:order-1 { order: 1; }
  .lg\\:order-2 { order: 2; }
  .lg\\:h-\\[700px\\] { height: 700px; }
  .lg\\:min-h-\\[700px\\] { min-height: 700px; }
}

/* ========================================
   ESTILOS ESPECÍFICOS PARA LANDING PAGES
   ======================================== */

/* Hero Section */
.hero-gradient {
  background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%);
}

/* Cards */
.service-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.15);
}

/* Buttons */
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.875rem 2rem;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: white;
  font-weight: 600;
  border-radius: 0.5rem;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -5px rgba(37, 99, 235, 0.4);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.875rem 2rem;
  background: white;
  color: #1e3a5f;
  font-weight: 600;
  border-radius: 0.5rem;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 2px solid #e5e7eb;
  cursor: pointer;
}

.btn-secondary:hover {
  background: #f9fafb;
  border-color: #2563eb;
  color: #2563eb;
}

.btn-whatsapp {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  background: #25D366;
  color: white;
  font-weight: 600;
  border-radius: 0.5rem;
  text-decoration: none;
  transition: all 0.3s ease;
}

.btn-whatsapp:hover {
  background: #128C7E;
  transform: translateY(-2px);
}

/* Lists */
.check-list {
  list-style: none;
  padding: 0;
}

.check-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.5rem 0;
}

.check-list li::before {
  content: "✓";
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  background: #dcfce7;
  color: #16a34a;
  border-radius: 50%;
  font-size: 0.75rem;
  font-weight: bold;
  flex-shrink: 0;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Icons */
.icon-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border-radius: 50%;
  margin-bottom: 1rem;
}

.icon-circle svg {
  width: 1.5rem;
  height: 1.5rem;
  color: #2563eb;
}
`;
}

export default { generateStaticHTML };
