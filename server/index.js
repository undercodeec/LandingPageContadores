import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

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

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});
