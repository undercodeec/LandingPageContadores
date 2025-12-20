# 🏗️ Arquitectura Frontend + Backend - LandingPage.ec

## 📋 Contexto

Este proyecto implementa una **arquitectura separada Frontend + Backend** para manejar credenciales sensibles de forma segura, evitando exponer claves privadas en el código del navegador.

---

## 🎯 Objetivos de Seguridad

### ✅ Logrados
- SERVICE_ROLE_KEY nunca expuesta en frontend
- OPENAI_API_KEY nunca expuesta en frontend
- Registro de usuarios sin verificación de email (backend)
- Chat con IA completamente seguro (backend)
- Variables de entorno separadas por contexto

### ❌ Evitados
- Exponer credenciales administrativas en el navegador
- Permitir acceso directo a APIs sensibles desde frontend
- Almacenar claves privadas en localStorage/sessionStorage

---

## 🔄 Flujo de Datos

```
┌─────────────────────────────────────────────────────────────┐
│                        NAVEGADOR                             │
│  ┌─────────────────────────────────────────────────��──────┐ │
│  │           FRONTEND (React + Vite)                      │ │
│  │  - Puerto: 3000/5173                                   │ │
│  │  - Credenciales: VITE_* (PÚBLICAS)                     │ │
│  │  - Supabase Client (ANON_KEY)                          │ │
│  └────────────────────────────────────────────────────────┘ │
│                            │                                 │
│                            │ HTTP Requests                   │
│                            ▼                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
                             │ CORS habilitado
                             │
┌────────────────────────────▼─────────────────────────────────┐
│                    SERVIDOR BACKEND                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           BACKEND (Node.js + Express)                  │ │
│  │  - Puerto: 3001                                        │ │
│  │  - Credenciales: .env (PRIVADAS)                       │ │
│  │  - SERVICE_ROLE_KEY (Supabase Admin)                   │ │
│  │  - OPENAI_API_KEY (OpenAI)                             │ │
│  └────────────────────────────────────────────────────────┘ │
│                            │                                 │
│                            ▼                                 │
│          ┌─────────────────────────────────┐                │
│          │     APIs Externas               │                │
│          │  - Supabase (Admin API)         │                │
│          │  - OpenAI (Chat Completions)    │                │
│          └─────────────────────────────────┘                │
└──────────────────────────────────────────────────────────────┘
```

---

## 📁 Archivos de Configuración

### Frontend: `.env`
```env
# ✅ Solo claves PÚBLICAS con prefijo VITE_
VITE_SUPABASE_URL=https://supabase-accountants-landing.bnex.cloud
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_API_URL=http://localhost:3001
```

**Características:**
- ✅ Expuestas en el navegador (visible en DevTools)
- ✅ Solo permisos de lectura con RLS
- ✅ Prefijo `VITE_` requerido por Vite
- ❌ NO debe contener claves administrativas

### Backend: `server/.env`
```env
# ⚠️ Claves PRIVADAS (NUNCA en frontend)
SUPABASE_URL=https://supabase-accountants-landing.bnex.cloud
SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
OPENAI_API_KEY=sk-proj-...
PORT=3001
```

**Características:**
- ⚠️ Solo accesible en el servidor
- ⚠️ Permisos de administrador
- ⚠️ Salta políticas RLS de Supabase
- ✅ Protegida por .gitignore
- ❌ Nunca debe enviarse al frontend

---

## 🔄 Flujos Principales

### 1️⃣ Registro de Usuario

```
┌─────────────┐
│  FRONTEND   │
│             │  1. Usuario completa formulario
│  /register  │     { email, password, fullName, businessName }
└──────┬──────┘
       │
       │ 2. POST /api/auth/register
       │
       ▼
┌─────────────────────────┐
│  BACKEND                │
│                         │  3. Validar datos
│  /api/auth/register     │
│                         │  4. supabaseAdmin.auth.admin.createUser()
│  - SERVICE_ROLE_KEY     │     Con SERVICE_ROLE_KEY (admin)
│  - Crea usuario         │     email_confirm: true
│  - Crea perfil          │
└──────┬──────────────────┘
       │
       │ 5. Usuario creado ✅
       │
       ▼
┌─────────────────────────┐
│  SUPABASE               │
│                         │  6. Trigger: on_auth_user_created
│  - auth.users           │     Crea perfil automáticamente
│  - public.profiles      │
└──────┬──────────────────┘
       │
       │ 7. Response: { success: true, user: {...} }
       │
       ▼
┌─────────────┐
│  FRONTEND   │
│             │  8. Login automático con ANON_KEY
│             │  9. Redirige a /dashboard
└─────────────┘
```

