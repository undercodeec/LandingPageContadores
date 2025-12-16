# ⚙️ Configuración de Supabase - IMPORTANTE

## 🚨 Solución al Error "Auth session missing"

Este error se ha corregido en el código, pero necesitas configurar correctamente Supabase para que funcione.

---

## 📋 Paso 1: Ejecutar el Schema SQL

### IMPORTANTE: Debes hacer esto PRIMERO

1. Ve a tu dashboard de Supabase: https://supabase-accountants-landing.bnex.cloud
2. Navega a **SQL Editor** (icono </> en el menú lateral)
3. Haz clic en **New Query**
4. Copia TODO el contenido del archivo `/supabase/schema.sql`
5. Pégalo en el editor
6. Haz clic en **RUN** (o presiona `Ctrl/Cmd + Enter`)

✅ **Verifica que se ejecutó correctamente:**
- No debe haber errores en rojo
- Deberías ver mensajes de éxito en verde

---

## 📋 Paso 2: Verificar las Tablas

1. Ve a **Table Editor** en el menú lateral
2. Deberías ver estas tablas:
   ```
   ✅ profiles
   ✅ sites
   ✅ templates
   ✅ subscriptions
   ✅ analytics
   ```

3. Haz clic en **templates**:
   - Deberías ver 4 registros (plantillas predefinidas)
   - Si no hay registros, ejecuta de nuevo la sección de INSERT del schema

---

## 📋 Paso 3: Configurar Autenticación

### 3.1 Desactivar Email Confirmation (Para Desarrollo)

1. Ve a **Authentication** → **Settings**
2. Busca la sección **Email Auth**
3. Desactiva **Enable email confirmations**
4. Haz clic en **Save**

⚠️ **Importante:** En producción deberás activar esto y configurar un proveedor de email.

### 3.2 Configurar URLs de Sitio

1. En la misma página de Settings
2. Busca **URL Configuration**
3. Agrega estas URLs:

**Site URL:**
```
http://localhost:5173
```

**Redirect URLs:**
```
http://localhost:5173/**
http://localhost:5173/login
http://localhost:5173/reset-password
```

4. Haz clic en **Save**

---

## 📋 Paso 4: Crear Usuario de Prueba

### Opción A: Registro Directo en la App

1. Abre tu aplicación en `http://localhost:5173`
2. Ve a `/register`
3. Completa el formulario:
   ```
   Nombre completo: Juan Pérez
   Nombre del negocio: Contabilidad Pérez
   Email: juan@test.com
   Contraseña: Test1234
   ```
4. Acepta términos y haz clic en **Crear Cuenta**

### Opción B: Crear Usuario Demo Manualmente

1. Ve a **Authentication** → **Users** en Supabase
2. Haz clic en **Add user**
3. Completa:
   ```
   Email: demo@landingpage.ec
   Password: demo123456
   ```
4. **IMPORTANTE:** Activa **Auto Confirm User**
5. Haz clic en **Create user**

6. **Crear perfil manualmente** (solo si el trigger no funcionó):
   - Ve a **SQL Editor**
   - Ejecuta este SQL (reemplaza `USER_ID` con el ID del usuario creado):
   ```sql
   INSERT INTO profiles (id, email, full_name, business_name, avatar_url)
   VALUES (
     'USER_ID_AQUI',
     'demo@landingpage.ec',
     'Usuario Demo',
     'Demo Company',
     'https://ui-avatars.com/api/?name=Usuario+Demo&background=218089&color=fff'
   );
   ```

---

## 📋 Paso 5: Verificar Row Level Security (RLS)

### Verificar Políticas

1. Ve a **Authentication** → **Policies**
2. Deberías ver políticas para cada tabla:

**profiles:**
- ✅ Users can view their own profile
- ✅ Users can update their own profile

**sites:**
- ✅ Users can view their own sites
- ✅ Users can insert their own sites
- ✅ Users can update their own sites
- ✅ Users can delete their own sites

**templates:**
- ✅ Anyone can view active templates

**subscriptions:**
- ✅ Users can view their own subscriptions
- ✅ Users can insert their own subscriptions
- ✅ Users can update their own subscriptions

**analytics:**
- ✅ Users can view analytics of their sites
- ✅ Users can insert analytics for their sites

### Si faltan políticas, ejecútalas manualmente:

Ve a **SQL Editor** y ejecuta la sección de **ROW LEVEL SECURITY** del archivo `/supabase/schema.sql`.

---

## 📋 Paso 6: Verificar Triggers

