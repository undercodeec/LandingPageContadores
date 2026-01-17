import { account, databases, storage, DATABASE_ID, COLLECTIONS, BUCKETS } from '../lib/appwrite';
import { ID, Query } from 'appwrite';

// Interfaz para el sitio según el esquema de la base de datos
export interface Site {
  $id: string;
  user_id: string;
  name: string;
  template_id: string | null;
  status: 'draft' | 'build_ready' | 'deploying' | 'published' | 'archived';
  payment_status?: 'pending' | 'paid' | 'failed' | 'refunded';
  content: {
    templateName?: string;
    changes?: any;
    [key: string]: any;
  };
  build_url: string | null;
  build_generated_at: string | null;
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
 * Sube un archivo multimedia al storage de Appwrite
 * @param file - Archivo a subir
 * @param userId - ID del usuario propietario
 * @returns URL pública del archivo subido
 */

// Tipos MIME soportados
const SUPPORTED_MIME_TYPES = [
  'image/jpeg',
  'image/png', 
  'image/gif',
  'image/webp',
  'image/jpg'
];

export async function uploadMedia(file: File, userId: string): Promise<string> {
  // Intentar detectar tipo si file.type viene vacío
  let fileType = file.type;
  
  if (!fileType && file.name) {
    const extension = file.name.split('.').pop()?.toLowerCase();
    const extensionToMime: Record<string, string> = {
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'webp': 'image/webp'
    };
    if (extension && extensionToMime[extension]) {
      fileType = extensionToMime[extension];
    }
  }

  // Validar tipo de archivo
  if (!fileType || !SUPPORTED_MIME_TYPES.includes(fileType)) {
    console.warn(`⚠️ Tipo de archivo no soportado: ${fileType || 'undefined'} (${file.name}). Se omitirá.`);
    throw new Error(`Tipo de archivo no soportado: ${fileType || 'undefined'}. Solo se permiten: JPEG, PNG, GIF, WebP`);
  }

  console.log('📤 Subiendo imagen al storage...');

  try {
    // Subir archivo a Appwrite Storage
    const result = await storage.createFile(
      BUCKETS.USER_MEDIA,
      ID.unique(),
      file
    );

    // Obtener URL de visualización
    const fileUrl = storage.getFileView(BUCKETS.USER_MEDIA, result.$id);

    console.log('✅ Imagen subida exitosamente:', fileUrl);
    return fileUrl.toString();
  } catch (error: any) {
    console.error('❌ Error subiendo imagen:', error);
    throw new Error(`Error al subir imagen: ${error.message}`);
  }
}

/**
 * Convierte una data URL base64 a un File object
 */
function dataURLtoFile(dataurl: string, filename: string): File | null {
  try {
    const arr = dataurl.split(',');
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch) return null;
    
    const mime = mimeMatch[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    
    return new File([u8arr], filename, { type: mime });
  } catch (error) {
    console.error('Error converting data URL to file:', error);
    return null;
  }
}

/**
 * Detecta el tipo MIME de una data URL
 */
function getMimeFromDataURL(dataurl: string): string | null {
  const match = dataurl.match(/^data:([^;]+);/);
  return match ? match[1] : null;
}

/**
 * Procesa el objeto changes y sube las imágenes blob/base64 al storage
 * Reemplaza las URLs blob/base64 con URLs públicas del storage
 */
export async function processAndUploadImages(
  changes: any, 
  userId: string
): Promise<any> {
  // Crear copia para modificar, pero mantener referencia a originales para archivos
  const processedChanges: any = {};
  
  // Copiar propiedades que no son images/serviceImages
  for (const key of Object.keys(changes)) {
    if (key !== 'images' && key !== 'serviceImages') {
      try {
        // Intentar clonar, si falla (por File objects), copiar referencia
        processedChanges[key] = JSON.parse(JSON.stringify(changes[key]));
      } catch {
        processedChanges[key] = changes[key];
      }
    }
  }
  
  // Procesar images (imágenes generales) - usar originales para archivos
  processedChanges.images = {};
  const originalImages = changes.images || {};
  
  for (const [id, imageData] of Object.entries(originalImages)) {
    const img = imageData as { url: string; file?: File };
    
    try {
      // Caso 1: Es una data URL base64
      if (img.url && img.url.startsWith('data:image/')) {
        console.log(`🔄 Procesando imagen base64 ${id}...`);
        const file = dataURLtoFile(img.url, `${id}.jpg`);
        if (file) {
          const publicUrl = await uploadMedia(file, userId);
          processedChanges.images[id] = { url: publicUrl };
        } else {
          console.warn(`⚠️ No se pudo convertir data URL para ${id}`);
          // Para base64 largos, intentar subirlos como están
          processedChanges.images[id] = { url: img.url };
        }
      }
      // Caso 2: Es una URL blob con archivo
      else if (img.url && img.url.startsWith('blob:') && img.file) {
        console.log(`🔄 Procesando imagen blob ${id}...`);
        const publicUrl = await uploadMedia(img.file, userId);
        processedChanges.images[id] = { url: publicUrl };
      }
      // Caso 3: Tiene archivo File
      else if (img.file && img.file instanceof File) {
        console.log(`🔄 Procesando archivo ${id}...`);
        const publicUrl = await uploadMedia(img.file, userId);
        processedChanges.images[id] = { url: publicUrl };
      }
      // Caso 4: Ya es una URL normal (HTTP, HTTPS)
      else if (img.url && (img.url.startsWith('http') || img.url.startsWith('/'))) {
        processedChanges.images[id] = { url: img.url };
      }
      // Caso 5: URL sin prefijo conocido pero existe
      else if (img.url) {
        processedChanges.images[id] = { url: img.url };
      }
    } catch (error) {
      console.error(`❌ Error procesando imagen ${id}:`, error);
      // Si hay URL válida (no blob), mantenerla
      if (img.url && !img.url.startsWith('blob:') && !img.url.startsWith('data:')) {
        processedChanges.images[id] = { url: img.url };
      }
    }
  }

  // Procesar serviceImages (imágenes de servicios) - usar originales para archivos
  processedChanges.serviceImages = {};
  const originalServiceImages = changes.serviceImages || {};

  for (const [id, imageData] of Object.entries(originalServiceImages)) {
    const img = imageData as { url: string; file?: File };
    
    try {
      // Caso 1: Es una data URL base64
      if (img.url && img.url.startsWith('data:image/')) {
        console.log(`🔄 Procesando serviceImage base64 ${id}...`);
        const file = dataURLtoFile(img.url, `${id}.jpg`);
        if (file) {
          const publicUrl = await uploadMedia(file, userId);
          processedChanges.serviceImages[id] = { url: publicUrl };
        } else {
          processedChanges.serviceImages[id] = { url: img.url };
        }
      }
      // Caso 2: Es una URL blob con archivo
      else if (img.url && img.url.startsWith('blob:') && img.file) {
        console.log(`🔄 Procesando serviceImage blob ${id}...`);
        const publicUrl = await uploadMedia(img.file, userId);
        processedChanges.serviceImages[id] = { url: publicUrl };
      }
      // Caso 3: Tiene archivo
      else if (img.file && img.file instanceof File) {
        const publicUrl = await uploadMedia(img.file, userId);
        processedChanges.serviceImages[id] = { url: publicUrl };
      }
      // Caso 4: Ya es URL normal (http/https)
      else if (img.url && (img.url.startsWith('http') || img.url.startsWith('/'))) {
        processedChanges.serviceImages[id] = { url: img.url };
      }
      // Caso 5: URL sin prefijo pero existe
      else if (img.url) {
        processedChanges.serviceImages[id] = { url: img.url };
      }
    } catch (error) {
      console.error(`❌ Error procesando serviceImage ${id}:`, error);
      if (img.url && !img.url.startsWith('blob:') && !img.url.startsWith('data:')) {
        processedChanges.serviceImages[id] = { url: img.url };
      }
    }
  }

  // Limpiar cualquier objeto File restante en todo el JSON
  const cleanFileObjects = (obj: any): any => {
    if (obj === null || obj === undefined) return obj;
    if (obj instanceof File) return undefined;
    if (Array.isArray(obj)) return obj.map(cleanFileObjects);
    if (typeof obj === 'object') {
      const cleaned: any = {};
      for (const [key, value] of Object.entries(obj)) {
        if (key !== 'file' && !(value instanceof File)) {
          cleaned[key] = cleanFileObjects(value);
        }
      }
      return cleaned;
    }
    return obj;
  };

  return cleanFileObjects(processedChanges);
}

/**
 * Obtiene todos los sitios de un usuario
 */
export async function getUserSites(userId: string): Promise<ApiResponse<Site[]>> {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      [
        Query.equal('user_id', userId),
        Query.orderDesc('updated_at')
      ]
    );

