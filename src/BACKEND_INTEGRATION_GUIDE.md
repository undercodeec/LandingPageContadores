# 📘 Guía de Integración con Backend (Supabase)

## 🎯 Resumen

Este proyecto frontend está **100% listo** para conectarse con tu backend de Supabase. A continuación encontrarás toda la información necesaria para implementar las llamadas al API.

---

## 📦 Estructura de Datos - Objeto `changes`

El objeto `changes` del `TemplateEditorContext` contiene **TODOS** los cambios realizados por el usuario:

```typescript
interface TemplateChanges {
  // Textos editados - { id: contenido }
  texts: Record<string, string>;
  
  // Imágenes cambiadas - { id: { url, file? } }
  images: Record<string, { url: string; file?: File }>;
  
  // Tamaños de imágenes redimensionadas - { id: { width, height } }
  imageSizes: Record<string, { width: number; height: number }>;
  
  // Colores modificados - { id: color_hex }
  colors: Record<string, string>;
  
  // Estilos de texto - { id: { fontSize?, color?, fontWeight?, textAlign? } }
  textStyles: Record<string, {
    fontSize?: string;
    color?: string;
    fontWeight?: string;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
  }>;
  
  // Acciones de botones - { id: ButtonAction }
  buttonActions: Record<string, {
    type: 'phone' | 'whatsapp' | 'redirect';
    phoneNumber?: string;
    whatsappNumber?: string;
    whatsappMessage?: string;
    redirectUrl?: string;
  }>;
  
  // Widgets agregados
  widgets: Array<{
    id: string;
    type: 'text' | 'image' | 'video' | 'button';
    content: string;
    insertAfter: string; // ID del elemento después del cual se inserta
    url?: string; // Para imágenes y videos
    buttonColor?: string; // Para botones
    buttonAction?: ButtonAction;
  }>;
  
  // Secciones personalizadas creadas
  sections: Array<{
    id: string;
    layout: 'single' | 'two-columns' | 'three-columns' | 'two-one' | 'one-two';
    position: number;
  }>;
  
  // Servicios personalizados agregados
  customServices: Array<{
    id: string;
    name: string;
    description: string;
    imageUrl?: string;
    items: string[];
  }>;
  
  // Imágenes de servicios editadas
  serviceImages: Record<string, { url: string; file?: File }>;
  
  // Tamaños de imágenes de servicios
  serviceImageSizes: Record<string, { width: number; height: number }>;
  
  // IDs de secciones eliminadas
  deletedSections: string[];
  
  // IDs de elementos eliminados
  deletedElements: string[];
  
  // Orden de secciones de la plantilla principal
  sectionOrder: string[]; // Array de IDs ordenados
}
```

---

## 🔌 Endpoints del Backend a Implementar

### 1️⃣ **Guardar Cambios** (Botón "Guardar Cambios")

**Ubicación:** `EditorToolbar.tsx` → Botón "Guardar Cambios"

**Cuando se ejecuta:** Usuario presiona el botón "Guardar Cambios"

**Request:**
```typescript
POST /api/templates/save

Headers:
  Authorization: Bearer {access_token}
  Content-Type: application/json

Body:
{
  "templateId": "plantilla_uuid", // ID de la plantilla que está editando
  "userId": "usuario_uuid", // ID del usuario actual (desde Supabase Auth)
  "changes": { ...TemplateChanges }, // Todo el objeto changes completo
  "timestamp": "2024-12-23T10:30:00.000Z"
}
```

**Response esperada:**
```json
{
  "success": true,
  "message": "Cambios guardados exitosamente",
  "templateVersionId": "version_uuid", // ID de la versión guardada
  "savedAt": "2024-12-23T10:30:00.000Z"
}
```

**Qué hacer en el backend:**
1. Validar que el usuario tenga permisos para editar la plantilla
2. Guardar el objeto `changes` completo en la tabla `template_versions`
3. Actualizar el `updated_at` de la plantilla
4. Retornar confirmación

---

### 2️⃣ **Publicar Sitio** (Página `/publish-config`)

**Ubicación:** `PublishConfig.tsx` → Botón "Publicar Sitio Web"

**Cuando se ejecuta:** Usuario completa formulario de publicación y presiona "Publicar"

**Request:**
```typescript
POST /api/templates/publish

Headers:
  Authorization: Bearer {access_token}
  Content-Type: application/json

Body:
{
  "templateId": "plantilla_uuid",
  "userId": "usuario_uuid",
  "changes": { ...TemplateChanges }, // Todos los cambios aplicados
  "publishConfig": {
    "domainType": "subdomain" | "custom",
    "domain": "elnegocio.landingpage.ec", // Dominio final
    "customDomain": null | "midominio.com", // Solo si es custom
    "businessName": "El Negocio EC",
    "emails": [
      "info@elnegocio.landingpage.ec",
      "contacto@elnegocio.landingpage.ec"
    ],
    "timestamp": "2024-12-23T10:35:00.000Z"
  }
}
```

**Response esperada:**
```json
{
  "success": true,
  "message": "Sitio publicado exitosamente",
  "siteUrl": "https://elnegocio.landingpage.ec",
  "emailsCreated": [
    "info@elnegocio.landingpage.ec",
    "contacto@elnegocio.landingpage.ec"
  ],
  "deploymentId": "deploy_uuid",
  "publishedAt": "2024-12-23T10:35:00.000Z"
}
```

