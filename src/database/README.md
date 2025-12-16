# 🗄️ Base de Datos - LandingPage.ec

## 📋 Instrucciones de Reinicio

### Paso 1: Acceder al SQL Editor

1. Ve a tu dashboard de Supabase: `https://supabase-accountants-landing.bnex.cloud/project/default`
2. En el menú lateral, busca el ícono **SQL** o **SQL Editor**
3. Haz clic en **"New query"**

### Paso 2: Ejecutar el Script

1. Abre el archivo `/database/reset-database.sql`
2. **COPIA TODO EL CONTENIDO** del archivo
3. **PÉGALO** en el SQL Editor
4. Haz clic en **"Run"** ▶️
5. Espera a que termine (puede tardar 5-10 segundos)

### Paso 3: Verificar

Al final del script verás varios resultados:

- ✅ Lista de tablas creadas: `profiles`, `landing_pages`, `payments`
- ✅ Lista de políticas RLS configuradas
- ✅ Lista de triggers activos
- ✅ Estado de confirmación de usuarios

### Paso 4: Probar la Aplicación

1. **Borra el localStorage** del navegador:
   - Presiona `F12`
   - Ve a `Application` → `Local Storage`
   - Haz clic derecho → `Clear`

2. **Recarga** la página

3. **Regístrate** con un nuevo usuario:
   - Email: `test@example.com`
   - Contraseña: `Test123456!`
   - Nombre completo: `Usuario de Prueba`

4. **Deberías poder hacer login inmediatamente** sin confirmar email

---

## 📊 Estructura de la Base de Datos

### Tabla: `profiles`

```sql
id              UUID PRIMARY KEY (referencia auth.users)
email           TEXT UNIQUE NOT NULL
full_name       TEXT NOT NULL
business_name   TEXT (OPCIONAL)
avatar_url      TEXT
phone           TEXT
created_at      TIMESTAMPTZ
updated_at      TIMESTAMPTZ
```

### Tabla: `landing_pages`

```sql
id                  UUID PRIMARY KEY
user_id             UUID NOT NULL (referencia auth.users)
title               TEXT NOT NULL
slug                TEXT UNIQUE NOT NULL
description         TEXT
content             JSONB
template            TEXT
status              TEXT (draft/published/archived)
custom_domain       TEXT
favicon_url         TEXT
og_image_url        TEXT
analytics_enabled   BOOLEAN
seo_title           TEXT
seo_description     TEXT
seo_keywords        TEXT[]
created_at          TIMESTAMPTZ
updated_at          TIMESTAMPTZ
published_at        TIMESTAMPTZ
```

### Tabla: `payments`

```sql
id                  UUID PRIMARY KEY
user_id             UUID NOT NULL (referencia auth.users)
landing_page_id     UUID (referencia landing_pages)
amount              DECIMAL(10, 2) NOT NULL
currency            TEXT
status              TEXT (pending/completed/failed/refunded)
payment_method      TEXT (stripe/payphone/manual)
payment_intent_id   TEXT
metadata            JSONB
created_at          TIMESTAMPTZ
updated_at          TIMESTAMPTZ
```

---

## 🔐 Políticas RLS Configuradas

### Profiles
- ✅ Los usuarios pueden ver su propio perfil
- ✅ Los usuarios pueden actualizar su propio perfil
- ✅ Los usuarios pueden crear su propio perfil
- ✅ Service role tiene acceso completo

### Landing Pages
- ✅ Los usuarios pueden ver solo sus páginas
- ✅ Los usuarios pueden crear sus propias páginas
- ✅ Los usuarios pueden actualizar sus propias páginas
- ✅ Los usuarios pueden eliminar sus propias páginas
- ✅ Service role tiene acceso completo

### Payments
- ✅ Los usuarios pueden ver solo sus pagos
- ✅ Service role tiene acceso completo

---

## 🔧 Triggers Configurados

### `on_auth_user_created`
- Se dispara cuando se crea un nuevo usuario en `auth.users`
- Crea automáticamente un perfil en la tabla `profiles`
- Genera un avatar con las iniciales del usuario

### `set_profiles_updated_at`
- Se dispara antes de actualizar un registro en `profiles`
- Actualiza automáticamente el campo `updated_at`

### `set_landing_pages_updated_at`
- Se dispara antes de actualizar un registro en `landing_pages`
- Actualiza automáticamente el campo `updated_at`

---

## ⚠️ IMPORTANTE

- ❌ **NO hay verificación de email**: Los usuarios pueden hacer login inmediatamente después de registrarse
- ✅ **Todos los usuarios existentes están confirmados**: El script confirma automáticamente todos los usuarios
- ✅ **RLS está habilitado**: Cada usuario solo ve sus propios datos
- ✅ **El trigger crea perfiles automáticamente**: No necesitas crear perfiles manualmente

---

## 🐛 Solución de Problemas

### Si el login sigue fallando:

1. Verifica que todos los usuarios estén confirmados:
```sql
SELECT email, email_confirmed_at FROM auth.users;
```

2. Verifica que las políticas RLS están activas:
```sql
SELECT * FROM pg_policies WHERE schemaname = 'public';
```

3. Verifica que el trigger funciona:
```sql
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```

### Si no se crea el perfil automáticamente:

Ejecuta manualmente:
```sql
SELECT public.handle_new_user();
```

---

## 📝 Notas

- El campo `business_name` es **opcional** en la tabla `profiles`
- Los usuarios pueden registrarse sin nombre de negocio
- El script confirma automáticamente todos los usuarios existentes
- No es necesario configurar nada más en el servidor de Supabase
