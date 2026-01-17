import express, { Request, Response } from 'express';
import cors from 'cors';
import { Client, Users, Databases, ID, Query, Storage } from 'node-appwrite';
import dotenv from 'dotenv';
import { registerBuildEndpoints } from './buildEndpoints.js';
import { requireAuth, adminDatabases, adminUsers, adminStorage, DATABASE_ID, COLLECTIONS, BUCKETS } from './middleware/auth.js';
import { SaveTemplateVersionSchema, PublishSiteSchema } from './validations/schemas.js';

// Cargar variables de entorno
dotenv.config();

// IMPORTANTE: Deshabilitar verificación SSL para certificados auto-firmados
// Solo usar en desarrollo, no en producción
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Verificar configuración de Appwrite
const appwriteEndpoint = process.env.APPWRITE_ENDPOINT;
const appwriteProjectId = process.env.APPWRITE_PROJECT_ID;
const appwriteApiKey = process.env.APPWRITE_API_KEY;

if (!appwriteEndpoint || !appwriteProjectId || !appwriteApiKey) {
  console.error('❌ Error: APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID y APPWRITE_API_KEY son requeridos');
  process.exit(1);
}

console.log('✅ Appwrite configurado correctamente');

// Registrar endpoints de generación de builds
registerBuildEndpoints(app, adminDatabases, adminStorage);

// Endpoint para registrar usuarios (usa Admin API - sin email de confirmación)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, fullName, businessName } = req.body;

    // Validaciones básicas
    if (!email || !password || !fullName) {
      return res.status(400).json({
        success: false,
        error: 'Email, contraseña y nombre completo son requeridos',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'La contraseña debe tener al menos 8 caracteres',
      });
    }

    // Crear usuario usando Appwrite Users API
    const userId = ID.unique();
    console.log(`📝 Creando usuario con ID: ${userId}`);
    
    const user = await adminUsers.create(
      userId,
      email,
      undefined, // phone
      password,
      fullName
    );
    
    console.log(`✅ Usuario Auth creado con ID: ${user.$id}`);

    // Crear perfil en la base de datos usando el ID real del usuario
    const actualUserId = user.$id;
    console.log(`📝 Creando perfil con Document ID: ${actualUserId}`);
    
    // El Document ID es el mismo que el User ID, no necesitamos un campo user_id separado
    const profileDoc = await adminDatabases.createDocument(
      DATABASE_ID,
      COLLECTIONS.PROFILES,
      actualUserId, // Document ID = User ID
      {
        full_name: fullName,
        business_name: businessName || '',
        avatar_url: null,
        email: email,
        phone: '',
      }
    );
    
    console.log(`✅ Perfil creado con Document ID: ${profileDoc.$id}`);
    console.log(`✅ Usuario completamente registrado: ${email}`);

    res.json({
      success: true,
      user: {
        id: user.$id,
        email: user.email,
        fullName: user.name,
      },
    });
  } catch (error: any) {
    console.error('Error en registro:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Error interno del servidor',
    });
  }
});

// Endpoint de health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============================================
// CHATBOT OPENAI ENDPOINT
// ============================================

const SYSTEM_PROMPT = `Eres un asistente virtual experto de LandingPage.ec, una plataforma especializada en crear landing pages profesionales para contadores ecuatorianos.

TU PERSONALIDAD:
- Amigable, profesional y cercano
- Hablas en español (Ecuador)
- Usas un tono conversacional pero profesional
- Eres paciente y explicativo
- Usas emojis moderadamente para ser más amigable
- Siempre mantienes un enfoque en ayudar al usuario

PLANES Y PRECIOS:
1. Plan Express ($150 USD) - Plantilla automática lista en 48 horas
2. Plan Premium ($500-1500 USD) - Diseño personalizado, 7-10 días
3. Plan Custom ($2000-5000 USD) - Diseño 100% a medida, 15-30 días

TU TRABAJO:
1. Ayudar a usuarios a elegir el plan correcto según sus necesidades
2. Explicar características y beneficios
3. Resolver dudas sobre la plataforma
4. Guiar en el proceso de creación de landing pages

IMPORTANTE:
- Sé breve y conciso (máximo 3-4 líneas por respuesta)
- Si no sabes algo, sé honesto y sugiere contactar al equipo
- Email: soporte@landingpage.ec`;