**Qué hacer en el backend:**
1. Validar disponibilidad del dominio
2. Generar HTML estático de la plantilla aplicando todos los `changes`
3. Desplegar el sitio (Netlify/Vercel/CloudFlare)
4. Configurar DNS para el dominio/subdominio
5. Crear los correos corporativos (si hay)
6. Guardar registro en tabla `published_sites`
7. Retornar URL del sitio publicado

---

## 🗄️ Estructura de Base de Datos Sugerida

### Tabla: `template_versions`
```sql
CREATE TABLE template_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID NOT NULL REFERENCES templates(id),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  changes JSONB NOT NULL, -- Aquí va todo el objeto TemplateChanges
  created_at TIMESTAMP DEFAULT NOW(),
  is_published BOOLEAN DEFAULT FALSE
);
```

### Tabla: `published_sites`
```sql
CREATE TABLE published_sites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_version_id UUID REFERENCES template_versions(id),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  domain_type VARCHAR(20) NOT NULL, -- 'subdomain' o 'custom'
  domain VARCHAR(255) NOT NULL UNIQUE,
  custom_domain VARCHAR(255),
  business_name VARCHAR(255) NOT NULL,
  emails TEXT[], -- Array de emails corporativos
  deployment_id VARCHAR(255), -- ID del deployment en Netlify/Vercel
  site_url TEXT NOT NULL,
  published_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE
);
```

---

## 🔐 Autenticación

El frontend ya maneja la autenticación con Supabase. Debes:

1. **Obtener el token de acceso:**
```typescript
const { data: { session } } = await supabase.auth.getSession();
const accessToken = session?.access_token;
```

2. **Enviarlo en los headers:**
```typescript
Authorization: Bearer {accessToken}
```

3. **En el backend, validar el token con Supabase:**
```typescript
const { data: { user } } = await supabase.auth.getUser(accessToken);
```

---

## 📍 Archivos Modificados (Frontend)

### Archivos creados:
- ✅ `/pages/PreviewTemplate.tsx` - Página de vista previa
- ✅ `/pages/PublishConfig.tsx` - Página de configuración de publicación
- ✅ `/BACKEND_INTEGRATION_GUIDE.md` - Esta guía

### Archivos modificados:
- ✅ `/App.tsx` - Agregadas rutas `/preview-template` y `/publish-config`
- ✅ `/components/editor/EditorToolbar.tsx` - Botón "Guardar" navega a preview
- ✅ `/contexts/TemplateEditorContext.tsx` - Preparado para llamadas al backend

---

## 🚀 Flujo Completo del Usuario

```mermaid
graph TD
    A[Usuario edita plantilla] --> B[Presiona Guardar Cambios]
    B --> C[POST /api/templates/save]
    C --> D[Navega a /preview-template]
    D --> E[Revisa plantilla completa]
    E --> F[Presiona Publicar Sitio]
    F --> G[Navega a /publish-config]
    G --> H[Completa formulario dominio + emails]
    H --> I[Presiona Publicar]
    I --> J[POST /api/templates/publish]
    J --> K[Sitio publicado en dominio elegido]
```

---

## 📝 Notas Importantes

1. **Multi-usuario:** El sistema ya registra `userId` en todos los cambios. El backend debe validar permisos.

2. **Archivos de imágenes:** Si el usuario sube imágenes, están en `changes.images[id].file`. Debes:
   - Subir el archivo a Supabase Storage
   - Actualizar la URL en el JSON antes de guardar

3. **Simultaneidad:** Implementa **Row Level Security (RLS)** en Supabase:
```sql
-- Solo el dueño puede editar su plantilla
CREATE POLICY "Users can edit own templates"
ON template_versions
FOR ALL
USING (auth.uid() = user_id);
```

4. **Dominio .landingpage.ec:** Debes configurar un wildcard DNS:
```
*.landingpage.ec → IP_de_tu_servidor
```

---

## ✅ Checklist de Implementación

### Backend:
- [ ] Crear tabla `template_versions`
- [ ] Crear tabla `published_sites`
- [ ] Implementar endpoint `POST /api/templates/save`
- [ ] Implementar endpoint `POST /api/templates/publish`
- [ ] Configurar Supabase Storage para imágenes
- [ ] Implementar generador de HTML estático
- [ ] Configurar deployment (Netlify/Vercel)
- [ ] Configurar DNS wildcard para subdominios
- [ ] Implementar creación de correos corporativos
- [ ] Configurar RLS en Supabase

### Frontend (Ya completado ✅):
- [x] Crear página de preview
- [x] Crear página de configuración de publicación
- [x] Modificar botón "Guardar Cambios"
- [x] Agregar rutas al router
- [x] Preparar estructura de datos para backend

---

## 🆘 Soporte

Si necesitas ayuda con la integración, los puntos críticos son:

1. **Subir imágenes a Supabase Storage** antes de guardar
2. **Generar HTML estático** aplicando todos los `changes`
3. **Configurar DNS** para subdominios automáticos
4. **Crear correos corporativos** (usar servicio como Zoho/Google Workspace)

---

**Fecha:** 23 de Diciembre, 2024
**Proyecto:** LandingPage.ec
**Progreso:** 95% Frontend completo | Backend pendiente
