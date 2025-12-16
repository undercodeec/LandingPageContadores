# ⚡ Inicio Rápido - ChatBot con OpenAI

## 🎯 En 5 minutos tendrás tu chatbot funcionando

---

## 📝 Paso 1: Obtener API Key (2 minutos)

1. **Ve a:** [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

2. **Inicia sesión** o crea una cuenta si no tienes

3. **Haz clic** en el botón **"+ Create new secret key"**

4. **Dale un nombre** (ejemplo: "LandingPage.ec Dev")

5. **Copia la key** completa (empieza con `sk-proj-...`)
   
   ⚠️ **IMPORTANTE:** Solo la verás una vez, guárdala bien

6. **Cierra** el modal

---

## 🔧 Paso 2: Configurar en tu proyecto (1 minuto)

### Opción A: Crear archivo .env manualmente

1. **Crea** un archivo llamado `.env` en la raíz del proyecto (al lado de `package.json`)

2. **Añade** esta línea:

```env
VITE_OPENAI_API_KEY=sk-proj-tu-api-key-completa-aqui
```

3. **Reemplaza** `sk-proj-tu-api-key-completa-aqui` con tu API key real

4. **Guarda** el archivo

### Opción B: Copiar desde el ejemplo

```bash
# En la terminal, en la raíz del proyecto
cp .env.example .env

# Luego abre .env y reemplaza la API key
```

---

## 🚀 Paso 3: Reiniciar servidor (30 segundos)

```bash
# Detener el servidor (presiona Ctrl+C en la terminal)

# Iniciar de nuevo
npm run dev

# O si usas yarn
yarn dev
```

---

## ✅ Paso 4: Probar (1 minuto)

1. **Abre** tu aplicación en el navegador: `http://localhost:5173`

2. **Busca** el botón del chat en la esquina inferior derecha (icono de robot)

3. **Haz clic** para abrir el chat

4. **Escribe** un mensaje de prueba:
   ```
   ¿Cuáles son los planes disponibles?
   ```

5. **Espera** 2-3 segundos

6. **✅ Deberías ver** una respuesta inteligente del bot

---

## 🎉 ¡Listo!

Si ves una respuesta del chatbot, **¡la integración está funcionando!**

---

## 🐛 ¿Problemas?

### Error: "API key de OpenAI no configurada"

✅ **Solución:**
- Verifica que el archivo `.env` existe en la raíz
- Verifica que la línea dice exactamente: `VITE_OPENAI_API_KEY=...`
- Reinicia el servidor

---

### Error: "API key inválida"

✅ **Solución:**
- Verifica que copiaste toda la key completa
- Verifica que no haya espacios antes o después
- Genera una nueva key en OpenAI

---

### El chatbot no responde / se queda pensando

✅ **Solución:**
- Abre la consola del navegador (F12)
- Ve a la pestaña "Console"
- Busca errores en rojo
- Si ves "429" o "Limit exceeded": Verifica tu saldo en OpenAI
- Si ves "Network error": Verifica tu conexión a internet

---

### Responde pero no sabe sobre LandingPage.ec

✅ **Solución:**
- Esto no debería pasar, el prompt del sistema está configurado
- Cierra y abre el chat de nuevo
- Si persiste, verifica que `/lib/openai/config.ts` no haya sido modificado

---

## 💡 Ejemplos de preguntas para probar

Prueba estas preguntas para ver cómo responde el bot:

```
1. ¿Cuáles son los planes?
2. ¿Qué incluye el plan Premium?
3. ¿Cómo funciona la plataforma?
4. ¿Cuánto cuesta el plan Express?
5. ¿Puedo cambiar el diseño después?
6. ¿Incluye dominio personalizado?
7. ¿Qué tipo de soporte ofrecen?
8. ¿Es responsive el diseño?
```

---

## 📊 Monitorear uso y costos

1. **Ve a:** [https://platform.openai.com/usage](https://platform.openai.com/usage)

2. **Verás:**
   - Número de requests
   - Tokens usados
   - Costo en tiempo real

3. **Tip:** Con GPT-4o-mini, el costo es muy bajo (~$0.15 por 1000 mensajes)

---

## 🎛️ Personalización rápida

### Cambiar el modelo (más rápido o más inteligente)

Edita `/lib/openai/config.ts`:

```typescript
export const OPENAI_CONFIG = {
  // Actual: GPT-4o mini (rápido y económico) ✅
  model: 'gpt-4o-mini',
  
  // Alternativa: GPT-4o (más potente pero más caro)
  // model: 'gpt-4o',
};
```

### Cambiar personalidad del bot

Edita el texto en `SYSTEM_PROMPT` en `/lib/openai/config.ts`

Puedes hacer que sea:
- Más formal o informal
- Use más o menos emojis
- Sea más técnico o más simple
- Enfatice diferentes características

---

## 🔒 Seguridad - IMPORTANTE

### ⚠️ Para DESARROLLO (lo que estás haciendo ahora):
✅ Usar la API key en `.env` está bien

### ⚠️ Para PRODUCCIÓN (cuando publiques el sitio):
❌ **NO** dejes la API key en el frontend

**Solución:** Mueve las llamadas a OpenAI a un backend (Supabase Edge Functions, Netlify Functions, etc.)

Lee más en `/INTEGRACION_OPENAI.md` sección "Seguridad"

---

## 📚 Documentación completa

- **Guía completa:** `/INTEGRACION_OPENAI.md`
- **Configuración:** `/lib/openai/config.ts`
- **Servicio:** `/lib/openai/service.ts`
- **Componente:** `/components/ChatWidget.tsx`

---

## ✅ Checklist

- [ ] Obtuve mi API key de OpenAI
- [ ] Creé el archivo `.env`
- [ ] Añadí `VITE_OPENAI_API_KEY=...` al `.env`
- [ ] Reinicié el servidor de desarrollo
- [ ] Abrí el chat en mi navegador
- [ ] Envié un mensaje de prueba
- [ ] El bot respondió correctamente
- [ ] **¡FUNCIONA!** 🎉

---

**Tiempo total: ~5 minutos**

**¿Funcionó?** ¡Perfecto! Ahora tienes un chatbot inteligente funcionando.

**¿No funcionó?** Revisa la sección "🐛 ¿Problemas?" arriba o pregúntame.
