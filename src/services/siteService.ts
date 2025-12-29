/// <reference types="vite/client" />
import { supabase } from '../lib/supabase/client';

// Interfaz para el sitio según el esquema de la base de datos
export interface Site {
  id: string;
  user_id: string;
  name: string;
  template_id: string | null;
  status: 'draft' | 'build_ready' | 'deploying' | 'published' | 'archived';
  content: {
    templateName?: string;
    changes?: any;
    [key: string]: any;
  };
  build_url: string | null;
  build_generated_at: string | null;
  payment_status?: 'pending' | 'paid' | 'failed' | 'refunded';
  domain?: string | null;
  custom_domain?: string | null;
  updated_at: string;
  created_at: string;
}

// Respuesta de la API
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  sites?: T[];
  error?: string;
}

/**
 * Obtiene todos los sitios de un usuario
 */
export async function getUserSites(userId: string): Promise<ApiResponse<Site[]>> {
  try {
    const { data, error } = await supabase
      .from('sites')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching sites:', error);
      return { success: false, error: error.message };
    }

    return { success: true, sites: data || [] };
  } catch (error: any) {
    console.error('Error in getUserSites:', error);
    return { success: false, error: error.message || 'Error al cargar sitios' };
  }
}

/**
 * Guarda o actualiza el contenido de un sitio
 * Si no existe siteId, crea uno nuevo
 */
export async function saveSiteContent(
  userId: string,
  templateName: string,
  siteName: string,
  content: any,
  siteId?: string
): Promise<ApiResponse<Site>> {
  try {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    // Obtener token de sesión actual
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;

    if (!token) {
      return { success: false, error: 'No hay sesión activa' };
    }

    console.log('🌐 Enviando datos al Backend Seguro...');

    const response = await fetch(`${API_URL}/api/sites/save-content`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        siteId,
        templateId: content.templateName || templateName || 'modern-minimalist', // Asegurar templateId
        name: siteName,
        content: { ...content, templateName }
      })
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('❌ Error del Backend:', result);
      return {
        success: false,
        error: result.error || 'Error al guardar en el servidor',
        // Propagar detalles de validación si existen (útil para Zod errors)
        data: result.details
      };
    }

    console.log('✅ Respuesta del Backend:', result);
    return { success: true, data: result.site };

  } catch (error: any) {
    console.error('Error in saveSiteContent:', error);
    return { success: false, error: error.message || 'Error de conexión al guardar sitio' };
  }
}

/**
 * Obtiene el contenido de un sitio específico
 */
export async function getSiteContent(siteId: string): Promise<ApiResponse<Site>> {
  try {
    const { data, error } = await supabase
      .from('sites')
      .select('*')
      .eq('id', siteId)
      .single();

    if (error) {
      console.error('Error fetching site content:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error('Error in getSiteContent:', error);
    return { success: false, error: error.message || 'Error al cargar contenido del sitio' };
  }
}

/**
 * Genera el build HTML estático del sitio
 * Llama al backend para generar HTML + CSS + ZIP
 */
export async function generateBuild(siteId: string): Promise<ApiResponse<{ build_url: string; files?: any }>> {
  try {
    // URL del backend (usar variable de entorno o localhost en desarrollo)
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    console.log('🏗️ Generando build para sitio:', siteId);

    const response = await fetch(`${API_URL}/api/sites/${siteId}/generate-build`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('❌ Error generando build:', result);
      return { success: false, error: result.error || 'Error al generar build' };
    }

    console.log('✅ Build generado:', result.buildUrl);
    return {
      success: true,
      data: {
        build_url: result.buildUrl,
        files: result.files,
      }
    };
  } catch (error: any) {
    console.error('Error in generateBuild:', error);
    return { success: false, error: error.message || 'Error al generar build' };
  }
}

/**
 * Obtiene la URL de descarga del ZIP del sitio
 * Apunta al endpoint del backend que genera el ZIP
 */
export function getDownloadZipUrl(siteId: string): string {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  return `${API_URL}/api/sites/${siteId}/download-zip`;
}

/**
 * Elimina un sitio
 */
export async function deleteSite(siteId: string): Promise<ApiResponse<void>> {
  try {
    const { error } = await supabase
      .from('sites')
      .delete()
      .eq('id', siteId);

    if (error) {
      console.error('Error deleting site:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error: any) {
    console.error('Error in deleteSite:', error);
    return { success: false, error: error.message || 'Error al eliminar sitio' };
  }
}

/**
 * Duplica un sitio
 */
export async function duplicateSite(siteId: string, userId: string): Promise<ApiResponse<Site>> {
  try {
    // Obtener el sitio original
    const { data: originalSite, error: fetchError } = await supabase
      .from('sites')
      .select('*')
      .eq('id', siteId)
      .single() as { data: any, error: any };

    if (fetchError || !originalSite) {
      return { success: false, error: 'Sitio no encontrado' };
    }

    // Crear copia
    const newSite = {
      user_id: userId,
      name: `${originalSite.name} (Copia)`,
      template_id: originalSite.template_id,
      status: 'draft' as const,
      content: originalSite.content,
      domain: null,
      custom_domain: null,
      build_url: null,
      build_generated_at: null,
    };

    const { data, error } = await supabase
      .from('sites')
      .insert([newSite] as any)
      .select()
      .single();

    if (error) {
      console.error('Error duplicating site:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error('Error in duplicateSite:', error);
    return { success: false, error: error.message || 'Error al duplicar sitio' };
  }
}

/**
 * Actualiza el estado de un sitio
 */
export async function updateSiteStatus(
  siteId: string,
  status: Site['status']
): Promise<ApiResponse<Site>> {
  try {
    const { data, error } = await supabase
      .from('sites')
      .update({ status } as unknown as never)
      .eq('id', siteId)
      .select()
      .single();

    if (error) {
      console.error('Error updating site status:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error('Error in updateSiteStatus:', error);
    return { success: false, error: error.message || 'Error al actualizar estado' };
  }
}
