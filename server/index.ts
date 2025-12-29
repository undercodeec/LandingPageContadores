import express, { Request, Response } from 'express';
import cors from 'cors';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { registerBuildEndpoints } from './buildEndpoints.js';
import { requireAuth } from './middleware/auth.js';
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
app.use(express.json());

// Crear cliente de Supabase con SERVICE_ROLE_KEY (solo para el backend)
const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Error: SUPABASE_URL y SERVICE_ROLE_KEY son requeridos');
  process.exit(1);
}

const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Registrar endpoints de generación de builds
registerBuildEndpoints(app, supabaseAdmin);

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

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'La contraseña debe tener al menos 6 caracteres',
      });
    }

    // Crear usuario usando Admin API (evita email de confirmación)
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Marcar email como confirmado automáticamente
      user_metadata: {
        full_name: fullName,
        business_name: businessName || '',
      },
    });

    if (error) {
      console.error('Error creando usuario:', error);
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    console.log(`✅ Usuario creado: ${email}`);

    res.json({
      success: true,
      user: {
        id: data.user.id,
        email: data.user.email,
        fullName: data.user.user_metadata?.full_name,
      },
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor',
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
    const userId = req.user!.id; // Usuario autenticado
    const supabase = req.supabase!; // Cliente autenticado

    const { data, error } = await supabase
      .from('template_versions')
      .insert({
        user_id: userId,
        landing_page_id: landingPageId || null,
        changes: changes,
        version_name: versionName || `Versión ${new Date().toLocaleString('es-EC')}`,
        is_published: false,
      })
      .select()
      .single();

    if (error) {
      console.error('Error guardando versión:', error);
      return res.status(400).json({ success: false, error: error.message });
    }

    console.log(`💾 Template guardado: ${data.id}`);
    res.json({ success: true, version: data });
  } catch (error) {
    console.error('Error en save template:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Obtener versiones de un usuario
app.get('/api/templates/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabaseAdmin
      .from('template_versions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({ success: true, versions: data });
  } catch (error) {
    console.error('Error obteniendo templates:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Obtener una versión específica
app.get('/api/templates/version/:versionId', async (req, res) => {
  try {
    const { versionId } = req.params;

    const { data, error } = await supabaseAdmin
      .from('template_versions')
      .select('*')
      .eq('id', versionId)
      .single();

    if (error) {
      return res.status(404).json({ success: false, error: 'Versión no encontrada' });
    }

    res.json({ success: true, version: data });
  } catch (error) {
    console.error('Error obteniendo versión:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Eliminar versión
app.delete('/api/templates/version/:versionId', async (req, res) => {
  try {
    const { versionId } = req.params;

    const { error } = await supabaseAdmin
      .from('template_versions')
      .delete()
      .eq('id', versionId);

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({ success: true, message: 'Versión eliminada' });
  } catch (error) {
    console.error('Error eliminando versión:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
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

    const userId = req.user!.id;
    const supabase = req.supabase!;

    // Verificar si el dominio ya existe (usamos admin para esto porque busca en TODOS los sitios)
    // Esto es una validación global, así que admin está bien, pero idealmente sería una RPC segura
    const { data: existingDomain } = await supabaseAdmin
      .from('published_sites')
      .select('id')
      .eq('domain', domain)
      .single();

    if (existingDomain) {
      return res.status(400).json({
        success: false,
        error: 'Este dominio ya está en uso',
      });
    }

    // Crear sitio publicado
    const { data, error } = await supabase
      .from('published_sites')
      .insert({
        user_id: userId,
        template_version_id: templateVersionId || null,
        domain_type: domainType as any, // Cast si es necesario
        domain: domain,
        custom_domain: customDomain || null,
        business_name: businessName,
        emails: emails || [],
        site_url: `https://${domain}`,
        is_active: true,
        deployment_id: `deploy_${Date.now()}`,
      })
      .select()
      .single();

    if (error) {
      console.error('Error publicando sitio:', error);
      return res.status(400).json({ success: false, error: error.message });
    }

    // Si hay templateVersionId, marcarlo como publicado
    if (templateVersionId) {
      await supabase
        .from('template_versions')
        .update({ is_published: true })
        .eq('id', templateVersionId);
    }

    console.log(`🌐 Sitio publicado: ${domain}`);
    res.json({
      success: true,
      site: data,
      siteUrl: `https://${domain}`,
    });
  } catch (error) {
    console.error('Error en publish:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Obtener sitios de un usuario
app.get('/api/sites/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabaseAdmin
      .from('published_sites')
      .select('*')
      .eq('user_id', userId)
      .order('published_at', { ascending: false });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({ success: true, sites: data });
  } catch (error) {
    console.error('Error obteniendo sitios:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Verificar disponibilidad de dominio
app.get('/api/sites/check-domain/:domain', async (req, res) => {
  try {
    const { domain } = req.params;

    const { data } = await supabaseAdmin
      .from('published_sites')
      .select('id')
      .eq('domain', domain)
      .single();

    res.json({
      success: true,
      available: !data,
      domain: domain,
    });
  } catch (error) {
    console.error('Error verificando dominio:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Desactivar/eliminar sitio
app.delete('/api/sites/:siteId', async (req, res) => {
  try {
    const { siteId } = req.params;

    const { error } = await supabaseAdmin
      .from('published_sites')
      .update({ is_active: false })
      .eq('id', siteId);

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({ success: true, message: 'Sitio desactivado' });
  } catch (error) {
    console.error('Error desactivando sitio:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// ============================================
// SUBSCRIPTIONS ENDPOINTS
// ============================================

// Obtener suscripción de usuario
app.get('/api/subscriptions/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabaseAdmin
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({
      success: true,
      subscription: data || null,
      hasActiveSubscription: !!data,
    });
  } catch (error) {
    console.error('Error obteniendo suscripción:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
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

    const { data, error } = await supabaseAdmin
      .from('subscriptions')
      .insert({
        user_id: userId,
        plan_type: planType,
        status: 'active',
        amount: amount || null,
        stripe_subscription_id: stripeSubscriptionId || null,
        stripe_customer_id: stripeCustomerId || null,
        payphone_transaction_id: payphoneTransactionId || null,
        start_date: new Date().toISOString(),
        end_date: endDate.toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Error creando suscripción:', error);
      return res.status(400).json({ success: false, error: error.message });
    }

    console.log(`💳 Suscripción creada: ${planType} para ${userId}`);
    res.json({ success: true, subscription: data });
  } catch (error) {
    console.error('Error en create subscription:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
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

    const { data, error } = await supabaseAdmin
      .from('subscriptions')
      .update({
        status: 'cancelled',
        cancelled_at: new Date().toISOString(),
      })
      .eq('id', subscriptionId)
      .select()
      .single();

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({ success: true, subscription: data, message: 'Suscripción cancelada' });
  } catch (error) {
    console.error('Error cancelando suscripción:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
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

    const { data, error } = await supabaseAdmin
      .from('payments')
      .insert({
        user_id: userId,
        landing_page_id: landingPageId || null,
        amount: amount,
        currency: 'USD',
        status: status || 'completed',
        payment_method: paymentMethod || 'stripe',
        payment_intent_id: paymentIntentId || null,
        metadata: metadata || {},
      })
      .select()
      .single();

    if (error) {
      console.error('Error registrando pago:', error);
      return res.status(400).json({ success: false, error: error.message });
    }

    console.log(`💰 Pago registrado: $${amount} de ${userId}`);
    res.json({ success: true, payment: data });
  } catch (error) {
    console.error('Error en record payment:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
  }
});

// Obtener pagos de un usuario
app.get('/api/payments/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabaseAdmin
      .from('payments')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    res.json({ success: true, payments: data });
  } catch (error) {
    console.error('Error obteniendo pagos:', error);
    res.status(500).json({ success: false, error: 'Error interno del servidor' });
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
