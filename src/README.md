# 🚀 LandingPage.ec

Plataforma web orientada a profesionales contadores que ofrece servicios de creación de landing pages.

## 📊 Estado del Proyecto

- **Landing Page Pública**: ✅ 100% Completa
- **Sistema de Autenticación**: ✅ 90% Completo (sin verificación de email)
- **Dashboard**: ✅ 100% Completo
- **Sistema de Pagos**: ✅ 100% Completo (Stripe + PayPhone)
- **Editor Visual**: ✅ 95% Completo (tipo Elementor)
- **Progreso Total**: 🎯 92%

---

## 🏗️ Arquitectura del Proyecto

Este proyecto usa una arquitectura **Frontend + Backend separados** para máxima seguridad.

### 🎨 Frontend (React + Vite)
- **Puerto**: 3000 / 5173 (dev)
- **Ubicación**: `/` (raíz del proyecto)
- **Credenciales**: Solo claves públicas (`VITE_*`)

### 🔐 Backend (Node.js + Express)
- **Puerto**: 3001
- **Ubicación**: `/server/`
- **Credenciales**: Claves privadas (`SERVICE_ROLE_KEY`, `OPENAI_API_KEY`)

---

## 🎨 Diseño

- **Paleta de Colores**:
  - Teal principal: `#218089`
  - Slate oscuro: `#134252`
  - Accent rojo: `#ff5459`
  - Gradientes: teal-cyan

- **Estilo**: Elegante, minimalista, profesional, orientado al sector contable

---

## 💰 Planes de Precios

1. **Plantillas Automáticas**: $150 USD
2. **Personalizadas**: $500-1500 USD
3. **Diseño Custom**: $2000-5000 USD

---

## 📦 Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- Cuenta de Supabase configurada
- API Key de OpenAI (opcional, para chatbot)

### Instalación Completa

#### 1️⃣ **Frontend**

```bash
# Clonar repositorio
git clone [URL_DEL_REPO]
cd landingpage-ec

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales PÚBLICAS
```

**Archivo `.env` del frontend:**
```env
VITE_SUPABASE_URL=https://supabase-accountants-landing.bnex.cloud
VITE_SUPABASE_ANON_KEY=tu_anon_key_publica_aqui
VITE_API_URL=http://localhost:3001
```

#### 2️⃣ **Backend**

```bash
# Ir a la carpeta del servidor
cd server

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales PRIVADAS
```

**Archivo `server/.env` del backend:**
```env
SUPABASE_URL=https://supabase-accountants-landing.bnex.cloud
SERVICE_ROLE_KEY=tu_service_role_key_privada_aqui
OPENAI_API_KEY=tu_openai_api_key_privada_aqui
PORT=3001
```

#### 3️⃣ **Base de Datos**

1. Ve a Supabase SQL Editor
2. Ejecuta el script: `/database/reset-database.sql`
3. Verifica que las tablas se crearon correctamente

---

## 🚀 Ejecutar el Proyecto

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Abrir en el navegador:**
```
http://localhost:5173
```

---

## 🏗️ Estructura del Proyecto

```
/
├── server/                          # 🔐 BACKEND (Node.js + Express)
│   ├── index.js                     # Servidor principal
│   ├── package.json                 # Dependencias del backend
│   ├── .env.example                 # Ejemplo de variables privadas
│   ├── .env                         # Credenciales privadas (NO SUBIR A GIT)
│   └── README.md                    # Documentación del backend
│
├── src/
│   ├── App.tsx                      # Componente principal
│   ├── components/                  # Componentes de la aplicación
│   │   ├── auth/                   # Autenticación
│   │   ├── dashboard/              # Dashboard
│   │   ├── editor/                 # Editor visual (Elementor-like)
│   │   ├── templates/              # Plantillas editables
│   │   └── ...
│   ├── contexts/                    # React Context
│   │   ├── AuthContext.tsx         # Autenticación
│   │   └── TemplateEditorContext.tsx
│   ├── lib/                        # Librerías
│   │   ├── supabase/               # Cliente Supabase (frontend)
│   │   │   ├── client.ts           # Cliente con ANON_KEY
│   │   │   ├── auth.ts             # Llama al backend para registro
│   │   │   └── types.ts
│   │   └── openai/                 # Cliente OpenAI (frontend)
│   │       ├── service.ts          # Llama al backend para chat
│   │       └── config.ts           # Solo configuración
│   └── vite-env.d.ts               # Tipos de variables de entorno
│
├── database/                        # Scripts SQL
│   ├── README.md
│   ├── reset-database.sql          # Script principal
│   └── useful-queries.sql
│
├── .env.example                     # Ejemplo variables PÚBLICAS
├── .env                            # Variables PÚBLICAS (VITE_*)
└── README.md                       # Este archivo
```

---

## 🔐 Seguridad y Arquitectura

### ✅ Separación de Credenciales

#### Frontend (`.env`)
```env
# Solo claves PÚBLICAS con prefijo VITE_
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...  # ✅ Solo lectura con RLS
VITE_API_URL=...
```