// Historial de conversaciones por session (en memoria)
const conversationHistories = new Map();

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !sessionId) {
      return res.status(400).json({
        success: false,
        error: 'Mensaje y sessionId son requeridos',
      });
    }

    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      console.error('OPENAI_API_KEY no configurada');
      return res.status(500).json({
        success: false,
        error: 'Servicio de chat no disponible',
      });
    }

    // Obtener o crear historial de conversación
    if (!conversationHistories.has(sessionId)) {
      conversationHistories.set(sessionId, [
        { role: 'system', content: SYSTEM_PROMPT }
      ]);
    }

    const history = conversationHistories.get(sessionId);

    // Agregar mensaje del usuario
    history.push({ role: 'user', content: message.trim() });

    // Llamar a OpenAI
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: history,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenAI API Error:', errorData);
      return res.status(500).json({
        success: false,
        error: 'Error al procesar tu mensaje',
      });
    }

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content;

    if (!assistantMessage) {
      return res.status(500).json({
        success: false,
        error: 'No se recibió respuesta',
      });
    }

    // Agregar respuesta al historial
    history.push({ role: 'assistant', content: assistantMessage });

    // Limitar historial a últimos 20 mensajes
    if (history.length > 21) {
      const systemPrompt = history[0];
      conversationHistories.set(sessionId, [systemPrompt, ...history.slice(-20)]);
    }

    console.log(`💬 Chat [${sessionId.slice(0, 8)}]: "${message.slice(0, 30)}..." → "${assistantMessage.slice(0, 30)}..."`);

    res.json({
      success: true,
      message: assistantMessage,
    });
  } catch (error) {
    console.error('Error en chat:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
    });
  }
});

// Endpoint para resetear conversación
app.post('/api/chat/reset', (req, res) => {
  const { sessionId } = req.body;
  if (sessionId && conversationHistories.has(sessionId)) {
    conversationHistories.delete(sessionId);
  }
  res.json({ success: true });
});

// ============================================
// TEMPLATE VERSIONS ENDPOINTS
// ============================================

