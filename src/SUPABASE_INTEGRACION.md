# 🚀 Integración de Supabase - LandingPage.ec

## ✅ Estado de Integración: COMPLETADO

La integración de Supabase ha sido implementada exitosamente en tu aplicación LandingPage.ec. A continuación, los detalles completos:

---

## 📁 Estructura de Archivos Creados

### 1. Cliente de Supabase (`/lib/supabase/`)

```
/lib/supabase/
├── client.ts          # Cliente de Supabase configurado
├── types.ts           # Tipos TypeScript para la base de datos
├── auth.ts            # Funciones de autenticación
├── database.ts        # Funciones CRUD para la base de datos
├── hooks.ts           # Hooks personalizados de React
└── index.ts           # Punto de entrada único
```

### 2. Schema SQL (`/supabase/schema.sql`)

Script SQL completo con:
- ✅ Definición de todas las tablas
- ✅ Índices optimizados
- ✅ Triggers automáticos
- ✅ Row Level Security (RLS)
- ✅ Funciones útiles
- ✅ Datos iniciales (plantillas)

---

## 🗄️ Estructura de la Base de Datos

### Tablas Principales

#### 1. **profiles**
Almacena información de los usuarios
```sql
- id (UUID) - PK, referencia a auth.users
- email (TEXT)
- full_name (TEXT)
- business_name (TEXT)
- avatar_url (TEXT, nullable)
- phone (TEXT, nullable)
- created_at, updated_at
```

#### 2. **templates**
Plantillas disponibles para crear sitios
```sql
- id (UUID) - PK
- name (TEXT)
- description (TEXT)
- category (TEXT)
- price_tier ('basic' | 'premium' | 'custom')
- preview_url, thumbnail_url (TEXT, nullable)
- features (JSONB)
- is_active (BOOLEAN)
- created_at, updated_at
```

#### 3. **sites**
Sitios web creados por los usuarios
```sql
- id (UUID) - PK
- user_id (UUID) - FK a profiles
- name (TEXT)
- template_id (UUID) - FK a templates
- domain (TEXT, único)
- custom_domain (TEXT, único, nullable)
- status ('draft' | 'published' | 'archived')
- seo_title, seo_description (TEXT, nullable)
- content (JSONB) - Contenido del sitio
- settings (JSONB) - Configuraciones
- created_at, updated_at, published_at
```

#### 4. **subscriptions**
Suscripciones y pagos (integración con Stripe)
```sql
- id (UUID) - PK
- user_id (UUID) - FK a profiles
- plan ('basic' | 'premium' | 'custom')
- status ('active' | 'cancelled' | 'expired')
- stripe_subscription_id (TEXT, único)
- stripe_customer_id (TEXT)
- current_period_start, current_period_end
- cancel_at_period_end (BOOLEAN)
- created_at, updated_at
```

#### 5. **analytics**
Datos de analítica para cada sitio
```sql
- id (UUID) - PK
- site_id (UUID) - FK a sites
- date (DATE)
- page_views (INTEGER)
- unique_visitors (INTEGER)
- bounce_rate (DECIMAL)
- avg_session_duration (INTEGER)
- conversions (INTEGER)
- created_at
```

---

## 🔐 Seguridad Implementada

### Row Level Security (RLS)

Todas las tablas tienen RLS habilitado con políticas específicas:

**Profiles:**
- ✅ Los usuarios solo pueden ver y editar su propio perfil

**Sites:**
- ✅ Los usuarios solo pueden ver, crear, editar y eliminar sus propios sitios

**Templates:**
- ✅ Todos pueden ver plantillas activas (solo lectura)

**Subscriptions:**
- ✅ Los usuarios solo pueden ver y gestionar sus propias suscripciones

**Analytics:**
- ✅ Los usuarios solo pueden ver analíticas de sus propios sitios

---

## 🔧 Funciones Implementadas

### Autenticación (`/lib/supabase/auth.ts`)

```typescript
signUp(data)              // Registrar nuevo usuario
signIn(credentials)       // Iniciar sesión
signOut()                 // Cerrar sesión
getCurrentSession()       // Obtener sesión actual
getCurrentUser()          // Obtener usuario actual
resetPassword(data)       // Solicitar recuperación de contraseña
updatePassword(data)      // Actualizar contraseña
updateEmail(newEmail)     // Actualizar email
onAuthStateChange(callback) // Escuchar cambios de autenticación
```

### Base de Datos (`/lib/supabase/database.ts`)

**Profiles:**
```typescript
getProfile(userId)
updateProfile(userId, updates)
```