### 2️⃣ Chat con OpenAI

```
┌─────────────┐
│  FRONTEND   │
│             │  1. Usuario escribe mensaje
│  ChatWidget │     { messages: [...] }
└──────┬──────┘
       │
       │ 2. POST /api/chat
       │
       ▼
┌─────────────────────────┐
│  BACKEND                │
│                         │  3. Validar mensajes
│  /api/chat              │
│                         │  4. openai.chat.completions.create()
│  - OPENAI_API_KEY       │     Con OPENAI_API_KEY (privada)
│  - Envía a OpenAI       │     Model: gpt-4o-mini
└──────┬──────────────────┘
       │
       │ 5. Request a OpenAI API
       │
       ▼
┌─────────────────────────┐
│  OPENAI API             │
│                         │  6. Procesa mensaje
│  - Recibe prompt        │  7. Genera respuesta
│  - Usa modelo GPT       │
└──────┬──────────────────┘
       │
       │ 8. Response: { choices: [{ message: {...} }] }
       │
       ▼
┌─────────────────────────┐
│  BACKEND                │
│                         │  9. Extrae mensaje del asistente
│  /api/chat              │  10. Retorna al frontend
└──────┬──────────────────┘
       │
       │ 11. Response: { success: true, message: "..." }
       │
       ▼
┌─────────────┐
│  FRONTEND   │
│             │  12. Muestra respuesta al usuario
│  ChatWidget │
└─────────────┘
```

---

## 🔐 Políticas de Seguridad

### Row Level Security (RLS)

#### Tabla: `profiles`
```sql
-- Solo el usuario puede ver su propio perfil
CREATE POLICY "users_select_own_profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

-- Solo el usuario puede actualizar su propio perfil
CREATE POLICY "users_update_own_profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

-- Service role puede hacer todo (backend)
CREATE POLICY "service_role_all_profiles"
ON profiles FOR ALL
TO service_role
USING (true);
```

#### Tabla: `landing_pages`
```sql
-- Solo el usuario puede ver sus landing pages
CREATE POLICY "users_select_own_pages"
ON landing_pages FOR SELECT
USING (auth.uid() = user_id);

-- Service role puede hacer todo (backend)
CREATE POLICY "service_role_all_pages"
ON landing_pages FOR ALL
TO service_role
USING (true);
```

---

## 📡 Endpoints del Backend

### `GET /api/health`
**Descripción**: Health check del servidor

**Response**:
```json
{
  "status": "ok",
  "timestamp": "2024-12-19T...",
  "services": {
    "supabase": true,
    "openai": true
  }
}
```

### `POST /api/auth/register`
**Descripción**: Registro de usuarios usando Admin API