    return { success: true, sites: response.documents as unknown as Site[] };
  } catch (error: any) {
    console.error('Error fetching sites:', error);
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

    // Obtener token de sesión de Appwrite
    const session = await account.getSession('current');
    const jwt = await account.createJWT();

    if (!jwt) {
      return { success: false, error: 'No hay sesión activa' };
    }

    console.log('🌐 Enviando datos al Backend Seguro...');

    const response = await fetch(`${API_URL}/api/sites/save-content`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt.jwt}`
      },
      body: JSON.stringify({
        siteId,
        templateId: content.templateName || templateName || 'modern-minimalist',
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
    const data = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      siteId
    );

    return { success: true, data: data as unknown as Site };
  } catch (error: any) {
    console.error('Error fetching site content:', error);
    return { success: false, error: error.message || 'Error al cargar contenido del sitio' };
  }
}

/**
 * Genera el build HTML estático del sitio
 */
export async function generateBuild(siteId: string): Promise<ApiResponse<{ build_url: string }>> {
  try {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    // Obtener JWT de Appwrite
    const jwt = await account.createJWT();

    if (!jwt) {
      return { success: false, error: 'No hay sesión activa para generar build' };
    }

    console.log('🏗️ Generando build para sitio:', siteId);

    const response = await fetch(`${API_URL}/api/sites/${siteId}/generate-build`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt.jwt}`
      }
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('❌ Error generando build:', result);
      return {
        success: false,
        error: result.error || 'Error al generar build en el servidor'
      };
    }

    console.log('✅ Build generado exitosamente:', result);
    return { 
      success: true, 
      data: { 
        build_url: result.build_url || result.data?.build_url 
      } 
    };
  } catch (error: any) {
    console.error('Error in generateBuild:', error);
    return { success: false, error: error.message || 'Error de conexión al generar build' };
  }
}

