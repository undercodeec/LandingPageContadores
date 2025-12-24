# 🔄 Flujo Completo del Sistema

## 📊 Diagrama de Flujo Visual

```
┌─────────────────────────────────────────────────────────────────┐
│                    1. EDICIÓN DE PLANTILLA                      │
│                   (TemplateEditorPage.tsx)                      │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Usuario edita:
                          │ • Textos
                          │ • Imágenes
                          │ • Colores
                          │ • Estilos
                          │ • Agrega widgets
                          │ • Crea secciones
                          │ • Reordena elementos
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│           EditorToolbar detecta cambios en tiempo real         │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Contador: "47 cambios totales"                         │  │
│  │  • 12 textos                                            │  │
│  │  • 5 imágenes                                           │  │
│  │  • 8 colores                                            │  │
│  │  • 3 secciones                                          │  │
│  │  etc...                                                 │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Usuario presiona
                          │ "Guardar Cambios"
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│               2. GUARDADO (EditorToolbar.tsx)                   │
│                                                                 │
│  function saveChanges() {                                      │
│    // TODO BACKEND:                                            │
│    POST /api/templates/save                                    │
│    Body: {                                                     │
│      templateId: "uuid",                                       │
│      userId: "uuid",                                           │
│      changes: { ...TemplateChanges }                           │
│    }                                                            │
│                                                                 │
│    // Después de éxito:                                        │
│    navigate('/preview-template')                               │
│  }                                                              │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Navegación automática
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│              3. VISTA PREVIA (PreviewTemplate.tsx)              │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  [← Volver al Editor]    47 cambios    [Publicar Sitio] │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                                                          │  │
│  │         PLANTILLA COMPLETA EN PANTALLA COMPLETA         │  │
│  │                                                          │  │
│  │  • Sin toolbar del editor                               │  │
│  │  • Todos los cambios aplicados                          │  │
│  │  • Usuario puede navegar libremente                     │  │
│  │                                                          │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  ¿Listo para publicar?   [Continuar a Publicación] →   │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Usuario presiona
                          │ "Publicar Sitio"
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│         4. CONFIGURACIÓN (PublishConfig.tsx)                    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  📝 Nombre de tu Negocio                                │  │
│  │  [El Contador EC                                      ] │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  🌐 Selecciona tu Dominio                               │  │
│  │                                                          │  │
│  │  ┌────────────────────┐  ┌────────────────────┐        │  │
│  │  │ ✓ Subdominio Gratis│  │ Dominio Personalizado│      │  │
│  │  │                    │  │                    │        │  │
│  │  │ elcontadorec.      │  │ [tudominio.com   ] │        │  │
│  │  │ landingpage.ec     │  │                    │        │  │
│  │  └────────────────────┘  └────────────────────┘        │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  ✅ Tu sitio estará en:                                 │  │
│  │  https://elcontadorec.landingpage.ec                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  📧 Correos Corporativos (Opcional)                     │  │
│  │                                                          │  │
│  │  📬 [info@elcontadorec.landingpage.ec           ]  ✓   │  │
│  │  📬 [contacto@elcontadorec.landingpage.ec       ]  ✓   │  │
│  │  📬 [ventas@elcontadorec.landingpage.ec         ]  ✓   │  │
│  │                                                          │  │
│  │  [+ Agregar otro correo]                                │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  [Cancelar]              [🌐 Publicar Sitio Web]        │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Usuario presiona
                          │ "Publicar Sitio Web"
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│               5. PUBLICACIÓN (Backend)                          │
│                                                                 │
│  POST /api/templates/publish                                   │
│                                                                 │
│  1️⃣ Validar disponibilidad del dominio                         │
│     ↓                                                           │
│  2️⃣ Generar HTML estático aplicando changes                    │
│     ↓                                                           │
│  3️⃣ Desplegar en Netlify/Vercel                                │
│     ↓                                                           │
│  4️⃣ Configurar DNS (subdomain.landingpage.ec)                  │
│     ↓                                                           │
│  5️⃣ Crear correos corporativos (Zoho/Google)                   │
│     ↓                                                           │
│  6️⃣ Guardar en tabla published_sites                           │
│     ↓                                                           │
│  7️⃣ Retornar URL del sitio publicado                           │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          │ Response:
                          │ {
                          │   success: true,
                          │   siteUrl: "https://elcontadorec.landingpage.ec",
                          │   emailsCreated: [...],
                          │   deploymentId: "deploy_abc123"
                          │ }
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                  6. SITIO PUBLICADO ✅                          │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  ✅ ¡Sitio publicado exitosamente!                      │  │
│  │                                                          │  │
│  │  🌐 Tu sitio está disponible en:                        │  │
│  │  https://elcontadorec.landingpage.ec                    │  │
│  │                                                          │  │
│  │  📧 Correos creados:                                    │  │
│  │  • info@elcontadorec.landingpage.ec                     │  │
│  │  • contacto@elcontadorec.landingpage.ec                 │  │
│  │  • ventas@elcontadorec.landingpage.ec                   │  │
│  │                                                          │  │
│  │  [Ver mi sitio]  [Volver al Dashboard]                  │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Flujo de Datos - Backend

### 1. Estructura en Supabase

```
┌─────────────────────────────────────────────────────────────┐
│                    SUPABASE DATABASE                        │
│                                                             │
│  ┌──────────────┐       ┌──────────────┐                  │
│  │  auth.users  │       │  templates   │                  │
│  │              │       │              │                  │
│  │  • id (UUID) │───┐   │  • id        │                  │
│  │  • email     │   │   │  • user_id ──┼──┐               │
│  │  • ...       │   │   │  • name      │  │               │
│  └──────────────┘   │   │  • type      │  │               │
│                     │   │  • ...       │  │               │
│                     │   └──────────────┘  │               │
│                     │                     │               │
│                     │   ┌──────────────┐  │               │
│                     │   │template_     │  │               │
│                     │   │ versions     │  │               │
│                     │   │              │  │               │
│                     └───┼─ user_id     │  │               │
│                         │  template_id ◄──┘               │
│                         │  changes (JSONB)                │
│                         │  is_published                   │
│                         │  created_at                     │
│                         └──────────────┘                  │
│                                 │                          │
│                                 │                          │
│                         ┌───────▼──────┐                  │
│                         │ published_   │                  │
│                         │  sites       │                  │
│                         │              │                  │
│                         │  • id        │                  │
│                         │  • user_id   │                  │
│                         │  • domain    │                  │
│                         │  • emails[]  │                  │
│                         │  • site_url  │                  │
│                         └──────────────┘                  │
└─────────────────────────────────────────────────────────────┘
```

### 2. Flujo de Storage (Imágenes)

```
┌─────────────────────────────────────────────────────────────┐
│               SUPABASE STORAGE BUCKETS                      │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  template-images/                                     │ │
│  │                                                       │ │
│  │  ├── user_abc123/                                    │ │
│  │  │   ├── 1703345678901_logo.jpg                      │ │
│  │  │   ├── 1703345678902_hero-bg.jpg                   │ │
│  │  │   └── 1703345678903_service.jpg                   │ │
│  │  │                                                    │ │
│  │  ├── user_def456/                                    │ │
│  │  │   ├── 1703345678904_logo.jpg                      │ │
│  │  │   └── 1703345678905_team.jpg                      │ │
│  │  │                                                    │ │
│  │  └── ...                                             │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  • Public bucket (accesible por URL)                       │
│  • Organizado por user_id                                  │
│  • Nombres únicos con timestamp                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 🌐 Flujo de Deployment