**Sites:**
```typescript
getUserSites(userId)      // Obtener todos los sitios del usuario
getSite(siteId)          // Obtener un sitio específico
createSite(siteData)     // Crear nuevo sitio
updateSite(siteId, updates) // Actualizar sitio
deleteSite(siteId)       // Eliminar sitio
publishSite(siteId)      // Publicar sitio
unpublishSite(siteId)    // Despublicar sitio
```

**Templates:**
```typescript
getAllTemplates()
getTemplatesByCategory(category)
getTemplate(templateId)
```

**Subscriptions:**
```typescript
getUserSubscription(userId)
createSubscription(data)
updateSubscription(id, updates)
cancelSubscription(id)
```

**Analytics:**
```typescript
getSiteAnalytics(siteId, days)
createAnalyticsEntry(data)
getTotalAnalytics(siteId)
```

### Hooks Personalizados (`/lib/supabase/hooks.ts`)

```typescript
useUserSites(userId)       // Hook para sitios del usuario (con realtime)
useSite(siteId)           // Hook para un sitio específico (con realtime)
useTemplates()            // Hook para todas las plantillas
useSubscription(userId)    // Hook para suscripción (con realtime)
useSiteAnalytics(siteId, days) // Hook para analíticas
useAuthListener(callback)  // Hook para escuchar cambios de auth
```

Todos los hooks incluyen:
- ✅ Estado de carga (`loading`)
- ✅ Manejo de errores (`error`)
- ✅ Función para refrescar datos (`refetch`)
- ✅ Actualizaciones en tiempo real (Realtime subscriptions)

---

## 🔄 Context Actualizado

El `AuthContext` ha sido completamente actualizado para usar Supabase:

- ✅ Autenticación real con Supabase Auth
- ✅ Persistencia de sesión automática
- ✅ Sincronización con la tabla `profiles`
- ✅ Listeners en tiempo real para cambios de autenticación
- ✅ Manejo de errores mejorado
- ✅ Mensajes de error traducidos al español

---

## 📋 Pasos para Configurar la Base de Datos

### 1. Ejecutar el Schema SQL

Ve al **SQL Editor** en tu dashboard de Supabase y ejecuta el archivo `/supabase/schema.sql`:

```
1. Abre tu dashboard de Supabase
2. Ve a SQL Editor
3. Copia y pega todo el contenido de /supabase/schema.sql
4. Ejecuta el script
```

Esto creará:
- ✅ Todas las tablas con sus relaciones
- ✅ Índices para optimizar consultas
- ✅ Triggers automáticos (updated_at, crear perfil al registrarse)
- ✅ Políticas de seguridad (RLS)
- ✅ Funciones útiles
- ✅ Plantillas iniciales (4 plantillas predefinidas)

### 2. Verificar las Tablas

En el **Table Editor** deberías ver:
- ✅ profiles
- ✅ sites
- ✅ templates (con 4 registros iniciales)
- ✅ subscriptions
- ✅ analytics

### 3. Configurar Storage (Opcional)

Si necesitas almacenar imágenes o archivos:

```sql
-- Crear bucket para avatares
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true);

-- Crear bucket para assets de sitios
INSERT INTO storage.buckets (id, name, public)
VALUES ('site-assets', 'site-assets', true);

-- Políticas para avatares
CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Avatars are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');
```

---

## 🎯 Cómo Usar en Tu Código

### Ejemplo 1: Usar el Hook de Autenticación

```tsx
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, profile, isAuthenticated, login, logout } = useAuth();
  
  // user contiene datos básicos de auth
  // profile contiene datos completos de la tabla profiles
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Hola {profile?.full_name}</p>
      ) : (
        <button onClick={() => login('email@example.com', 'password')}>
          Iniciar Sesión
        </button>
      )}
    </div>
  );
}
```

### Ejemplo 2: Obtener Sitios del Usuario

```tsx
import { useUserSites } from '@/lib/supabase/hooks';
import { useAuth } from '@/contexts/AuthContext';

function MySitesComponent() {
  const { user } = useAuth();
  const { sites, loading, error, refetch } = useUserSites(user?.id);
  
  if (loading) return <div>Cargando sitios...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h2>Mis Sitios ({sites.length})</h2>
      {sites.map(site => (
        <div key={site.id}>
          <h3>{site.name}</h3>
          <p>Estado: {site.status}</p>
          <p>Dominio: {site.domain}</p>
        </div>
      ))}
      <button onClick={refetch}>Refrescar</button>
    </div>
  );
}
```

### Ejemplo 3: Crear un Nuevo Sitio

