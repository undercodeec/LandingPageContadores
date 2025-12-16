# 🚀 Cómo Usar Supabase en LandingPage.ec

## ✅ Integración Completada

La integración de Supabase está 100% lista y funcionando. Este documento te guía paso a paso para probar y usar tu nueva base de datos.

---

## 📋 Paso 1: Configurar la Base de Datos

### 1.1 Ejecutar el Schema SQL

1. Ve a tu dashboard de Supabase: https://supabase-accountants-landing.bnex.cloud
2. Navega a **SQL Editor** en el menú lateral
3. Abre el archivo `/supabase/schema.sql` de este proyecto
4. Copia TODO el contenido del archivo
5. Pégalo en el SQL Editor
6. Haz clic en **RUN** (o presiona Ctrl/Cmd + Enter)

✅ Esto creará:
- Todas las tablas (profiles, sites, templates, subscriptions, analytics)
- Índices para optimizar consultas
- Triggers automáticos
- Políticas de seguridad (RLS)
- Funciones útiles
- 4 plantillas predefinidas

### 1.2 Verificar las Tablas

1. Ve a **Table Editor** en el menú lateral
2. Deberías ver estas tablas:
   - ✅ profiles
   - ✅ sites
   - ✅ templates (con 4 registros)
   - ✅ subscriptions
   - ✅ analytics

### 1.3 Crear Usuario Demo (Opcional)

Para probar el acceso demo, crea un usuario manualmente:

1. Ve a **Authentication > Users** en Supabase
2. Clic en **Add user**
3. Usar estos datos:
   - Email: `demo@landingpage.ec`
   - Password: `demo123456`
   - Auto Confirm User: ✅ (activar)

---

## 🎯 Paso 2: Probar la Aplicación

### 2.1 Registro de Nuevo Usuario

1. Abre tu aplicación en el navegador
2. Ve a la página de **Registro** (`/register`)
3. Completa el formulario:
   ```
   Nombre completo: Juan Pérez
   Nombre del negocio: Contabilidad Pérez
   Email: juan@example.com
   Contraseña: Test1234 (mínimo 6 caracteres)
   ```
4. Acepta términos y haz clic en **Crear Cuenta**

✅ **Qué sucede:**
- Se crea un usuario en Supabase Auth
- Se crea automáticamente un perfil en la tabla `profiles`
- Se inicia sesión automáticamente
- Se redirige al dashboard

### 2.2 Inicio de Sesión

1. Ve a la página de **Login** (`/login`)
2. Ingresa tus credenciales
3. Haz clic en **Iniciar Sesión**

**O usa el Acceso Demo:**
- Haz clic en el botón **Acceso Demo (Desarrollo)**
- Se iniciará sesión automáticamente con el usuario demo

### 2.3 Recuperación de Contraseña

1. En la página de login, haz clic en **¿Olvidaste tu contraseña?**
2. Ingresa tu email
3. Revisa tu correo (verifica spam)
4. Haz clic en el enlace del correo
5. Crea una nueva contraseña

---

## 🛠️ Paso 3: Usar las Funciones de la Base de Datos

### 3.1 Ver Perfil del Usuario

```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, profile } = useAuth();
  
  return (
    <div>
      <h1>Hola {profile?.full_name}</h1>
      <p>Empresa: {profile?.business_name}</p>
      <img src={profile?.avatar_url} alt="Avatar" />
    </div>
  );
}
```

### 3.2 Actualizar Perfil

```typescript
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

function EditProfile() {
  const { updateUser } = useAuth();
  
  const handleUpdate = async () => {
    try {
      await updateUser({
        fullName: 'Nuevo Nombre',
        businessName: 'Nueva Empresa',
      });
      toast.success('Perfil actualizado');
    } catch (error) {
      toast.error('Error al actualizar');
    }
  };
  
  return <button onClick={handleUpdate}>Actualizar</button>;
}
```

### 3.3 Obtener Sitios del Usuario

```typescript
import { useUserSites } from '@/lib/supabase/hooks';
import { useAuth } from '@/contexts/AuthContext';

function MySites() {
  const { user } = useAuth();
  const { sites, loading, error } = useUserSites(user?.id);
  
  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      {sites.map(site => (
        <div key={site.id}>
          <h3>{site.name}</h3>
          <p>Estado: {site.status}</p>
        </div>
      ))}
    </div>
  );
}
```

### 3.4 Crear un Nuevo Sitio

```typescript
import { createSite } from '@/lib/supabase/database';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

function CreateSiteButton() {
  const { user } = useAuth();
  
  const handleCreate = async () => {
    const result = await createSite({
      user_id: user!.id,
      name: 'Mi Sitio Contador',
      template_id: 'uuid-de-plantilla', // Obtener de useTemplates()
      status: 'draft',
      content: {
        sections: [],
        colors: {},
      },
      settings: {
        seo: {},
      },
    });
    
    if (result.success) {
      toast.success('Sitio creado');
      console.log('Nuevo sitio:', result.data);
    } else {
      toast.error(result.error);
    }
  };
  
  return <button onClick={handleCreate}>Crear Sitio</button>;
}
```

### 3.5 Obtener Plantillas Disponibles

```typescript
import { useTemplates } from '@/lib/supabase/hooks';

function TemplatesGallery() {
  const { templates, loading, error } = useTemplates();
  
  if (loading) return <div>Cargando plantillas...</div>;
  
  return (
    <div className="grid grid-cols-3 gap-4">
      {templates.map(template => (
        <div key={template.id}>
          <h3>{template.name}</h3>
          <p>{template.description}</p>
          <span>{template.price_tier}</span>
        </div>
      ))}
    </div>
  );
}
```

