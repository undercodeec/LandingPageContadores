# 🚀 LandingPage.ec - Guía de Instalación

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** v18 o superior → [Descargar](https://nodejs.org/)
- **npm** v9 o superior (viene con Node.js)
- **Git** → [Descargar](https://git-scm.com/)

---

## 📥 Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/NexussHQ/LandingPageContadores.git
cd LandingPageContadores
```

---

## 📦 Paso 2: Instalar Dependencias

### Frontend (raíz del proyecto)
```bash
npm install
```

### Backend (carpeta server)
```bash
cd server
npm install
cd ..
```

---

## ⚙️ Paso 3: Configurar Variables de Entorno

### 3.1 Frontend

Crear los siguientes archivos en la raíz del proyecto:

#### `.env` (Base)
```env
# Supabase Configuration (Frontend - ANON KEY)
VITE_SUPABASE_URL=https://tu-supabase-url.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui

# Backend API URL (fallback)
VITE_API_URL=http://localhost:3001
```

#### `.env.development` (Para desarrollo local)
```env
# Supabase Configuration
VITE_SUPABASE_URL=https://tu-supabase-url.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui

# Backend API URL - Desarrollo local
VITE_API_URL=http://localhost:3001
```

#### `.env.production` (Para producción)
```env
# Supabase Configuration
VITE_SUPABASE_URL=https://tu-supabase-url.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui

# Backend API URL - Producción
VITE_API_URL=https://tu-backend-url.vercel.app
```

### 3.2 Backend

Crear el archivo `server/.env`:

```env
# Supabase Configuration (Backend - SERVICE ROLE KEY)
SUPABASE_URL=https://tu-supabase-url.supabase.co
SERVICE_ROLE_KEY=tu_service_role_key_aqui

# OpenAI Configuration
OPENAI_API_KEY=sk-tu-openai-api-key

# Server Port
PORT=3001

# PagoPlux Configuration (Opcional)
PAGOPLUX_USER=tu_usuario_pagoplux
PAGOPLUX_PASSWORD=tu_password_pagoplux
PAGOPLUX_URL_RETORNO=http://localhost:5173/checkout/success
```

> ⚠️ **IMPORTANTE**: Solicita las credenciales reales al administrador del proyecto.

---

## 🏃 Paso 4: Ejecutar el Proyecto

### Desarrollo Local

Abre **dos terminales**:

#### Terminal 1 - Backend
```bash
cd server
npm start
```
El servidor iniciará en `http://localhost:3001`

#### Terminal 2 - Frontend
```bash
npm run dev
```
La aplicación iniciará en `http://localhost:5173`

---

## 🏗️ Paso 5: Build para Producción

```bash
npm run build
```

Los archivos de producción se generarán en la carpeta `build/`

---

## 📁 Estructura del Proyecto

```
LandingPageContadores/
├── src/                    # Código fuente del frontend
│   ├── components/         # Componentes React
│   ├── contexts/           # Contextos globales
│   ├── lib/               # Librerías y utilidades
│   └── pages/             # Páginas de la app
├── server/                 # Backend Node.js/Express
│   ├── index.js           # Punto de entrada del servidor
│   └── package.json       # Dependencias del backend
├── public/                 # Archivos estáticos
├── package.json           # Dependencias del frontend
└── vite.config.ts         # Configuración de Vite
```

---

## 🔧 Scripts Disponibles

### Frontend
| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run preview` | Vista previa del build |

### Backend
| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor backend |

---

## 🌐 URLs del Proyecto

| Entorno | Frontend | Backend |
|---------|----------|---------|
| Desarrollo | http://localhost:5173 | http://localhost:3001 |
| Producción | https://tu-frontend.vercel.app | https://tu-backend.vercel.app |

---

## ❓ Solución de Problemas

### Error: "Cannot find module..."
```bash
# Limpiar e reinstalar dependencias
rm -rf node_modules
npm install
```

### Error: "VITE_* is undefined"
Verifica que los archivos `.env` existan y tengan los valores correctos.

### Error de CORS
Asegúrate de que el backend esté corriendo y la URL en `.env` sea correcta.

### Puerto en uso
```bash
# Windows - Matar proceso en puerto 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3001
kill -9 <PID>
```

---

## 👥 Contacto

Si tienes problemas con la instalación, contacta al equipo de desarrollo.

---

**Última actualización**: Diciembre 2024
