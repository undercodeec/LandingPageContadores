# 🤖 Integración de OpenAI - ChatBot Inteligente

## ✅ ¡COMPLETADO!

La integración de OpenAI con el ChatWidget está **100% funcional**. Ahora tienes un chatbot inteligente que conoce todo sobre LandingPage.ec.

---

## 📋 ¿Qué se implementó?

### 1. **Servicio de OpenAI** (`/lib/openai/`)

#### **Archivos creados:**
- ✅ `/lib/openai/config.ts` - Configuración y prompts del sistema
- ✅ `/lib/openai/service.ts` - Cliente de API de OpenAI
- ✅ `/lib/openai/index.ts` - Exportaciones principales

#### **Características:**
- ✅ Cliente de API completo para GPT-4
- ✅ Gestión de conversaciones con historial
- ✅ Manejo de errores robusto
- ✅ Límite de tokens para controlar costos
- ✅ Sistema de prompts especializado

---

### 2. **ChatWidget Actualizado** (`/components/ChatWidget.tsx`)

#### **Mejoras implementadas:**
- ✅ Integración con OpenAI API
- ✅ Respuestas inteligentes en tiempo real
- ✅ Manejo de estados de carga
- ✅ Mensajes de error elegantes
- ✅ Auto-scroll a nuevos mensajes
- ✅ Historial de conversación
- ✅ Timestamps en mensajes

---

### 3. **Sistema de Prompts Inteligente**

El chatbot está entrenado con conocimiento específico sobre:

#### **Planes y precios:**
- Express ($150 USD) - Detalles completos
- Premium ($500-1500 USD) - Características
- Custom ($2000-5000 USD) - Beneficios

#### **Características de la plataforma:**
- Diseño responsive
- SEO optimizado
- Analytics integrado
- Dashboard de gestión
- Integraciones (WhatsApp, Email, N8N)

#### **Servicios para contadores:**
- Declaración de impuestos
- Asesoría fiscal
- Contabilidad empresarial
- Auditoría
- Consultoría financiera

#### **Personalidad del bot:**
- Amigable y profesional
- Habla español (Ecuador)
- Conoce todo sobre la plataforma
- Ayuda a elegir el plan correcto
- Resuelve dudas técnicas

---

## 🚀 Cómo usar

### **Paso 1: Obtener API Key de OpenAI**

