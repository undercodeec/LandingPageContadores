/**
 * ENDPOINTS DE GENERACIÓN DE BUILDS
 * 
 * Este módulo contiene los endpoints para:
 * - Guardar/cargar contenido de sitios (landing_pages.content)
 * - Generar HTML estático desde las plantillas editadas
 * - Descargar el build como archivo ZIP
 * - Subir builds a Appwrite Storage
 */

import archiver from 'archiver';
import { generateStaticHTML } from './renderer/index.js';
import { Express, Request, Response } from 'express';
import { Databases, Storage, ID, Query } from 'node-appwrite';
import { requireAuth, DATABASE_ID, COLLECTIONS, BUCKETS } from './middleware/auth.js';
import { SaveContentSchema } from './validations/schemas.js';

/**
 * Registra los endpoints de builds en la aplicación Express
 */
export function registerBuildEndpoints(app: Express, adminDatabases: Databases, adminStorage: Storage): void {

  // ============================================
  // GUARDAR CONTENIDO DEL SITIO
  // ============================================

  /**
   * Guarda o actualiza el contenido editado de un sitio
   * POST /api/sites/save-content
   * Body: { siteId?, templateId, name, content }
   */
  app.post('/api/sites/save-content', requireAuth, async (req, res) => {
    console.log('📥 Request received at /api/sites/save-content');

    try {
      // Validar input con Zod
      const validation = SaveContentSchema.safeParse(req.body);

      if (!validation.success) {
        console.error('❌ Validation Failed:', validation.error.issues);
        return res.status(400).json({
          success: false,
          error: validation.error.issues[0].message,
          details: validation.error.issues
        });
      }
      console.log('✅ Validation Successful');

      const { siteId, templateId, name, content } = validation.data;

      // Usar datos del usuario autenticado
      const userId = req.user!.$id;
      const databases = req.databases!;

      // 🔄 Resolver templateId: Si es un slug, buscar el UUID correspondiente
      let finalTemplateId = templateId;
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

      if (templateId && !uuidRegex.test(templateId)) {
        console.log(`🔍 Buscando UUID para template slug: ${templateId}`);

        // Mapa de slugs a nombres (debe coincidir con el seed)
        const SLUG_TO_NAME: Record<string, string> = {
          'professional-classic': 'Professional Classic',
          'modern-minimalist': 'Modern Minimalist',
          'corporate-elite': 'Corporate Elite',
          'audit': 'Trust Builder',
          'trust-builder': 'Trust Builder',
          'executive-pro': 'Executive Pro'
        };

        const templateName = SLUG_TO_NAME[templateId] || templateId;

        try {
          const templates = await adminDatabases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.TEMPLATES,
            [Query.equal('name', templateName)]
          );

          if (templates.documents.length > 0) {
            console.log(`✅ Template encontrado: ${templateName} -> ${templates.documents[0].$id}`);
            finalTemplateId = templates.documents[0].$id;
          } else {
            console.warn(`⚠️ No se encontró template para slug: ${templateId}`);
            finalTemplateId = null;
          }
        } catch (e) {
          console.warn(`⚠️ Error buscando template: ${templateId}`);
          finalTemplateId = null;
        }
      }

      // Preparar datos para insertar/actualizar
      const siteData = {
        user_id: userId,
        template_id: finalTemplateId || null,
        name: name,
        content: JSON.stringify(content), // JSON string for Appwrite
        status: 'draft',
        payment_status: 'paid', // DEV MODE: Auto-pagado para desarrollo
        updated_at: new Date().toISOString(),
      };

      let data;

      if (siteId) {
        // Actualizar sitio existente
        data = await databases.updateDocument(
          DATABASE_ID,
          COLLECTIONS.LANDING_PAGES,
          siteId,
          siteData
        );
      } else {
        // Crear nuevo sitio
        data = await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.LANDING_PAGES,
          ID.unique(),
          {
            ...siteData,
            created_at: new Date().toISOString(),
          }
        );
      }

      console.log(`💾 Sitio guardado: ${data.$id} - ${data.name}`);

      res.json({
        success: true,
        site: data,
        message: siteId ? 'Sitio actualizado' : 'Sitio creado',
      });

    } catch (error: any) {
      console.error('Error en save-content:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Error interno del servidor',
      });
    }
  });

  // ============================================
  // OBTENER CONTENIDO DEL SITIO
  // ============================================

  /**
   * Obtiene el contenido de un sitio por su ID
   * GET /api/sites/:siteId/content
   */
  app.get('/api/sites/:siteId/content', async (req, res) => {
    try {
      const { siteId } = req.params;

      const data = await adminDatabases.getDocument(
        DATABASE_ID,
        COLLECTIONS.LANDING_PAGES,
        siteId
      );

      res.json({
        success: true,
        site: data,
      });

    } catch (error: any) {
      console.error('Error en get-content:', error);
      res.status(404).json({
        success: false,
        error: 'Sitio no encontrado',
      });
    }
  });

  // ============================================
  // GENERAR BUILD (HTML ESTÁTICO)
  // ============================================

  /**
   * Genera el build HTML estático de un sitio
   * POST /api/sites/:siteId/generate-build
   */
  app.post('/api/sites/:siteId/generate-build', async (req, res) => {
    try {
      const { siteId } = req.params;

      console.log(`🏗️ Iniciando generación de build para sitio: ${siteId}`);

      // 1. Obtener sitio de la BD
      const site = await adminDatabases.getDocument(
        DATABASE_ID,
        COLLECTIONS.LANDING_PAGES,
        siteId
      );

      if (!site) {
        return res.status(404).json({
          success: false,
          error: 'Sitio no encontrado',
        });
      }

      // Parse content if it's a string
      const siteContent = typeof site.content === 'string' 
        ? JSON.parse(site.content) 
        : site.content;

      // 2. Verificar que tiene contenido
      if (!siteContent || Object.keys(siteContent).length === 0) {
        return res.status(400).json({
          success: false,
          error: 'El sitio no tiene contenido para generar',
        });
      }

      // 3. Generar HTML y CSS
      console.log(`📄 Generando HTML para plantilla: ${site.template_id}`);
      const siteForRender = { ...site, content: siteContent };
      const { html, css } = await generateStaticHTML(siteForRender);

      // 4. Crear buffer del ZIP
      const zipBuffer = await createZipBuffer({
        'index.html': html,
        'styles.css': css,
      });

      // 5. Subir a Appwrite Storage (opcional - puede fallar si el bucket no existe)
      let buildUrl = null;
      try {
        const buildFileName = `${site.user_id}_${siteId}_${Date.now()}.zip`;
        
        // En node-appwrite, createFile espera un File, Blob o path
        // Para Node.js, podemos usar el fs temporal o simplemente omitir este paso
        // ya que el ZIP ya se genera y está disponible para descarga directa
        console.log(`📦 Build ZIP generado: ${zipBuffer.length} bytes`);
        
        // Por ahora, solo logueamos que el build está listo
        // La descarga se hace vía /api/sites/:siteId/download-zip
        buildUrl = `/api/sites/${siteId}/download-zip`;
        console.log(`☁️ Build disponible en: ${buildUrl}`);
      } catch (storageErr: any) {
        console.warn('⚠️ No se pudo procesar Storage:', storageErr.message);
      }

      // 6. Actualizar sitio con info del build
      await adminDatabases.updateDocument(
        DATABASE_ID,
        COLLECTIONS.LANDING_PAGES,
        siteId,
        {
          build_url: buildUrl,
          build_generated_at: new Date().toISOString(),
          status: buildUrl ? 'build_ready' : 'draft',
        }
      );

      console.log(`✅ Build generado exitosamente para: ${site.name}`);

      res.json({
        success: true,
        message: 'Build generado exitosamente',
        siteId: siteId,
        siteName: site.name,
        buildUrl: buildUrl,
        files: {
          html: html.length + ' caracteres',
          css: css.length + ' caracteres',
          zip: zipBuffer.length + ' bytes',
        },
      });

    } catch (err: any) {
      console.error('❌ Error generando build:', err);
      res.status(500).json({
        success: false,
        error: err.message || 'Error interno del servidor',
      });
    }
  });

  // ============================================
  // DESCARGAR BUILD COMO ZIP
  // ============================================

  /**
   * Descarga el build del sitio como archivo ZIP
   * GET /api/sites/:siteId/download-zip
   */
  app.get('/api/sites/:siteId/download-zip', async (req, res) => {
    try {
      const { siteId } = req.params;

      console.log(`📥 Descarga de ZIP solicitada para sitio: ${siteId}`);

      // 1. Obtener sitio
      const site = await adminDatabases.getDocument(
        DATABASE_ID,
        COLLECTIONS.LANDING_PAGES,
        siteId
      );

      if (!site) {
        return res.status(404).json({
          success: false,
          error: 'Sitio no encontrado',
        });
      }

      // Parse content if it's a string
      const siteContent = typeof site.content === 'string' 
        ? JSON.parse(site.content) 
        : site.content;

      // 2. Verificar contenido
      if (!siteContent || Object.keys(siteContent).length === 0) {
        return res.status(400).json({
          success: false,
          error: 'El sitio no tiene contenido para descargar',
        });
      }

      // 3. Generar HTML y CSS
      const siteForRender = { ...site, content: siteContent };
      const { html, css } = await generateStaticHTML(siteForRender);

      // 4. Configurar respuesta como archivo ZIP
      const sanitizedName = (site.name || 'sitio')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .substring(0, 50);

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', `attachment; filename="${sanitizedName}.zip"`);

      // 5. Crear y enviar ZIP
      const archive = archiver('zip', { zlib: { level: 9 } });

      archive.on('error', (err) => {
        console.error('Error creando ZIP:', err);
        res.status(500).end();
      });

      archive.pipe(res);

      archive.append(html, { name: 'index.html' });
      archive.append(css, { name: 'styles.css' });

      // Agregar un README con instrucciones
      const readme = `# ${site.name || 'Mi Sitio'}

## Archivos Incluidos
- index.html - Página principal
- styles.css - Estilos CSS

## Instrucciones de Uso
1. Sube estos archivos a tu servidor web
2. Asegúrate de que index.html sea el archivo principal
3. ¡Listo! Tu sitio está publicado

## Generado por LandingPage.ec
Fecha de generación: ${new Date().toISOString()}
`;
      archive.append(readme, { name: 'README.md' });

      await archive.finalize();

      console.log(`✅ ZIP enviado para: ${site.name}`);

    } catch (err: any) {
      console.error('❌ Error creando ZIP:', err);
      res.status(500).json({
        success: false,
        error: err.message || 'Error interno del servidor',
      });
    }
  });

  // ============================================
  // PREVIEW DEL BUILD (sin descargar)
  // ============================================

  /**
   * Obtiene el HTML generado para preview
   * GET /api/sites/:siteId/preview-html
   */
  app.get('/api/sites/:siteId/preview-html', async (req, res) => {
    try {
      const { siteId } = req.params;

      const site = await adminDatabases.getDocument(
        DATABASE_ID,
        COLLECTIONS.LANDING_PAGES,
        siteId
      );

      if (!site) {
        return res.status(404).json({
          success: false,
          error: 'Sitio no encontrado',
        });
      }

      // Parse content if it's a string
      const siteContent = typeof site.content === 'string' 
        ? JSON.parse(site.content) 
        : site.content;

      if (!siteContent) {
        return res.status(400).json({
          success: false,
          error: 'El sitio no tiene contenido',
        });
      }

      const siteForRender = { ...site, content: siteContent };
      const { html, css } = await generateStaticHTML(siteForRender);

      // Retornar como HTML para preview en iframe
      res.setHeader('Content-Type', 'text/html; charset=utf-8');

      // Insertar CSS inline para preview completo
      const fullHtml = html.replace(
        '<link rel="stylesheet" href="./styles.css">',
        `<style>${css}</style>`
      );

      res.send(fullHtml);

    } catch (error: any) {
      console.error('Error en preview:', error);
      res.status(500).send('<html><body><h1>Error generando preview</h1></body></html>');
    }
  });

  console.log('📦 Endpoints de Build registrados correctamente');
}

/**
 * Crea un buffer ZIP a partir de un objeto con archivos
 */
async function createZipBuffer(files: Record<string, string>): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const archive = archiver('zip', { zlib: { level: 9 } });

    archive.on('data', (chunk: Buffer) => chunks.push(chunk));
    archive.on('end', () => resolve(Buffer.concat(chunks)));
    archive.on('error', reject);

    for (const [name, content] of Object.entries(files)) {
      archive.append(content, { name });
    }

    archive.finalize();
  });
}

export default { registerBuildEndpoints };