---

## 🔄 Paso 4: Actualizaciones en Tiempo Real

Los hooks ya incluyen suscripciones en tiempo real. Ejemplo:

```typescript
// Este componente se actualiza automáticamente cuando cambian los sitios
function LiveSitesList() {
  const { user } = useAuth();
  const { sites, loading } = useUserSites(user?.id);
  
  // Si creas un sitio en otra pestaña, se actualizará aquí automáticamente
  return (
    <div>
      {sites.map(site => (
        <div key={site.id}>{site.name}</div>
      ))}
    </div>
  );
}
```

---

## 🔐 Paso 5: Configuración de Seguridad (Producción)

### 5.1 Configurar Email Confirmation

Por defecto, Supabase requiere confirmación de email:

**Para desarrollo (desactivar):**
1. Ve a **Authentication > Settings**
2. Busca **Enable email confirmations**
3. Desactívalo

**Para producción (activar):**
1. Mantén **Enable email confirmations** activado
2. Configura tu proveedor de email (SMTP)
3. Personaliza las plantillas de email

### 5.2 Configurar Políticas de Contraseña

1. Ve a **Authentication > Settings**
2. Configura:
   - Minimum password length: 8
   - Password strength: Medium/Strong

### 5.3 Configurar URLs de Redirección

1. Ve a **Authentication > URL Configuration**
2. Agrega tus URLs permitidas:
   ```
   http://localhost:5173
   https://tu-dominio.com
   ```

---

## 📊 Paso 6: Ver Datos en Supabase

### 6.1 Ver Usuarios Registrados

1. Ve a **Authentication > Users**
2. Verás todos los usuarios registrados

### 6.2 Ver Perfiles

1. Ve a **Table Editor > profiles**
2. Verás los perfiles de cada usuario

### 6.3 Ver Sitios Creados

1. Ve a **Table Editor > sites**
2. Verás todos los sitios creados
3. Puedes editarlos directamente aquí

---

## 🐛 Solución de Problemas

### Error: "relation does not exist"

**Solución:**
- Asegúrate de haber ejecutado el schema SQL completo
- Verifica que las tablas existan en **Table Editor**

### Error: "new row violates row-level security policy"

**Solución:**
- Verifica que las políticas RLS estén configuradas
- Asegúrate de estar autenticado correctamente
- Revisa que el `user_id` sea correcto

### Los emails no llegan

**Solución:**
- Verifica la carpeta de spam
- Para desarrollo, usa la opción **Enable email confirmations: OFF**
- Para producción, configura SMTP personalizado

### El usuario no se crea automáticamente en profiles

**Solución:**
- Verifica que el trigger `on_auth_user_created` esté creado
- Ejecuta de nuevo la sección de TRIGGERS del schema SQL

### Error: "Invalid login credentials"

**Solución:**
- Verifica que el usuario esté confirmado (si tienes email confirmation activado)
- Verifica la contraseña (mínimo 6 caracteres)
- Revisa que el usuario exista en **Authentication > Users**

---

## 🎨 Paso 7: Personalización

### 7.1 Agregar Campos al Perfil

1. Edita `/lib/supabase/types.ts`:
```typescript
profiles: {
  Row: {
    // ... campos existentes
    phone: string | null
    website: string | null
    // Agrega tus campos aquí
  }
}
```

2. Agrega los campos en la base de datos:
```sql
ALTER TABLE profiles 
ADD COLUMN phone TEXT,
ADD COLUMN website TEXT;
```

### 7.2 Crear Nuevas Funciones

En `/lib/supabase/database.ts`:

```typescript
export async function getPublishedSites(userId: string) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'published');
    
    if (error) throw error;
    return { success: true, data: data || [] };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}
```

---

## 📚 Recursos Adicionales

### Documentación de Supabase
- Docs oficiales: https://supabase.com/docs
- JavaScript Client: https://supabase.com/docs/reference/javascript
- Auth: https://supabase.com/docs/guides/auth
- Database: https://supabase.com/docs/guides/database

### Archivos de Referencia
- `/lib/supabase/` - Todo el código de integración
- `/supabase/schema.sql` - Schema de la base de datos
- `/SUPABASE_INTEGRACION.md` - Documentación técnica detallada

---

## ✨ Próximos Pasos Recomendados

1. **Crear sitios con las plantillas:**
   - Implementa la lógica en `CreateSitePage` para guardar en Supabase
   - Usa `createSite()` con los datos del formulario

2. **Implementar el dashboard:**
   - Usa `useUserSites()` para mostrar sitios del usuario
   - Implementa edición con `updateSite()`
   - Implementa publicación con `publishSite()`

3. **Agregar analytics:**
   - Implementa tracking en los sitios publicados
   - Guarda datos con `createAnalyticsEntry()`
   - Muestra gráficos con `useSiteAnalytics()`

4. **Integrar Stripe:**
   - Conecta webhooks de Stripe con `subscriptions`
   - Actualiza estado de suscripciones
   - Restringe funcionalidades según plan

5. **Implementar N8N:**
   - Conecta webhooks de Supabase a N8N
   - Automatiza generación de sitios
   - Envía notificaciones

---

**¡Tu aplicación LandingPage.ec ahora tiene una base de datos real y funcional! 🎉**

¿Necesitas ayuda con algo específico? Revisa `/SUPABASE_INTEGRACION.md` para más detalles técnicos.