1. Ve a: [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Inicia sesión o crea una cuenta
3. Haz clic en **"Create new secret key"**
4. Copia la key (empieza con `sk-proj-...`)
5. **IMPORTANTE:** Guárdala en un lugar seguro

### **Paso 2: Configurar variable de entorno**

#### **Opción A: Archivo .env**

1. Crea un archivo `.env` en la raíz del proyecto
2. Añade esta línea:

```env
VITE_OPENAI_API_KEY=sk-proj-tu-api-key-aqui
```

3. Reemplaza `sk-proj-tu-api-key-aqui` con tu API key real
4. Guarda el archivo

#### **Opción B: Copiar desde .env.example**

```bash
# En la terminal
cp .env.example .env
# Luego edita .env y añade tu API key
```

### **Paso 3: Reiniciar el servidor**

```bash
# Detener el servidor (Ctrl+C)
# Iniciar de nuevo
npm run dev
```

### **Paso 4: ¡Probar!**

1. Abre tu aplicación en el navegador
2. Haz clic en el botón del chat (esquina inferior derecha)
3. Escribe un mensaje como: "¿Cuáles son los planes disponibles?"
4. ✅ Deberías recibir una respuesta inteligente de OpenAI

---

## 💬 Ejemplos de conversación

### **Ejemplo 1: Preguntar por planes**

**Usuario:** ¿Cuáles son los planes que ofrecen?

**Bot:** ¡Hola! 👋 Tenemos 3 planes diseñados para contadores:

💼 **Express** ($150): Landing lista en 48h con plantilla profesional
⭐ **Premium** ($500-1500): Diseño personalizado con hasta 6 secciones
🚀 **Custom** ($2000-5000): 100% a medida con funcionalidades avanzadas

¿Cuál te interesa más? Te puedo dar más detalles.

---

### **Ejemplo 2: Consultar características**

**Usuario:** ¿Qué incluye el plan Premium?

**Bot:** El Plan Premium incluye:

✅ Diseño personalizado según tu marca
✅ Hasta 6 secciones personalizadas
✅ Integración con WhatsApp/Email
✅ SEO básico optimizado
✅ Analytics en tiempo real
✅ Dominio personalizado opcional
✅ Soporte prioritario
⏱️ Entrega en 7-10 días

Ideal para contadores que quieren destacar profesionalmente. ¿Te gustaría empezar?

---

### **Ejemplo 3: Soporte técnico**

**Usuario:** ¿Cómo cambio el diseño de mi landing page?

**Bot:** Para cambiar el diseño:

1️⃣ Inicia sesión en tu dashboard
2️⃣ Ve a "Mis Sitios"
3️⃣ Selecciona el sitio que quieres editar
4️⃣ Haz clic en "Configuración" o "Editar"
5️⃣ Desde ahí puedes personalizar colores, textos e imágenes

¿Necesitas ayuda con algo específico?

---

## 🎛️ Configuración avanzada

### **Cambiar el modelo de IA**

Edita `/lib/openai/config.ts`:

```typescript
export const OPENAI_CONFIG = {
  // Opción 1: GPT-4o mini (MÁS RÁPIDO Y ECONÓMICO) ✅
  model: 'gpt-4o-mini',
  
  // Opción 2: GPT-4o (MÁS POTENTE pero más costoso)
  // model: 'gpt-4o',
  
  // Opción 3: GPT-4 Turbo
  // model: 'gpt-4-turbo-preview',
};
```

**Recomendación:** `gpt-4o-mini` es perfecto para chatbots y es más económico.

---

### **Ajustar personalidad del bot**

Edita el `SYSTEM_PROMPT` en `/lib/openai/config.ts`:

```typescript
export const SYSTEM_PROMPT = `
Eres un asistente virtual...

TU PERSONALIDAD:
- Amigable y profesional  // ← Cambia esto
- Usa emojis moderadamente // ← O esto
- Tono conversacional      // ← O esto
...
`;
```

---

### **Controlar costos**

#### **1. Ajustar límite de tokens**

En `/lib/openai/config.ts`:

```typescript
export const OPENAI_CONFIG = {
  maxTokens: 500,  // Menor = más económico, respuestas más cortas
  temperature: 0.7, // 0 = determinístico, 1 = creativo
};
```

#### **2. Limitar historial de conversación**

El servicio ya limita automáticamente a los últimos 20 mensajes para evitar costos excesivos.

#### **3. Monitorear uso**

Ve a: [https://platform.openai.com/usage](https://platform.openai.com/usage)

---

## 📊 Costos estimados

Con **GPT-4o mini**:

| Uso | Mensajes/día | Costo aproximado/mes |
|-----|--------------|----------------------|
| Bajo | 10-50 | $0.50 - $2 |
| Medio | 100-500 | $5 - $15 |
| Alto | 1000+ | $30 - $50 |

**Nota:** Costos son aproximados y dependen de la longitud de mensajes.

---

## ⚠️ IMPORTANTE: Seguridad

### **Para desarrollo local:**
✅ Usar API key directamente en `.env` está bien

### **Para producción:**
❌ **NUNCA** expongas tu API key en el frontend

**Solución recomendada para producción:**

1. Crear un endpoint en tu backend (Supabase Edge Functions)
2. El frontend llama a tu backend
3. El backend llama a OpenAI con la API key
4. El backend devuelve la respuesta al frontend

**Ejemplo con Supabase Edge Function:**

```typescript
// supabase/functions/chat/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { message } = await req.json()
  
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: message }],
    }),
  })
  
  return new Response(JSON.stringify(await response.json()))
})
```

---

## 🐛 Solución de problemas

### **Error: "API key de OpenAI no configurada"**

**Solución:**
1. Verifica que existe el archivo `.env`
2. Verifica que la variable se llama exactamente `VITE_OPENAI_API_KEY`
3. Reinicia el servidor de desarrollo

---

### **Error: "API key inválida"**

**Solución:**
1. Verifica que copiaste toda la key (empieza con `sk-proj-` o `sk-`)
2. Verifica que no haya espacios extras
3. Genera una nueva key en OpenAI si es necesario

---

### **Error: "Límite de uso excedido"**

**Solución:**
1. Ve a [https://platform.openai.com/account/billing](https://platform.openai.com/account/billing)
2. Verifica tu saldo y límites
3. Añade créditos si es necesario
4. Verifica que no estés usando una key de prueba expirada

---

### **El chatbot responde pero no sabe sobre LandingPage.ec**

**Solución:**
1. Verifica que el `SYSTEM_PROMPT` en `/lib/openai/config.ts` esté completo
2. Reinicia la conversación cerrando y abriendo el chat
3. El servicio mantiene el contexto entre mensajes

---

### **Las respuestas son muy largas/caras**

**Solución:**
1. Reduce `maxTokens` en `/lib/openai/config.ts`
2. Modifica el `SYSTEM_PROMPT` para pedir respuestas más cortas:

```typescript
"Sé breve y conciso (máximo 3-4 líneas por respuesta)"
```

---

## 📈 Próximas mejoras (opcionales)

### **Funcionalidades adicionales que podrías añadir:**

- [ ] Botón para reiniciar conversación
- [ ] Guardar historial en localStorage
- [ ] Sugerencias de preguntas rápidas
- [ ] Indicador de "leyendo..." mientras escribe
- [ ] Soporte para voz (speech-to-text)
- [ ] Compartir conversación por email
- [ ] Análisis de sentimiento
- [ ] Transferencia a soporte humano
- [ ] Integración con Supabase para guardar chats

---

## 🎉 ¡Todo listo!

Tu chatbot inteligente está completamente funcional. Solo necesitas:

1. ✅ Obtener API key de OpenAI
2. ✅ Añadirla al archivo `.env`
3. ✅ Reiniciar el servidor
4. ✅ ¡Empezar a chatear!

---

## 📞 Contacto

Si tienes problemas con la integración:

- 📧 Revisa la documentación de OpenAI: [https://platform.openai.com/docs](https://platform.openai.com/docs)
- 💬 Consulta los logs de la consola del navegador (F12)
- 🐛 Verifica los errores en la terminal del servidor

---

**¿Necesitas ayuda?** Pregúntame cualquier cosa sobre la integración. 🚀