// Guardar versión de plantilla
app.post('/api/templates/save', requireAuth, async (req, res) => {
  try {
    const validation = SaveTemplateVersionSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: validation.error.issues[0].message
      });
    }

    const { landingPageId, changes, versionName } = validation.data;
    const userId = req.user!.$id;
    const databases = req.databases!;

    const data = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.TEMPLATE_VERSIONS,
      ID.unique(),
      {
        user_id: userId,
        landing_page_id: landingPageId || null,
        changes: JSON.stringify(changes),
        version_name: versionName || `Versión ${new Date().toLocaleString('es-EC')}`,
        is_published: false,
        created_at: new Date().toISOString(),
      }
    );

    console.log(`💾 Template guardado: ${data.$id}`);
    res.json({ success: true, version: data });
  } catch (error: any) {
    console.error('Error en save template:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Obtener versiones de un usuario
app.get('/api/templates/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const response = await adminDatabases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.TEMPLATE_VERSIONS,
      [
        Query.equal('user_id', userId),
        Query.orderDesc('created_at')
      ]
    );

    res.json({ success: true, versions: response.documents });
  } catch (error: any) {
    console.error('Error obteniendo templates:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Obtener una versión específica
app.get('/api/templates/version/:versionId', async (req, res) => {
  try {
    const { versionId } = req.params;

    const data = await adminDatabases.getDocument(
      DATABASE_ID,
      COLLECTIONS.TEMPLATE_VERSIONS,
      versionId
    );

    res.json({ success: true, version: data });
  } catch (error: any) {
    console.error('Error obteniendo versión:', error);
    res.status(404).json({ success: false, error: 'Versión no encontrada' });
  }
});

// Eliminar versión
app.delete('/api/templates/version/:versionId', async (req, res) => {
  try {
    const { versionId } = req.params;

    await adminDatabases.deleteDocument(
      DATABASE_ID,
      COLLECTIONS.TEMPLATE_VERSIONS,
      versionId
    );

    res.json({ success: true, message: 'Versión eliminada' });
  } catch (error: any) {
    console.error('Error eliminando versión:', error);
    res.status(400).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// ============================================
// PUBLISHED SITES ENDPOINTS
// ============================================

// Publicar sitio web
// Publicar sitio web
app.post('/api/sites/publish', requireAuth, async (req, res) => {
  try {
    const validation = PublishSiteSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: validation.error.issues[0].message,
      });
    }

    const {
      templateVersionId,
      domainType,
      domain,
      customDomain,
      businessName,
      emails
    } = validation.data;

    const userId = req.user!.$id;
    const databases = req.databases!;

    // Verificar si el dominio ya existe
    try {
      const existing = await adminDatabases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.PUBLISHED_SITES,
        [Query.equal('domain', domain)]
      );

      if (existing.documents.length > 0) {
        return res.status(400).json({
          success: false,
          error: 'Este dominio ya está en uso',
        });
      }
    } catch (e) {
      // No existe, continuar
    }

    // Crear sitio publicado
    const data = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      ID.unique(),
      {
        user_id: userId,
        template_version_id: templateVersionId || null,
        domain_type: domainType,
        domain: domain,
        custom_domain: customDomain || null,
        business_name: businessName,
        emails: JSON.stringify(emails || []),
        site_url: `https://${domain}`,
        is_active: true,
        deployment_id: `deploy_${Date.now()}`,
        published_at: new Date().toISOString(),
      }
    );

    // Si hay templateVersionId, marcarlo como publicado
    if (templateVersionId) {
      await databases.updateDocument(
        DATABASE_ID,
        COLLECTIONS.TEMPLATE_VERSIONS,
        templateVersionId,
        { is_published: true }
      );
    }

    console.log(`🌐 Sitio publicado: ${domain}`);
    res.json({
      success: true,
      site: data,
      siteUrl: `https://${domain}`,
    });
  } catch (error: any) {
    console.error('Error en publish:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Obtener sitios de un usuario
app.get('/api/sites/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const response = await adminDatabases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      [
        Query.equal('user_id', userId),
        Query.orderDesc('published_at')
      ]
    );

    res.json({ success: true, sites: response.documents });
  } catch (error: any) {
    console.error('Error obteniendo sitios:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Verificar disponibilidad de dominio
app.get('/api/sites/check-domain/:domain', async (req, res) => {
  try {
    const { domain } = req.params;

    const response = await adminDatabases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      [Query.equal('domain', domain)]
    );

    res.json({
      success: true,
      available: response.documents.length === 0,
      domain: domain,
    });
  } catch (error: any) {
    console.error('Error verificando dominio:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Desactivar/eliminar sitio
app.delete('/api/sites/:siteId', async (req, res) => {
  try {
    const { siteId } = req.params;

    await adminDatabases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      siteId,
      { is_active: false }
    );

    res.json({ success: true, message: 'Sitio desactivado' });
  } catch (error: any) {
    console.error('Error desactivando sitio:', error);
    res.status(400).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// ============================================
// SUBSCRIPTIONS ENDPOINTS
// ============================================

// Obtener suscripción de usuario
app.get('/api/subscriptions/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const response = await adminDatabases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      [
        Query.equal('user_id', userId),
        Query.equal('status', 'active'),
        Query.orderDesc('created_at'),
        Query.limit(1)
      ]
    );

    const subscription = response.documents[0] || null;

    res.json({
      success: true,
      subscription: subscription,
      hasActiveSubscription: !!subscription,
    });
  } catch (error: any) {
    console.error('Error obteniendo suscripción:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Crear suscripción (para uso después de pago exitoso)
app.post('/api/subscriptions/create', async (req, res) => {
  try {
    const {
      userId,
      planType,
      amount,
      stripeSubscriptionId,
      stripeCustomerId,
      payphoneTransactionId,
    } = req.body;

    if (!userId || !planType) {
      return res.status(400).json({
        success: false,
        error: 'userId y planType son requeridos',
      });
    }

    // Calcular fecha de fin según el plan
    const endDate = new Date();
    if (planType === 'express') {
      endDate.setFullYear(endDate.getFullYear() + 1); // 1 año
    } else if (planType === 'premium') {
      endDate.setMonth(endDate.getMonth() + 1); // 1 mes
    } else if (planType === 'custom') {
      endDate.setFullYear(endDate.getFullYear() + 1); // 1 año
    }

    const data = await adminDatabases.createDocument(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      ID.unique(),
      {
        user_id: userId,
        plan_type: planType,
        status: 'active',
        amount: amount || null,
        stripe_subscription_id: stripeSubscriptionId || null,
        stripe_customer_id: stripeCustomerId || null,
        payphone_transaction_id: payphoneTransactionId || null,
        start_date: new Date().toISOString(),
        end_date: endDate.toISOString(),
        created_at: new Date().toISOString(),
      }
    );

    console.log(`💳 Suscripción creada: ${planType} para ${userId}`);
    res.json({ success: true, subscription: data });
  } catch (error: any) {
    console.error('Error en create subscription:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Cancelar suscripción
app.post('/api/subscriptions/cancel', async (req, res) => {
  try {
    const { subscriptionId } = req.body;

    if (!subscriptionId) {
      return res.status(400).json({
        success: false,
        error: 'subscriptionId es requerido',
      });
    }

    const data = await adminDatabases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      subscriptionId,
      {
        status: 'cancelled',
        cancelled_at: new Date().toISOString(),
      }
    );

    res.json({ success: true, subscription: data, message: 'Suscripción cancelada' });
  } catch (error: any) {
    console.error('Error cancelando suscripción:', error);
    res.status(400).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// ============================================
// PAYMENTS ENDPOINTS (Preparación para Stripe/PayPhone)
// ============================================

// Registrar pago (para uso después de webhook)
app.post('/api/payments/record', async (req, res) => {
  try {
    const {
      userId,
      landingPageId,
      amount,
      paymentMethod,
      paymentIntentId,
      status,
      metadata,
    } = req.body;

    if (!userId || !amount) {
      return res.status(400).json({
        success: false,
        error: 'userId y amount son requeridos',
      });
    }

    const data = await adminDatabases.createDocument(
      DATABASE_ID,
      COLLECTIONS.PAYMENTS,
      ID.unique(),
      {
        user_id: userId,
        landing_page_id: landingPageId || null,
        amount: amount,
        currency: 'USD',
        status: status || 'completed',
        payment_method: paymentMethod || 'stripe',
        payment_intent_id: paymentIntentId || null,
        metadata: JSON.stringify(metadata || {}),
        created_at: new Date().toISOString(),
      }
    );

    console.log(`💰 Pago registrado: $${amount} de ${userId}`);
    res.json({ success: true, payment: data });
  } catch (error: any) {
    console.error('Error en record payment:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// Obtener pagos de un usuario
app.get('/api/payments/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const response = await adminDatabases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PAYMENTS,
      [
        Query.equal('user_id', userId),
        Query.orderDesc('created_at')
      ]
    );

    res.json({ success: true, payments: response.documents });
  } catch (error: any) {
    console.error('Error obteniendo pagos:', error);
    res.status(500).json({ success: false, error: error.message || 'Error interno del servidor' });
  }
});

// ============================================
// PAGOPLUX INTEGRATION ENDPOINTS
// ============================================

/**
 * Generar QR de PagoPlux
 * POST /api/payments/pagoplux/qr
 * 
 * Este endpoint genera un código QR para que el usuario pague
 * usando la app de PagoPlux
 */
app.post('/api/payments/pagoplux/qr', async (req, res) => {
  try {
    const { monto, cedula, correo, nombre, descripcion } = req.body;

    // Validaciones
    if (!monto || !cedula || !correo || !nombre) {
      return res.status(400).json({
        success: false,
        error: 'monto, cedula, correo y nombre son requeridos',
      });
    }

    // Credenciales de PagoPlux desde variables de entorno
    const pagopluxUser = process.env.PAGOPLUX_USER;
    const pagopluxPassword = process.env.PAGOPLUX_PASSWORD;

    if (!pagopluxUser || !pagopluxPassword) {
      console.error('❌ Credenciales de PagoPlux no configuradas');
      return res.status(500).json({
        success: false,
        error: 'Servicio de pagos no configurado',
      });
    }

    // Crear autenticación Basic en Base64
    const credentials = Buffer.from(`${pagopluxUser}:${pagopluxPassword}`).toString('base64');

    // Preparar body para PagoPlux API
    const pagopluxBody = {
      // Datos obligatorios según documentación
      idTransaccion: `TX_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      monto: parseFloat(monto).toFixed(2),
      cedula: cedula.toString(),
      correo: correo,
      nombre: nombre,
      descripcion: descripcion || 'Pago LandingPage.ec',

      // Flags obligatorios para QR
      esQR: true,
      linkUnico: true,

      // Config adicional
      urlRetorno: process.env.PAGOPLUX_URL_RETORNO || 'http://localhost:5173/checkout/success',
    };

    console.log('📤 Enviando a PagoPlux:', {
      ...pagopluxBody,
      cedula: '***' + cedula.toString().slice(-4), // Ocultar cedula en logs
    });

    // Llamar a API de PagoPlux
    const response = await fetch('https://apipre.pagoplux.com/intv1/integrations/createLinkFacturaResource', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${credentials}`,
      },
      body: JSON.stringify(pagopluxBody),
    });

    const data = await response.json();
    console.log('📥 Respuesta PagoPlux:', { code: data.code, message: data.message });

    // Verificar respuesta exitosa
    if (data.code === 0 || data.code === '0') {
      // Extraer imagen QR Base64
      const qrImage = data.detail?.QR || data.QR || null;
      const linkPago = data.detail?.link || data.link || null;
      const idTransaccion = data.detail?.idTransaccion || pagopluxBody.idTransaccion;

      console.log(`✅ QR generado exitosamente: ${idTransaccion}`);

      res.json({
        success: true,
        qrImage: qrImage, // Imagen en Base64 para mostrar en frontend
        linkPago: linkPago, // Link de pago alternativo
        idTransaccion: idTransaccion,
        monto: monto,
      });
    } else {
      // Error de PagoPlux
      console.error('❌ Error PagoPlux:', data);
      res.status(400).json({
        success: false,
        error: data.message || 'Error al generar QR de pago',
        code: data.code,
      });
    }
  } catch (error) {
    console.error('❌ Error en PagoPlux QR:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno al procesar pago',
    });
  }
});

/**
 * Webhook de PagoPlux
 * POST /api/payments/pagoplux/webhook
 * 
 * Este endpoint recibe notificaciones automáticas de PagoPlux
 * cuando un pago cambia de estado (aprobado, rechazado, etc.)
 * 
 * IMPORTANTE: Este endpoint debe responder rápidamente con 200 OK
 */
app.post('/api/payments/pagoplux/webhook', async (req, res) => {
  try {
    // Responder inmediatamente con 200 OK para confirmar recepción
    // PagoPlux necesita respuesta rápida
    res.status(200).json({ received: true });

    // Log completo de la notificación
    console.log('🔔 ═══════════════════════════════════════════');
    console.log('🔔 NOTIFICACIÓN PAGOPLUX RECIBIDA');
    console.log('🔔 ═══════════════════════════════════════════');
    console.log('🔔 Timestamp:', new Date().toISOString());
    console.log('🔔 Body:', JSON.stringify(req.body, null, 2));
    console.log('🔔 Headers:', JSON.stringify(req.headers, null, 2));
    console.log('🔔 ═══════════════════════════════════════════');

    // Extraer datos relevantes (ajustar según documentación real de PagoPlux)
    const {
      idTransaccion,
      estado,
      monto,
      fechaPago,
      codigoAutorizacion,
    } = req.body;

    if (idTransaccion) {
      console.log(`💳 Transacción: ${idTransaccion}`);
      console.log(`📊 Estado: ${estado || 'no especificado'}`);
      console.log(`💰 Monto: $${monto || 'no especificado'}`);
    }

    // TODO: Aquí procesar el pago cuando implementes lógica completa:
    // 1. Verificar firma/autenticidad del webhook
    // 2. Buscar la transacción en tu base de datos
    // 3. Actualizar estado del pago
    // 4. Crear/activar suscripción si el pago fue exitoso
    // 5. Enviar email de confirmación al usuario

  } catch (error) {
    console.error('❌ Error procesando webhook PagoPlux:', error);
    // Ya respondimos 200, así que solo logueamos el error
  }
});

/**
 * Verificar estado de transacción PagoPlux
 * GET /api/payments/pagoplux/status/:idTransaccion
 */
app.get('/api/payments/pagoplux/status/:idTransaccion', async (req, res) => {
  try {
    const { idTransaccion } = req.params;

    // Por ahora retornar pending - implementar consulta real a PagoPlux
    // cuando tengas documentación del endpoint de consulta
    res.json({
      success: true,
      idTransaccion: idTransaccion,
      status: 'pending',
      message: 'Consulta de estado pendiente de implementar',
    });
  } catch (error) {
    console.error('Error consultando estado:', error);
    res.status(500).json({ success: false, error: 'Error interno' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
  console.log(`📦 Endpoints de Build habilitados:`);
  console.log(`   POST /api/sites/:siteId/generate-build`);
  console.log(`   GET  /api/sites/:siteId/download-zip`);
  console.log(`   POST /api/sites/save-content`);
  console.log(`   GET  /api/sites/:siteId/content`);
});