```tsx
import { createSite } from '@/lib/supabase/database';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

function CreateSiteButton() {
  const { user } = useAuth();
  
  const handleCreateSite = async () => {
    const result = await createSite({
      user_id: user!.id,
      name: 'Mi Sitio Contador',
      template_id: 'uuid-de-la-plantilla',
      status: 'draft',
      content: {},
      settings: {},
    });
    
    if (result.success) {
      toast.success('Sitio creado exitosamente');
      console.log('Nuevo sitio:', result.data);
    } else {
      toast.error(result.error);
    }
  };
  
  return (
    <button onClick={handleCreateSite}>
      Crear Nuevo Sitio
    </button>
  );
}
```

### Ejemplo 4: Actualizar Perfil de Usuario

```tsx
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

function ProfileSettings() {
  const { user, updateUser } = useAuth();
  
  const handleUpdate = async () => {
    try {
      await updateUser({
        fullName: 'Nuevo Nombre',
        businessName: 'Nueva Empresa',
      });
      toast.success('Perfil actualizado');
    } catch (error) {
      toast.error('Error al actualizar perfil');
    }
  };
  
  return (
    <button onClick={handleUpdate}>
      Actualizar Perfil
    </button>
  );
}
```

---

## 🌐 Actualizaciones en Tiempo Real

Todos los hooks principales incluyen suscripciones en tiempo real:

- **useUserSites**: Se actualiza automáticamente cuando se crea, edita o elimina un sitio
- **useSite**: Se actualiza cuando el sitio cambia
- **useSubscription**: Se actualiza cuando cambia la suscripción

Esto significa que si un usuario tiene la aplicación abierta en múltiples pestañas, los cambios se reflejan automáticamente en todas.

---

## 🔍 Funciones SQL Útiles

### 1. Obtener Estadísticas del Usuario

```sql
SELECT * FROM get_user_stats('user-uuid-here');
```

Retorna:
```json
{
  "total_sites": 5,
  "published_sites": 3,
  "draft_sites": 2,
  "has_active_subscription": true
}
```

### 2. Generar Dominio Único

```sql
SELECT generate_unique_domain('Contabilidad Perez');
-- Retorna: 'contabilidad-perez.landingpage.ec'
```

---

## 🚨 Consideraciones Importantes

### 1. Email Confirmation

Por defecto, Supabase requiere confirmación de email. Para desarrollo, puedes desactivarlo:

```
Dashboard > Authentication > Settings > Enable email confirmations: OFF
```

### 2. Plantillas Iniciales

El schema incluye 4 plantillas predefinidas:
- ✅ Plantilla Básica
- ✅ Plantilla Premium
- ✅ Plantilla Auditoría
- ✅ Plantilla Custom

### 3. Dominios Automáticos

Cada sitio puede tener:
- `domain`: Subdominio automático (ej: `contador-abc.landingpage.ec`)
- `custom_domain`: Dominio personalizado del cliente

### 4. Contenido Flexible

Los campos `content` y `settings` en la tabla `sites` son JSONB, permitiendo almacenar cualquier estructura de datos personalizada según la plantilla.

---

## 📊 Próximos Pasos Sugeridos

1. **Ejecutar el schema SQL** en tu instancia de Supabase
2. **Probar el registro e inicio de sesión** con el nuevo sistema
3. **Verificar que las plantillas** aparezcan correctamente
4. **Implementar la creación de sitios** usando las funciones de database.ts
5. **Configurar webhooks de Stripe** para sincronizar suscripciones
6. **Implementar el tracking de analytics** en los sitios publicados

---

## 🆘 Solución de Problemas

### Error: "relation does not exist"
- Asegúrate de haber ejecutado el schema SQL completo
- Verifica que estés en el esquema `public`

### Error de autenticación
- Verifica las credenciales de Supabase en `/lib/supabase/client.ts`
- Revisa las políticas RLS en el dashboard de Supabase

### Los datos no se actualizan en tiempo real
- Verifica que Realtime esté habilitado en tu instancia de Supabase
- Ve a Database > Replication y activa las tablas necesarias

---

## ✨ Características Implementadas

✅ Autenticación completa con Supabase Auth  
✅ Gestión de perfiles de usuario  
✅ CRUD completo para sitios web  
✅ Sistema de plantillas  
✅ Gestión de suscripciones  
✅ Analytics por sitio  
✅ Row Level Security (RLS)  
✅ Actualizaciones en tiempo real  
✅ Hooks personalizados de React  
✅ Triggers automáticos  
✅ Funciones SQL útiles  
✅ Tipos TypeScript completos  
✅ Manejo de errores robusto  
✅ Mensajes en español  

---

**¡Tu aplicación LandingPage.ec ahora está completamente integrada con Supabase! 🎉**
