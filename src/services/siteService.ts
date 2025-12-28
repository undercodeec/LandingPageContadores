/**
 * SITE SERVICE
 * 
 * Servicio para interactuar con los endpoints de sitios del backend.
 * Maneja: guardado de contenido, generación de builds, descarga de ZIPs.
 */

/**
 * Obtiene la URL base de la API
 */
const getApiBaseUrl = (): string => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const env = (import.meta as any).env;
  if (env) {
    return env.VITE_API_URL || 'http://localhost:3001';
  }
  return 'http://localhost:3001';
};

/**
 * Interface para el contenido del sitio (TemplateChanges)
 */
export interface SiteContent {
  texts: Record<string, string>;
  images: Record<string, { url: string; file?: File }>;
  colors: Record<string, string>;
  customServices: Array<{
    id: string;
    name: string;
    description: string;
    imageUrl?: string;
    items: string[];
  }>;
  socialNetworks: Array<{
    id: string;
    type: string;
    url: string;
  }>;
  deletedSections: string[];
  sectionOrder: string[];
  // ... otros campos del TemplateChanges
  [key: string]: unknown;
}

/**
 * Interface para la respuesta del sitio
 */
export interface Site {
  id: string;
  user_id: string;
  name: string;
  template_id: string | null;
  domain: string | null;
  custom_domain: string | null;
  status: 'draft' | 'build_ready' | 'deploying' | 'published' | 'archived';
  content: SiteContent;
  build_url: string | null;
  build_generated_at: string | null;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  created_at: string;
  updated_at: string;
}

/**
 * Guarda o actualiza el contenido de un sitio
 * POST /api/sites/save-content
 */
export async function saveSiteContent(
  userId: string,
  templateId: string,
  name: string,
  content: SiteContent,
  siteId?: string
): Promise<{ success: boolean; site?: Site; error?: string }> {
  try {
    const API_URL = getApiBaseUrl();
    
    const response = await fetch(`${API_URL}/api/sites/save-content`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        siteId,
        // templateId: NO enviar - la BD espera UUID pero tenemos string
        // El nombre de la plantilla se guarda en content.templateName
        templateId: null,
        name,
        content: {
          ...content,
          templateName: arguments[1], // Guardar nombre de la plantilla en content
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('❌ Error guardando sitio:', data);
      return { success: false, error: data.error || 'Error al guardar' };
    }

    console.log('✅ Sitio guardado:', data.site?.id);
    return { success: true, site: data.site };

  } catch (error) {
    console.error('❌ Error de red:', error);
    return { success: false, error: 'Error de conexión con el servidor' };
  }
}

/**
 * Obtiene el contenido de un sitio
 * GET /api/sites/:siteId/content
 */
export async function getSiteContent(
  siteId: string
): Promise<{ success: boolean; site?: Site; error?: string }> {
  try {
    const API_URL = getApiBaseUrl();
    
    const response = await fetch(`${API_URL}/api/sites/${siteId}/content`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.error || 'Sitio no encontrado' };
    }

    return { success: true, site: data.site };

  } catch (error) {
    console.error('❌ Error obteniendo sitio:', error);
    return { success: false, error: 'Error de conexión con el servidor' };
  }
}

/**
 * Genera el build HTML estático de un sitio
 * POST /api/sites/:siteId/generate-build
 * 
 * IMPORTANTE: Solo llamar DESPUÉS de que el pago sea exitoso
 */
export async function generateBuild(
  siteId: string
): Promise<{ 
  success: boolean; 
  buildUrl?: string;
  files?: { html: string; css: string; zip: string };
  error?: string;
}> {
  try {
    const API_URL = getApiBaseUrl();
    
    console.log('🏗️ Generando build para sitio:', siteId);
    
    const response = await fetch(`${API_URL}/api/sites/${siteId}/generate-build`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('❌ Error generando build:', data);
      return { success: false, error: data.error || 'Error al generar build' };
    }

    console.log('✅ Build generado:', data.buildUrl);
    return { 
      success: true, 
      buildUrl: data.buildUrl,
      files: data.files,
    };

  } catch (error) {
    console.error('❌ Error de red:', error);
    return { success: false, error: 'Error de conexión con el servidor' };
  }
}

/**
 * Obtiene la URL para descargar el build como ZIP
 * GET /api/sites/:siteId/download-zip
 */
export function getDownloadZipUrl(siteId: string): string {
  const API_URL = getApiBaseUrl();
  return `${API_URL}/api/sites/${siteId}/download-zip`;
}

/**
 * Obtiene la URL para preview del HTML generado
 * GET /api/sites/:siteId/preview-html
 */
export function getPreviewHtmlUrl(siteId: string): string {
  const API_URL = getApiBaseUrl();
  return `${API_URL}/api/sites/${siteId}/preview-html`;
}

/**
 * Actualiza el estado de pago de un sitio
 * (Llamado tras confirmación de pago)
 */
export async function updatePaymentStatus(
  siteId: string,
  status: 'pending' | 'paid' | 'failed' | 'refunded'
): Promise<{ success: boolean; error?: string }> {
  try {
    const API_URL = getApiBaseUrl();
    
    // Por ahora, esto se maneja en el flujo de pagos
    // TODO: Crear endpoint específico si es necesario
    console.log(`💳 Actualizando pago del sitio ${siteId} a: ${status}`);
    
    return { success: true };

  } catch (error) {
    console.error('❌ Error actualizando pago:', error);
    return { success: false, error: 'Error al actualizar estado de pago' };
  }
}

/**
 * Obtiene los sitios de un usuario
 * GET /api/sites/user/:userId
 */
export async function getUserSites(
  userId: string
): Promise<{ success: boolean; sites?: Site[]; error?: string }> {
  try {
    const API_URL = getApiBaseUrl();
    
    const response = await fetch(`${API_URL}/api/sites/user/${userId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.error || 'Error al obtener sitios' };
    }

    return { success: true, sites: data.sites };

  } catch (error) {
    console.error('❌ Error obteniendo sitios:', error);
    return { success: false, error: 'Error de conexión con el servidor' };
  }
}

export default {
  saveSiteContent,
  getSiteContent,
  generateBuild,
  getDownloadZipUrl,
  getPreviewHtmlUrl,
  updatePaymentStatus,
  getUserSites,
};