#### Backend (`server/.env`)
```env
# Claves PRIVADAS (NUNCA en frontend)
SERVICE_ROLE_KEY=...  # ⚠️ Admin - salta RLS
OPENAI_API_KEY=...    # ⚠️ Clave privada de OpenAI
```

### 🔄 Flujos de Seguridad

#### Registro de Usuario
1. Frontend → POST `/api/auth/register` → Backend
2. Backend usa `SERVICE_ROLE_KEY` (admin)
3. Usuario creado sin verificación de email
4. Frontend hace login con `ANON_KEY`

#### Chat con IA
1. Frontend → POST `/api/chat` → Backend
2. Backend usa `OPENAI_API_KEY` (privada)
3. Backend retorna respuesta
4. Frontend muestra al usuario

---

## 🔐 Autenticación

### Características

- ✅ Registro sin verificación de email
- ✅ Login instantáneo
- ✅ Perfiles creados automáticamente
- ✅ Row Level Security (RLS) configurado
- ✅ Protección de rutas

### Flujo de Registro

1. Usuario completa formulario en frontend
2. Frontend envía datos a `backend/api/auth/register`
3. Backend usa Supabase Admin API con `SERVICE_ROLE_KEY`
4. Usuario creado con `email_confirmed_at = NOW()`
5. Trigger crea perfil automáticamente
6. Frontend hace login automático con `ANON_KEY`

---

## 📡 API Endpoints (Backend)

### `GET /api/health`
Health check del servidor

### `POST /api/auth/register`
Registro de usuarios (usa SERVICE_ROLE_KEY)

### `POST /api/chat`
Chat con OpenAI (usa OPENAI_API_KEY)

### `POST /api/chat/reset`
Reiniciar conversación

📖 **[Ver documentación completa del backend](./server/README.md)**

---

## 🧪 Pruebas

### Probar Registro

1. Asegúrate que el backend está corriendo (`cd server && npm run dev`)
2. Ve a `/register`
3. Completa el formulario
4. Deberías ser redirigido al dashboard automáticamente

### Probar Chat

1. Haz clic en el widget de chat (esquina inferior derecha)
2. Escribe un mensaje
3. El backend llamará a OpenAI y retornará respuesta

---

## 🐛 Solución de Problemas

### Error: "Failed to fetch" en registro
- ✅ Verifica que el backend esté corriendo en puerto 3001
- ✅ Revisa que `VITE_API_URL=http://localhost:3001` en `.env`

### Error: "OPENAI_API_KEY is not defined"
- ✅ Verifica que `OPENAI_API_KEY` esté en `server/.env`
- ✅ Reinicia el servidor backend

### Error: "SERVICE_ROLE_KEY is not defined"
- ✅ Verifica que `SERVICE_ROLE_KEY` esté en `server/.env`
- ✅ No pongas esta clave en el `.env` del frontend

---

## 📚 Tecnologías

### Frontend
- React + TypeScript + Vite
- Tailwind CSS
- Supabase Client (ANON_KEY)

### Backend
- Node.js + Express
- Supabase Admin (SERVICE_ROLE_KEY)
- OpenAI API

### Base de Datos
- PostgreSQL (Supabase)
- Row Level Security (RLS)
- Triggers automáticos

### Integraciones
- Stripe + PayPhone (pagos)
- N8N (automatización planificada)

---

## ⚠️ Reglas de Seguridad

### ❌ NUNCA hacer:
- Exponer `SERVICE_ROLE_KEY` en frontend
- Exponer `OPENAI_API_KEY` en frontend
- Subir `.env` o `server/.env` a Git
- Usar `NODE_TLS_REJECT_UNAUTHORIZED='0'` en producción

### ✅ SIEMPRE hacer:
- Mantener credenciales privadas en backend
- Usar variables con prefijo `VITE_` para frontend
- Validar datos en el backend
- Configurar SSL en producción

---

## 📄 Licencia

Este proyecto es privado y confidencial.

---

## 📞 Contacto

Para soporte o consultas sobre el proyecto, contacta al equipo de desarrollo.

---

## ✅ Checklist de Configuración Inicial

- [ ] Clonar repositorio
- [ ] Instalar dependencias frontend (`npm install`)
- [ ] Instalar dependencias backend (`cd server && npm install`)
- [ ] Configurar `.env` del frontend (VITE_*)
- [ ] Configurar `server/.env` del backend (SERVICE_ROLE_KEY, OPENAI_API_KEY)
- [ ] Ejecutar script de base de datos (`reset-database.sql`)
- [ ] Iniciar backend (`cd server && npm run dev`)
- [ ] Iniciar frontend (`npm run dev`)
- [ ] Probar registro de usuario
- [ ] Probar chat con IA
- [ ] Verificar que credenciales privadas NO están en frontend

---

## 🎯 Próximos Pasos

1. ✅ Completar sistema de autenticación con backend
2. ✅ Integrar OpenAI con backend seguro
3. ✅ Editor visual tipo Elementor
4. ⏳ Guardar cambios del editor en Supabase
5. ⏳ Despliegue a producción
6. ⏳ Configurar N8N para automatización

---

**Última actualización**: Diciembre 2024
