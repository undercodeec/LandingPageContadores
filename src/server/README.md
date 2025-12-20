# 🚀 Backend API - LandingPage.ec

Backend en Node.js + Express que maneja las credenciales privadas de Supabase y OpenAI de forma segura.

## 📋 Arquitectura

Este backend separa las credenciales sensibles del frontend por seguridad:

- **Frontend**: Solo tiene claves públicas (`VITE_SUPABASE_ANON_KEY`)
- **Backend**: Maneja claves privadas (`SERVICE_ROLE_KEY`, `OPENAI_API_KEY`)

## 🔧 Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales privadas

# 3. Iniciar servidor
npm run dev
```

## 📡 Endpoints

### `GET /api/health`
Health check del servidor

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "services": {
    "supabase": true,
    "openai": true
  }
}
```

### `POST /api/auth/register`
Registro de usuarios usando Supabase Admin API

**Request:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123",
  "fullName": "Juan Pérez",
  "businessName": "Contabilidad Pérez" // Opcional
}
```

**Response:**
```json
{
  "success": true,
  "user": { ... },
  "message": "Usuario creado exitosamente"
}
```

### `POST /api/chat`
Chat con OpenAI

**Request:**
```json
{
  "messages": [
    { "role": "system", "content": "Eres un asistente..." },
    { "role": "user", "content": "Hola, ¿qué planes tienen?" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Tenemos 3 planes: Express, Premium y Custom..."
}
```

### `POST /api/chat/reset`
Reiniciar conversación del chat

**Response:**
```json
{
  "success": true,
  "message": "Conversación reiniciada"
}
```

## 🔐 Variables de Entorno

```bash
# Supabase (credenciales PRIVADAS)
SUPABASE_URL=https://supabase-accountants-landing.bnex.cloud
SERVICE_ROLE_KEY=tu_service_role_key_aqui

# OpenAI (credencial PRIVADA)
OPENAI_API_KEY=tu_openai_api_key_aqui

# Servidor
PORT=3001
```

## ⚠️ Seguridad

### ✅ Hacer:
- Mantener `.env` en `.gitignore`
- Usar `SERVICE_ROLE_KEY` solo en backend
- Validar datos de entrada
- Configurar SSL en producción

### ❌ NO hacer:
- Exponer `SERVICE_ROLE_KEY` en frontend
- Exponer `OPENAI_API_KEY` en frontend
- Subir `.env` a Git
- Usar `NODE_TLS_REJECT_UNAUTHORIZED='0'` en producción

## 🚀 Despliegue

Para producción:

1. Remover `NODE_TLS_REJECT_UNAUTHORIZED='0'` del código
2. Configurar SSL válido
3. Usar variables de entorno del servidor
4. Configurar CORS para tu dominio específico
5. Implementar rate limiting
6. Agregar autenticación a los endpoints

## 📦 Dependencias

- `express` - Framework web
- `cors` - Middleware CORS
- `dotenv` - Variables de entorno
- `@supabase/supabase-js` - Cliente de Supabase
- `openai` - Cliente de OpenAI

## 🔄 Flujo de Registro

1. Frontend envía POST a `/api/auth/register`
2. Backend usa `supabaseAdmin.auth.admin.createUser()`
3. Usuario creado sin verificación de email
4. Backend crea perfil en tabla `profiles`
5. Frontend hace login automático con `ANON_KEY`

## 🔄 Flujo del Chat

1. Frontend envía POST a `/api/chat` con mensajes
2. Backend llama a OpenAI con `OPENAI_API_KEY`
3. Backend retorna respuesta del asistente
4. Frontend muestra respuesta al usuario

## 📝 Notas

- El historial de conversaciones está en memoria (usar base de datos en producción)
- `NODE_TLS_REJECT_UNAUTHORIZED='0'` es solo para desarrollo con certificados auto-firmados
- En producción, implementar autenticación JWT para proteger los endpoints