**Request**:
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123",
  "fullName": "Juan Pérez",
  "businessName": "Contabilidad Pérez"
}
```

**Response**:
```json
{
  "success": true,
  "user": { "id": "...", "email": "..." },
  "message": "Usuario creado exitosamente"
}
```

### `POST /api/chat`
**Descripción**: Chat con OpenAI

**Request**:
```json
{
  "messages": [
    { "role": "system", "content": "Eres un asistente..." },
    { "role": "user", "content": "¿Qué planes tienen?" }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Tenemos 3 planes: Express ($150), Premium ($500-1500), y Custom ($2000-5000)..."
}
```

### `POST /api/chat/reset`
**Descripción**: Reiniciar historial de conversación

**Response**:
```json
{
  "success": true,
  "message": "Conversación reiniciada"
}
```

---

## 🔧 Archivos Modificados para la Arquitectura

### Frontend

1. **`/lib/supabase/client.ts`**
   - ✅ Lee desde `import.meta.env.VITE_SUPABASE_URL`
   - ✅ Lee desde `import.meta.env.VITE_SUPABASE_ANON_KEY`
   - ❌ NO tiene SERVICE_ROLE_KEY

2. **`/lib/supabase/auth.ts`**
   - ✅ `signUp()` llama a `${API_URL}/api/auth/register`
   - ✅ NO usa `supabase.auth.admin.*`

3. **`/lib/openai/service.ts`**
   - ✅ Llama a `${API_URL}/api/chat`
   - ❌ NO tiene OPENAI_API_KEY
   - ❌ NO llama directamente a OpenAI

4. **`/lib/openai/config.ts`**
   - ✅ Solo configuración de referencia
   - ❌ `apiKey: ''` (vacío)

5. **`/vite-env.d.ts`**
   - ✅ Declara tipos: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_URL`

### Backend

1. **`/server/index.js`**
   - ✅ Lee SERVICE_ROLE_KEY desde `.env`
   - ✅ Lee OPENAI_API_KEY desde `.env`
   - ✅ Endpoints: `/api/auth/register`, `/api/chat`, `/api/chat/reset`

2. **`/server/.env`**
   - ⚠️ Contiene credenciales PRIVADAS
   - ⚠️ NUNCA subir a Git (protegido por `.gitignore`)

---

## ⚠️ Consideraciones de Producción

### 🔒 Seguridad

1. **Remover `NODE_TLS_REJECT_UNAUTHORIZED='0'`**
   - Solo para desarrollo con certificados auto-firmados
   - En producción, usar SSL válido

2. **Configurar CORS específico**
   ```javascript
   app.use(cors({
     origin: 'https://landingpage.ec', // Tu dominio real
     credentials: true,
   }));
   ```

3. **Implementar rate limiting**
   ```javascript
   import rateLimit from 'express-rate-limit';
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutos
     max: 100 // máximo 100 requests
   });
   
   app.use('/api/', limiter);
   ```

4. **Agregar autenticación JWT a endpoints**
   - Validar que el usuario está autenticado
   - Extraer userId del token JWT
   - Asociar conversaciones con usuarios

5. **Usar variables de entorno del servidor**
   - Heroku, Vercel, Railway, etc.
   - NO hardcodear credenciales

### 📊 Monitoreo

1. **Logs estructurados**
   - Winston, Pino, Morgan
   - Nivel de log según ambiente

2. **Monitoreo de costos**
   - OpenAI usage dashboard
   - Alertas de costos

3. **Health checks**
   - Monitorear `/api/health`
   - Uptime monitoring

---

## ✅ Checklist de Desarrollo

### Configuración Inicial
- [ ] Backend instalado (`cd server && npm install`)
- [ ] Frontend instalado (`npm install`)
- [ ] Variables de entorno del frontend (`.env`)
- [ ] Variables de entorno del backend (`server/.env`)
- [ ] Base de datos configurada (ejecutar `reset-database.sql`)

### Testing
- [ ] Backend corriendo (`cd server && npm run dev`)
- [ ] Frontend corriendo (`npm run dev`)
- [ ] Health check funcionando (`GET /api/health`)
- [ ] Registro de usuario funcionando
- [ ] Chat con IA funcionando
- [ ] Credenciales NO visibles en DevTools del navegador

### Seguridad
- [ ] `.env` en `.gitignore`
- [ ] `server/.env` en `server/.gitignore`
- [ ] SERVICE_ROLE_KEY solo en backend
- [ ] OPENAI_API_KEY solo en backend
- [ ] CORS configurado correctamente
- [ ] RLS activo en Supabase

---

## 📚 Recursos

- [Documentación Backend](./server/README.md)
- [Documentación Base de Datos](./database/README.md)
- [README Principal](./README.md)
- [Supabase Admin API](https://supabase.com/docs/reference/javascript/admin-api)
- [OpenAI API](https://platform.openai.com/docs/api-reference)

---

**Última actualización**: Diciembre 2024
