/**
 * ssrRenderer.tsx
 * 
 * Server-Side Rendering para generar HTML estático usando React.
 * Usa renderToString para convertir el componente PureTemplate a HTML.
 */

import React from 'react';
import { renderToString } from 'react-dom/server';
import { PureTemplate } from './PureTemplate.js';

interface RenderOptions {
  content: any;
  siteName: string;
  cssUrl?: string;
}

/**
 * Genera HTML completo usando React SSR
 */
export function renderTemplateSSR({ content, siteName, cssUrl }: RenderOptions): string {
  // Preparar los datos para el template
  const templateData = {
    texts: content?.texts || {},
    images: content?.images || {},
    colors: content?.colors || {},
    borderRadius: content?.borderRadius || {},
    buttonActions: content?.buttonActions || {},
    customServices: content?.customServices || [],
    serviceImages: content?.serviceImages || {},
    servicesOrder: content?.servicesOrder || [],
    socialNetworks: content?.socialNetworks || [],
    contactInfo: content?.contactInfo || [],
    imageSizes: content?.imageSizes || {},
    mapIframe: content?.mapIframe || '',
    deletedSections: content?.deletedSections || [],
    layoutSwaps: content?.layoutSwaps || {},
  };

  // Renderizar el componente React a string
  const bodyHtml = renderToString(
    React.createElement(PureTemplate, {
      data: templateData,
      siteName: siteName
    })
  );

  // Construir el documento HTML completo
  const fullHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${siteName} - Servicios contables y tributarios profesionales">
  <title>${siteName}</title>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Custom Styles -->
  ${cssUrl ? `<link rel="stylesheet" href="${cssUrl}">` : ''}
  
  <style>
    /* Reset y estilos base */
    *, *::before, *::after {
      box-sizing: border-box;
    }
    
    body {
      margin: 0;
      padding: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    
    img {
      max-width: 100%;
      height: auto;
    }
    
    a {
      text-decoration: none;
      color: inherit;
    }
    
    /* Animaciones suaves */
    .transition-all {
      transition-property: all;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }
    
    .hover\\:scale-105:hover {
      transform: scale(1.05);
    }
    
    .hover\\:scale-110:hover {
      transform: scale(1.1);
    }
    
    /* WhatsApp FAB Animation */
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    
    .fixed.bottom-6.right-6 {
      animation: pulse 2s infinite;
    }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;

  return fullHtml;
}

/**
 * Exportación alternativa para compatibilidad con el sistema existente
 */
export function generateStaticHTML(content: any, siteName: string): string {
  return renderTemplateSSR({ content, siteName });
}

export default renderTemplateSSR;
