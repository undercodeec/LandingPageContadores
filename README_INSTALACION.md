# 🚀 LandingPage.ec - Guía de Instalación

## 📋 Requisitos Previos

- **Node.js** v18+ → [Descargar](https://nodejs.org/)
- **npm** v9+
- **Git** → [Descargar](https://git-scm.com/)

---

## 📥 Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/NexussHQ/LandingPageContadores.git
cd LandingPageContadores
```

---

## 📦 Paso 2: Instalar Dependencias

### Frontend
```bash
npm install
```

### Backend
```bash
cd server
npm install
cd ..
```

---

## ⚙️ Paso 3: Configurar Variables de Entorno

### Frontend (raíz del proyecto)

#### `.env.development`
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key
VITE_API_URL=http://localhost:3001
```

#### `.env.production`
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key
VITE_API_URL=https://tu-backend.vercel.app
```

### Backend (`server/.env`)
```env
SUPABASE_URL=https://tu-proyecto.supabase.co
SERVICE_ROLE_KEY=tu_service_role_key
OPENAI_API_KEY=sk-tu-openai-key
PORT=3001
```

---

## 🏃 Paso 4: Ejecutar

### Terminal 1 - Backend
```bash
cd server && npm start
```

### Terminal 2 - Frontend
```bash
npm run dev
```

---

## 📁 Estructura del Proyecto

```
LandingPageContadores/
│
├── 📂 src/                          # FRONTEND (React + TypeScript)
│   ├── 📂 components/               # Componentes de la aplicación
│   │   ├── 📂 dashboard/            # Páginas del dashboard de usuario
│   │   ├── 📂 editor/               # Editor visual tipo Elementor
│   │   │   ├── EditorToolbar.tsx    # Barra de herramientas del editor
│   │   │   ├── EditableText.tsx     # Componente de texto editable
│   │   │   ├── EditableImage.tsx    # Componente de imagen editable
│   │   │   ├── WidgetPanel.tsx      # Panel de widgets arrastrables
│   │   │   └── ...
│   │   ├── 📂 templates/            # Plantillas editables (5 disponibles)
│   │   │   ├── ModernMinimalistEditable.tsx
│   │   │   ├── CorporateEliteEditable.tsx
│   │   │   ├── ExecutiveProEditable.tsx
│   │   │   ├── ProfessionalClassicEditable.tsx
│   │   │   └── TrustBuilderEditable.tsx
│   │   ├── 📂 checkout/             # Flujo de pagos
│   │   └── 📂 ui/                   # Componentes shadcn/ui
│   │
│   ├── 📂 contexts/                 # Contextos de React
│   │   ├── AuthContext.tsx          # Autenticación global
│   │   ├── TemplateEditorContext.tsx # Estado del editor ⭐
│   │   └── ChatWidgetContext.tsx    # Estado del chat IA
│   │
│   ├── 📂 lib/                      # Librerías y utilidades
│   │   ├── 📂 supabase/             # Cliente y funciones de Supabase
│   │   └── 📂 openai/               # Integración con OpenAI
│   │
│   ├── 📂 services/                 # Servicios de la aplicación
│   │   └── paymentService.ts        # Lógica de pagos
│   │
│   ├── 📂 supabase/                 # Scripts SQL
│   │   └── schema.sql               # Esquema completo de BD
│   │
│   └── App.tsx                      # Punto de entrada
│
├── 📂 server/                       # BACKEND (Node.js + Express)
│   ├── index.js                     # Servidor principal
│   ├── buildEndpoints.js            # Endpoints de generación de builds
│   ├── 📂 renderer/                 # Motor de renderizado HTML estático
│   │   ├── index.js                 # Función generateStaticHTML()
│   │   └── 📂 templates/            # Plantillas estáticas (JSX sin hooks)
│   │       ├── ModernMinimalistStatic.js
│   │       ├── CorporateEliteStatic.js
│   │       ├── ExecutiveProStatic.js
│   │       ├── ProfessionalClassicStatic.js
│   │       └── TrustBuilderStatic.js
│   └── package.json
│
├── 📂 public/                       # Archivos estáticos
├── .gitignore
├── package.json                     # Dependencias frontend
├── vite.config.ts                   # Configuración de Vite
└── README_INSTALACION.md            # Este archivo
```

---

## 🔌 API Endpoints del Backend

### Autenticación
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/register` | Registro de usuarios |

### Chat IA
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/chat` | Enviar mensaje al chatbot |
| POST | `/api/chat/reset` | Resetear conversación |

### Sitios y Builds
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/sites/save-content` | Guardar cambios del editor |
| GET | `/api/sites/:id/content` | Obtener contenido guardado |
| POST | `/api/sites/:id/generate-build` | Generar HTML estático |
| GET | `/api/sites/:id/download-zip` | Descargar build como ZIP |
| GET | `/api/sites/:id/preview-html` | Preview del HTML generado |

### Pagos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/payments/register` | Registrar pago |
| POST | `/api/payments/pagoplux/webhook` | Webhook de PagoPlux |

---

## 🗄️ Arquitectura de Base de Datos

### Diagrama Entidad-Relación

```mermaid
erDiagram
    AUTH_USERS ||--o| PROFILES : "has"
    PROFILES ||--o{ SITES : "owns"
    PROFILES ||--o{ SUBSCRIPTIONS : "has"
    PROFILES ||--o{ TEMPLATE_VERSIONS : "creates"
    PROFILES ||--o{ PUBLISHED_SITES : "publishes"
    PROFILES ||--o{ PAYMENTS : "makes"
    TEMPLATES ||--o{ SITES : "uses"
    SITES ||--o{ ANALYTICS : "tracks"

    PROFILES {
        uuid id PK
        text email UK
        text full_name
        text business_name
        text avatar_url
        text phone
        timestamptz created_at
        timestamptz updated_at
    }

    TEMPLATES {
        uuid id PK
        text name
        text slug UK
        text description
        text category
        text price_tier
        jsonb features
        boolean is_active
    }

    SITES {
        uuid id PK
        uuid user_id FK
        uuid template_id FK
        text name
        text domain UK
        text custom_domain UK
        text status
        jsonb content
        text build_url
        timestamptz build_generated_at
        text payment_status
        timestamptz published_at
    }

    SUBSCRIPTIONS {
        uuid id PK
        uuid user_id FK
        text plan
        text status
        text stripe_subscription_id
        timestamptz current_period_start
        timestamptz current_period_end
    }

    PAYMENTS {
        uuid id PK
        uuid user_id FK
        uuid site_id FK
        decimal amount
        text payment_method
        text status
        jsonb metadata
    }

    ANALYTICS {
        uuid id PK
        uuid site_id FK
        date date
        integer page_views
        integer unique_visitors
        decimal bounce_rate
    }
```

### Descripción de Tablas

| Tabla | Propósito | Campos Clave |
|-------|-----------|--------------|
| **profiles** | Datos de usuario vinculados a auth.users | `email`, `full_name`, `business_name` |
| **templates** | Plantillas disponibles para sitios | `slug`, `category`, `price_tier` |
| **sites** | Sitios creados por usuarios | `content` (JSONB), `build_url`, `status` |
| **subscriptions** | Suscripciones activas | `plan`, `status`, `stripe_subscription_id` |
| **payments** | Historial de pagos | `amount`, `payment_method`, `status` |
| **analytics** | Métricas de visitas | `page_views`, `unique_visitors` |

### Campo `sites.content` (JSONB)

Almacena todos los cambios del editor visual:

```json
{
  "texts": {
    "hero-title": "Mi Título Personalizado",
    "hero-subtitle": "Subtítulo editado"
  },
  "images": {
    "hero-image": "https://storage.supabase.co/..."
  },
  "colors": {
    "hero-bg": "#1e3a5f"
  },
  "customServices": [
    {
      "title": "Contabilidad",
      "description": "Servicios contables..."
    }
  ],
  "socialNetworks": [...],
  "deletedSections": ["faq-section"],
  "sectionOrder": ["hero", "services", "contact"]
}
```

### Row Level Security (RLS)

Todas las tablas tienen RLS habilitado:
- ✅ Usuarios solo ven sus propios datos
- ✅ El backend usa `SERVICE_ROLE_KEY` para bypass

---

## 🛠️ Stack Tecnológico

| Capa | Tecnologías |
|------|-------------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| **Backend** | Node.js, Express |
| **Base de Datos** | PostgreSQL (Supabase) |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage |
| **IA** | OpenAI GPT-4o-mini |
| **Pagos** | Stripe, PagoPlux |

---

## 📊 Flujo de Generación de Builds

```
1. Usuario edita plantilla en el editor
           ↓
2. Cambios se guardan en sites.content (JSONB)
           ↓
3. Usuario completa pago
           ↓
4. POST /api/sites/:id/generate-build
           ↓
5. Backend renderiza plantilla estática (SSR)
           ↓
6. ZIP se sube a Supabase Storage
           ↓
7. URL se guarda en sites.build_url
           ↓
8. N8N descarga y despliega en VPS (futuro)
```

---

## ❓ Solución de Problemas

| Error | Solución |
|-------|----------|
| `Cannot find module...` | `rm -rf node_modules && npm install` |
| `VITE_* is undefined` | Verificar archivos `.env` |
| Error de CORS | Verificar que el backend esté corriendo |
| Puerto en uso | `netstat -ano \| findstr :3001` + `taskkill /PID <PID> /F` |

---

**Última actualización**: Diciembre 2024
