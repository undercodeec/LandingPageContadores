# ⚡ FIX COMPLETO - Con tus credenciales

## 🎯 PASO 1: Confirmar usuarios existentes (SQL)

### 1. Acceder al SQL Editor

1. Ve a: `https://supabase-accountants-landing.bnex.cloud`
2. Inicia sesión con:
   - **User**: `C1BNrxgpo8KHixjc`
   - **Password**: `(el que está oculto)`
3. Busca **"SQL Editor"** en el menú lateral
4. Click **"New query"**

### 2. Ejecutar este SQL

```sql
-- Confirmar TODOS los usuarios
UPDATE auth.users 
SET 
    email_confirmed_at = NOW(),
    confirmation_token = NULL,
    confirmation_sent_at = NULL,
    email_change_confirm_status = 0
WHERE email_confirmed_at IS NULL;

-- Ver resultado
SELECT 
    email,
    email_confirmed_at,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ CONFIRMADO'
        ELSE '❌ SIN CONFIRMAR'
    END as estado
FROM auth.users
ORDER BY created_at DESC;
```

### 3. Verificar

Deberías ver tus usuarios con "✅ CONFIRMADO"

---

## 🔧 PASO 2: Cambiar configuración del servidor

### Opción A: Si tienes acceso SSH al servidor

```bash
# 1. Conectarse al servidor
ssh usuario@supabase-accountants-landing.bnex.cloud

# 2. Buscar el directorio de Supabase
cd /opt/supabase
# o
cd ~/supabase
# o
find / -name "docker-compose.yml" -path "*/supabase/*" 2>/dev/null

# 3. Ver contenedores
docker ps | grep supabase

# 4. Editar configuración
nano .env
# o
nano docker-compose.yml

# 5. Buscar la sección de 'auth' o 'gotrue' y añadir/cambiar:

GOTRUE_MAILER_AUTOCONFIRM=true
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true
GOTRUE_DISABLE_SIGNUP=false

# 6. Guardar (Ctrl+O, Enter, Ctrl+X)

# 7. Reiniciar servicios
docker-compose down
docker-compose up -d

# 8. Verificar
docker-compose logs -f auth
```

---

### Opción B: Si hay panel web de configuración

1. En el dashboard de Supabase, busca:
   - **"Settings"** o **"Configuration"**
   - **"Authentication"** o **"Auth Settings"**

2. Busca estas opciones:
   - ✅ **Enable Email/Password Authentication**
   - ✅ **Auto-confirm email** (o "Disable email confirmation")
   - ✅ **Enable Sign up**

3. Activa todos los toggles relacionados con email

4. **Save** / **Guardar**

5. Espera 20 segundos

---

### Opción C: Cambiar vía PostgreSQL (alternativa)

Si no tienes acceso al servidor pero tienes acceso a PostgreSQL:

```bash
# Conectarse a PostgreSQL
psql -h supabase-accountants-landing.bnex.cloud -U postgres -d postgres
# Password: (el que aparece en tu imagen como PostgreSQL Password)

# Ver configuración actual
\x
SELECT * FROM auth.config;

# Nota: Esto solo muestra la config, no la cambia
# Para cambiar, necesitas acceso al servidor
```

---

## 🧪 PASO 3: Probar

### 1. Limpiar navegador

1. **F12**
2. **Application** → **Local Storage** → Click derecho → **Clear**
3. **F5** (recargar)

### 2. Intentar login

1. Ve a `/login`
2. Ingresa tu email y password
3. Click **"Iniciar sesión"**

✅ **Debería funcionar**

---

## 🔍 PASO 4: Verificar que la configuración permanente funcionó

### Después de cambiar la configuración del servidor:

1. Registra un **NUEVO** usuario en `/register`:
   - Email: `test2@example.com`
   - Password: `Test123456!`
   - Nombre: `Usuario Prueba 2`

2. Si te lleva al dashboard **INMEDIATAMENTE** sin ejecutar SQL:
   ✅ **¡Configuración permanente exitosa!**

3. Si ves el error "Email not confirmed":
   ❌ La configuración del servidor aún no está correcta

---

## 📋 RESUMEN DE VARIABLES NECESARIAS

En tu archivo de configuración del servidor (`.env` o `docker-compose.yml`):

```env
# ✅ ESTAS DEBEN ESTAR ASÍ:
GOTRUE_MAILER_AUTOCONFIRM=true
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true
GOTRUE_DISABLE_SIGNUP=false

# Conexión a la base de datos
DATABASE_URL=postgresql://postgres:TU_PASSWORD@db:5432/postgres?search_path=auth

# Site URL (ajustar según tu dominio)
GOTRUE_SITE_URL=http://localhost:5173
GOTRUE_URI_ALLOW_LIST=http://localhost:5173,http://localhost:3000

# JWT
GOTRUE_JWT_EXP=3600
GOTRUE_JWT_SECRET=tu-secreto-jwt-minimo-32-caracteres
```

---

## 🆘 Si no tienes acceso SSH

### Necesitas contactar al administrador del servidor

Envíale esto:

```
Hola, necesito que habilites la auto-confirmación de email en Supabase.

Por favor, añade estas variables en el archivo de configuración:

GOTRUE_MAILER_AUTOCONFIRM=true
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true
GOTRUE_DISABLE_SIGNUP=false

Luego reinicia con:
docker-compose down
docker-compose up -d

Gracias!
```

---

## ✅ CHECKLIST

- [ ] **PASO 1**: Ejecuté el SQL para confirmar usuarios existentes
- [ ] **PASO 1**: Vi "✅ CONFIRMADO" en todos los usuarios
- [ ] **PASO 1**: Limpié localStorage (F12 → Application → Clear)
- [ ] **PASO 1**: Pude hacer login exitosamente
- [ ] **PASO 2**: Tengo acceso SSH al servidor
- [ ] **PASO 2**: Encontré el archivo de configuración
- [ ] **PASO 2**: Añadí las variables necesarias
- [ ] **PASO 2**: Reinicié los servicios
- [ ] **PASO 3**: Registré un nuevo usuario para probar
- [ ] **PASO 3**: El nuevo usuario entró sin ejecutar SQL
- [ ] ✅ **¡TODO FUNCIONANDO!**

---

## 🎯 LO QUE DEBES LOGRAR

### Solución temporal (PASO 1):
- ✅ Puedes hacer login ejecutando SQL cada vez

### Solución permanente (PASO 2):
- ✅ Los nuevos usuarios entran automáticamente sin SQL

---

## 📞 DIME:

1. **¿Tienes acceso SSH al servidor?**
   - Sí / No

2. **¿Pudiste ejecutar el SQL del PASO 1?**
   - Sí / No / Error

3. **¿Funcionó el login después del SQL?**
   - Sí / No / Error

Con esa información te ayudo con el siguiente paso.

---

## 🚀 EMPIEZA AHORA

**Ejecuta el PASO 1 (SQL) primero.** Eso te permitirá trabajar mientras resolvemos el PASO 2.