/**
 * Obtiene la URL de descarga del ZIP del sitio
 */
export function getDownloadZipUrl(siteId: string): string {
  return `/api/sites/${siteId}/download`;
}

/**
 * Elimina un sitio
 */
export async function deleteSite(siteId: string): Promise<ApiResponse<void>> {
  try {
    await databases.deleteDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      siteId
    );

    return { success: true };
  } catch (error: any) {
    console.error('Error deleting site:', error);
    return { success: false, error: error.message || 'Error al eliminar sitio' };
  }
}

/**
 * Duplica un sitio
 */
export async function duplicateSite(siteId: string, userId: string): Promise<ApiResponse<Site>> {
  try {
    // Obtener el sitio original
    const originalSite = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      siteId
    ) as unknown as Site;

    if (!originalSite) {
      return { success: false, error: 'Sitio no encontrado' };
    }

    // Crear copia
    const newSite = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      ID.unique(),
      {
        user_id: userId,
        name: `${originalSite.name} (Copia)`,
        template_id: originalSite.template_id,
        status: 'draft',
        content: originalSite.content,
        domain: null,
        custom_domain: null,
        build_url: null,
        build_generated_at: null,
      }
    );

    return { success: true, data: newSite as unknown as Site };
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
    const data = await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      siteId,
      { status }
    );

    return { success: true, data: data as unknown as Site };
  } catch (error: any) {
    console.error('Error updating site status:', error);
    return { success: false, error: error.message || 'Error al actualizar estado' };
  }
}