Los triggers son esenciales para que el perfil se cree automáticamente al registrarse.

### Verificar Trigger `on_auth_user_created`

1. Ve a **Database** → **Triggers**
2. Deberías ver:
   - ✅ `on_auth_user_created` en la tabla `auth.users`

### Si no existe, créalo manualmente:

```sql
-- Función para crear perfil
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, business_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'business_name', ''),
        'https://ui-avatars.com/api/?name=' || COALESCE(NEW.raw_user_meta_data->>'full_name', 'User') || '&background=218089&color=fff'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();
```

---

## 🐛 Solución de Problemas Comunes

### Error: "Auth session missing!"

**Causa:** Intentar acceder a datos antes de que la sesión esté cargada.

**Solución:**
- ✅ Ya corregido en el código
- Asegúrate de haber ejecutado el schema SQL completo
- Verifica que RLS esté configurado correctamente

### Error: "relation 'profiles' does not exist"

**Causa:** No se ejecutó el schema SQL.

**Solución:**
1. Ve a **SQL Editor**
2. Ejecuta el archivo `/supabase/schema.sql` completo

### Error: "new row violates row-level security policy"

**Causa:** Las políticas RLS no están configuradas o el usuario no tiene permisos.

**Solución:**
1. Ejecuta la sección de **ROW LEVEL SECURITY** del schema
2. Verifica que estés autenticado correctamente

### Error: "Invalid login credentials"

**Posibles causas:**
1. Email confirmation está activado y el usuario no confirmó su email
2. La contraseña es incorrecta
3. El usuario no existe

**Solución:**
1. Desactiva email confirmation en Settings
2. Verifica que el usuario existe en **Authentication → Users**
3. Si el usuario existe pero no puedes iniciar sesión, restablece la contraseña manualmente

### El perfil no se crea automáticamente

**Causa:** El trigger no está funcionando.

**Solución:**
1. Verifica que el trigger existe (ver Paso 6)
2. Crea el perfil manualmente con SQL
3. Vuelve a ejecutar la sección de TRIGGERS del schema

### Los templates no aparecen

**Causa:** No se ejecutó la sección de INSERT del schema.

**Solución:**
1. Ve a **SQL Editor**
2. Ejecuta solo la sección **DATOS INICIALES - PLANTILLAS** del schema

---

## ✅ Checklist de Configuración

Marca cada paso a medida que lo completes:

- [ ] Schema SQL ejecutado sin errores
- [ ] 5 tablas creadas (profiles, sites, templates, subscriptions, analytics)
- [ ] 4 plantillas insertadas en la tabla templates
- [ ] Email confirmation desactivado (para desarrollo)
- [ ] URLs de sitio configuradas
- [ ] Usuario de prueba creado
- [ ] Políticas RLS verificadas
- [ ] Trigger on_auth_user_created verificado
- [ ] Login funciona correctamente
- [ ] Registro funciona correctamente

---

## 🎯 Probar que Todo Funciona

### Test 1: Registro

1. Abre `http://localhost:5173/register`
2. Completa el formulario
3. Haz clic en **Crear Cuenta**
4. Deberías ser redirigido al dashboard
5. Verifica en Supabase:
   - **Authentication → Users**: Debe aparecer el nuevo usuario
   - **Table Editor → profiles**: Debe aparecer el perfil

### Test 2: Login

1. Cierra sesión
2. Ve a `http://localhost:5173/login`
3. Inicia sesión con tus credenciales
4. Deberías ser redirigido al dashboard

### Test 3: Recuperación de Contraseña

1. Ve a `http://localhost:5173/login`
2. Haz clic en **¿Olvidaste tu contraseña?**
3. Ingresa tu email
4. Si email confirmation está desactivado, deberías ver un mensaje de éxito
5. Revisa tu email (o verifica en el dashboard de Supabase en **Authentication → Logs**)

---

## 📞 Soporte

Si sigues teniendo problemas después de seguir todos estos pasos:

1. Revisa la consola del navegador para errores específicos
2. Revisa los logs de Supabase en **Logs → Auth Logs**
3. Verifica que las credenciales en `/lib/supabase/client.ts` sean correctas
4. Asegúrate de que tu instancia de Supabase esté activa y accesible

---

## 🎉 ¡Listo!

Una vez completados todos los pasos, tu integración de Supabase debería estar funcionando perfectamente.

**Próximos pasos:**
1. Implementar la creación de sitios en el dashboard
2. Conectar las plantillas con la base de datos
3. Implementar analytics
4. Conectar con Stripe para pagos
