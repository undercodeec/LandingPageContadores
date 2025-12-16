# 🔧 Guía para Arreglar Errores de Supabase

## Errores Detectados

1. ❌ **Error RLS**: "new row violates row-level security policy for table 'profiles'"
2. ❌ **Error Auth**: "Email not confirmed"

---

## ✅ Solución Paso a Paso

### Paso 1: Ejecutar Script de Corrección

1. Ve al **Dashboard de Supabase**
2. Navega a: **SQL Editor**
3. Crea una nueva query
4. Copia y pega el contenido del archivo `/supabase/fix-rls-policies.sql`
5. Haz clic en **Run**

Esto hará:
- ✅ Agregar política RLS para INSERT en la tabla `profiles`
- ✅ Hacer que `business_name` sea opcional
- ✅ Actualizar el trigger para manejar datos opcionales

---

### Paso 2: Desactivar Confirmación de Email (Desarrollo)

**Opción A - Desde el Dashboard (Recomendado):**

1. Ve a: **Authentication** → **Settings** → **Email Auth**
2. Busca la opción **"Enable email confirmations"**
3. **Desmarca** esta opción
4. Haz clic en **Save**

**Opción B - Con SQL:**

En el SQL Editor, ejecuta:

```sql
UPDATE auth.users 
SET email_confirmed_at = NOW() 
WHERE email_confirmed_at IS NULL;
```

---

### Paso 3: Verificar Configuración

#### 3.1 Verificar Políticas RLS

1. Ve a: **Database** → **Tables** → **profiles**
2. Haz clic en la pestaña **RLS Policies**
3. Deberías ver:
   - ✅ "Users can view their own profile" (SELECT)
   - ✅ "Users can update their own profile" (UPDATE)
   - ✅ "Service role can insert profiles" (INSERT) ← **Nueva**

#### 3.2 Verificar Trigger

1. Ve a: **Database** → **Triggers**
2. Busca: **on_auth_user_created**
3. Verifica que esté **enabled**

#### 3.3 Verificar Columna business_name

1. Ve a: **Database** → **Tables** → **profiles**
2. Haz clic en **Edit** en la columna `business_name`
3. Verifica que **"Is Nullable"** esté marcado ✅

---

### Paso 4: Probar el Registro

1. Abre tu aplicación
2. Ve a la página de registro
3. Intenta crear una nueva cuenta
4. Verifica que se cree sin errores

---

## 🔍 Verificar que Todo Funciona

### Test 1: Crear Usuario Nuevo

```sql
-- En SQL Editor, verifica que se creó el perfil:
SELECT * FROM public.profiles 
ORDER BY created_at DESC 
LIMIT 1;
```

### Test 2: Verificar Email Confirmado

```sql
-- Verificar que el usuario esté confirmado:
SELECT id, email, email_confirmed_at 
FROM auth.users 
ORDER BY created_at DESC 
LIMIT 1;
```

---

## 📋 Checklist de Verificación

- [ ] Script de corrección ejecutado sin errores
- [ ] Confirmación de email desactivada
- [ ] Política RLS de INSERT creada
- [ ] Columna business_name es nullable
- [ ] Trigger funciona correctamente
- [ ] Registro de usuario funciona sin errores

---

## 🆘 Si Persisten los Errores

### Error: "new row violates row-level security policy"

Ejecuta esto para deshabilitar temporalmente RLS:

```sql
-- ⚠️ SOLO PARA DESARROLLO
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
```

Luego reintenta el registro y vuelve a habilitar:

```sql
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
```

### Error: "Email not confirmed"

Confirma TODOS los usuarios existentes:

```sql
UPDATE auth.users 
SET email_confirmed_at = NOW(), 
    confirmation_token = NULL 
WHERE email_confirmed_at IS NULL;
```

---

## 📞 Soporte

Si los errores persisten después de seguir todos los pasos:

1. Verifica que tu proyecto de Supabase esté en modo desarrollo
2. Revisa los logs en: **Logs** → **Postgres Logs**
3. Contacta al soporte de Supabase si es necesario

---

## ✨ Mejoras Aplicadas

1. **business_name ahora es opcional** - Los usuarios pueden registrarse sin proporcionar nombre de negocio
2. **RLS configurado correctamente** - El trigger puede insertar perfiles sin problemas
3. **Desarrollo simplificado** - No requiere confirmación de email para testing

¡Todo listo para desarrollo! 🚀