### Opción 1: Netlify

```
Frontend                    Backend                  Netlify
   │                           │                        │
   │  POST /publish           │                        │
   ├─────────────────────────►│                        │
   │                           │                        │
   │                           │ 1. Generar HTML       │
   │                           ├──────────┐            │
   │                           │          │            │
   │                           │◄─────────┘            │
   │                           │                        │
   │                           │ 2. Deploy to Netlify  │
   │                           ├──────────────────────►│
   │                           │                        │
   │                           │ 3. Configure DNS      │
   │                           ├──────────────────────►│
   │                           │                        │
   │                           │◄──────────────────────┤
   │                           │  deploymentId         │
   │                           │                        │
   │◄─────────────────────────┤                        │
   │  { siteUrl, ... }        │                        │
   │                           │                        │
```

### Opción 2: Vercel

```
Frontend                    Backend                  Vercel
   │                           │                        │
   │  POST /publish           │                        │
   ├─────────────────────────►│                        │
   │                           │                        │
   │                           │ 1. Generar HTML       │
   │                           │ 2. Crear proyecto     │
   │                           ├──────────────────────►│
   │                           │                        │
   │                           │◄──────────────────────┤
   │                           │  projectId            │
   │                           │                        │
   │◄─────────────────────────┤                        │
   │  { siteUrl, ... }        │                        │
   │                           │                        │
```

---

## 🎯 Puntos Críticos a Implementar

### En el Backend:

1. **Generador de HTML Estático**
   - Tomar el template base (ModernMinimalistEditable)
   - Aplicar TODOS los changes del objeto JSON
   - Generar HTML final con Tailwind inline

2. **Sistema de Deployment**
   - Integración con Netlify API o Vercel API
   - Configuración automática de dominios
   - Manejo de errores y rollback

3. **Configuración DNS**
   - Wildcard DNS para subdominios: `*.landingpage.ec`
   - Manejo de dominios personalizados
   - Certificados SSL automáticos

4. **Correos Corporativos**
   - Integración con Zoho Mail API
   - O Google Workspace API
   - Creación automática de cuentas

---

## 📁 Estructura de Archivos Frontend Creados

```
/
├── App.tsx (modificado)
│   └── Agregadas rutas: /preview-template, /publish-config
│
├── pages/
│   ├── PreviewTemplate.tsx ✅ NUEVO
│   └── PublishConfig.tsx ✅ NUEVO
│
├── components/
│   └── editor/
│       └── EditorToolbar.tsx (modificado)
│           └── Botón navega a preview
│
├── contexts/
│   └── TemplateEditorContext.tsx (modificado)
│       └── Preparado para llamadas backend
│
└── docs/
    ├── BACKEND_INTEGRATION_GUIDE.md ✅ NUEVO
    ├── BACKEND_CODE_EXAMPLES.md ✅ NUEVO
    ├── EXAMPLE_CHANGES_DATA.json ✅ NUEVO
    └── FLUJO_COMPLETO.md ✅ NUEVO (este archivo)
```

---

**Fecha:** 23 de Diciembre, 2024  
**Proyecto:** LandingPage.ec  
**Estado:** Frontend 100% completo ✅  
**Pendiente:** Implementación backend
