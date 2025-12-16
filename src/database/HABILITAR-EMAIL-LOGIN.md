# 🔧 FIX: Habilitar Email Logins en Supabase

## ❌ Error

```
AuthApiError: Email logins are disabled
```

## 🎯 Causa

Tu servidor Supabase tiene **DESHABILITADO** el login por email/password en la configuración de GoTrue (el servicio de autenticación).

---

## ✅ SOLUCIÓN: Habilitar Email/Password en el servidor

### 🔍 Paso 1: Ubicar el archivo de configuración

Dependiendo de cómo instalaste Supabase:

#### Opción A: Instalación con Docker

Busca el archivo **`docker-compose.yml`** o **`.env`** en el directorio de instalación.

#### Opción B: Instalación manual

Busca el archivo de configuración de **GoTrue** (usualmente `config.json` o `.env`)

---

## 📝 Paso 2: Editar la configuración

### Si usas Docker (archivo `.env` o `docker-compose.yml`):

Busca y cambia/añade estas variables:

```env
# Habilitar registro y login por email
GOTRUE_DISABLE_SIGNUP=false
GOTRUE_EXTERNAL_EMAIL_ENABLED=true

# Desactivar confirmación de email (para desarrollo)
GOTRUE_MAILER_AUTOCONFIRM=true

# Habilitar autenticación por email
GOTRUE_EMAIL_ENABLE=true
```

### Si el archivo es `docker-compose.yml`, busca la sección `auth`:

```yaml
auth:
  environment:
    GOTRUE_DISABLE_SIGNUP: "false"
    GOTRUE_EXTERNAL_EMAIL_ENABLED: "true"
    GOTRUE_MAILER_AUTOCONFIRM: "true"
    GOTRUE_EMAIL_ENABLE: "true"
```

---

## 🔄 Paso 3: Reiniciar los servicios

### Si usas Docker:

```bash
# Ir al directorio de Supabase
cd /ruta/a/supabase

# Parar los contenedores
docker-compose down

# Iniciar de nuevo
docker-compose up -d

# Ver logs para verificar
docker-compose logs -f auth
```

### Si usas systemd:

```bash
sudo systemctl restart supabase-auth
# o
sudo systemctl restart gotrue
```

---

## 🔍 Paso 4: Verificar

1. Espera 10-20 segundos
2. Ve a tu aplicación
3. Intenta registrar un usuario
4. Debería funcionar

---

## 📋 CONFIGURACIÓN COMPLETA RECOMENDADA

Aquí está la configuración completa para desarrollo sin verificación de email:

### Para `.env`:

```env
# ============================================
# CONFIGURACIÓN DE AUTENTICACIÓN
# ============================================

# Habilitar registro
GOTRUE_DISABLE_SIGNUP=false

# Habilitar login por email
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true

# Desactivar confirmación de email (SOLO DESARROLLO)
GOTRUE_MAILER_AUTOCONFIRM=true

# Site URL
GOTRUE_SITE_URL=http://localhost:5173

# URLs permitidas para redirección
GOTRUE_URI_ALLOW_LIST=http://localhost:5173,http://localhost:3000

# Duración del token JWT (1 hora)
GOTRUE_JWT_EXP=3600

# Configuración de email (vacío para autoconfirm)
GOTRUE_SMTP_HOST=
GOTRUE_SMTP_PORT=
GOTRUE_SMTP_USER=
GOTRUE_SMTP_PASS=
GOTRUE_SMTP_ADMIN_EMAIL=

# Proveedores externos (deshabilitados)
GOTRUE_EXTERNAL_GOOGLE_ENABLED=false
GOTRUE_EXTERNAL_GITHUB_ENABLED=false
```

### Para `docker-compose.yml`:

```yaml
auth:
  container_name: supabase-auth
  image: supabase/gotrue:latest
  environment:
    # Base
    GOTRUE_API_HOST: 0.0.0.0
    GOTRUE_API_PORT: 9999
    API_EXTERNAL_URL: https://supabase-accountants-landing.bnex.cloud
    
    # Database
    GOTRUE_DB_DRIVER: postgres
    DATABASE_URL: postgresql://postgres:postgres@db:5432/postgres?search_path=auth
    
    # JWT
    GOTRUE_JWT_SECRET: your-super-secret-jwt-token-with-at-least-32-characters
    GOTRUE_JWT_EXP: 3600
    GOTRUE_JWT_DEFAULT_GROUP_NAME: authenticated
    
    # Email/Password Auth
    GOTRUE_DISABLE_SIGNUP: "false"
    GOTRUE_EXTERNAL_EMAIL_ENABLED: "true"
    GOTRUE_EMAIL_ENABLE: "true"
    GOTRUE_MAILER_AUTOCONFIRM: "true"
    
    # Site URLs
    GOTRUE_SITE_URL: http://localhost:5173
    GOTRUE_URI_ALLOW_LIST: "http://localhost:5173,http://localhost:3000"
    
    # SMTP (vacío para autoconfirm)
    GOTRUE_SMTP_HOST: ""
    GOTRUE_SMTP_PORT: ""
    GOTRUE_SMTP_USER: ""
    GOTRUE_SMTP_PASS: ""
    GOTRUE_SMTP_ADMIN_EMAIL: ""
    
    # External providers (disabled)
    GOTRUE_EXTERNAL_GOOGLE_ENABLED: "false"
    GOTRUE_EXTERNAL_GITHUB_ENABLED: "false"
  ports:
    - "9999:9999"
  depends_on:
    - db
```

---

## 🆘 Si NO tienes acceso al servidor

### Opción 1: Panel de administración de Supabase

Algunas instalaciones self-hosted tienen un panel web donde puedes cambiar la configuración:

1. Ve a: `https://supabase-accountants-landing.bnex.cloud`
2. Busca "Authentication" o "Auth Settings"
3. Busca "Email Provider" o "Email/Password Auth"
4. Activa el toggle
5. Guarda

### Opción 2: API de configuración

Si tienes acceso al Service Role Key, puedes intentar cambiar la configuración por API (pero esto depende de la versión).

### Opción 3: Contactar al administrador

Si alguien más instaló Supabase, necesitas que esa persona cambie la configuración.

---

## 📞 DIME:

Para ayudarte mejor, necesito saber:

1. **¿Cómo accedes a tu Supabase?**
   - Panel web
   - SSH al servidor
   - Docker en tu máquina local
   - Otro

2. **¿Dónde está el servidor?**
   - En la nube (AWS, DigitalOcean, etc.)
   - En tu computadora
   - En un servidor dedicado

3. **¿Tienes acceso SSH?**
   - Sí, puedo conectarme
   - No, solo tengo acceso web
   - No sé

Con esa información te doy los pasos EXACTOS para tu caso.

---

## 🎯 PASOS MÍNIMOS (si tienes acceso SSH):

```bash
# 1. Conectarse al servidor
ssh usuario@supabase-accountants-landing.bnex.cloud

# 2. Buscar el directorio de Supabase
cd /opt/supabase  # o donde esté instalado
# o
cd ~/supabase

# 3. Ver el archivo de configuración
cat docker-compose.yml | grep -i gotrue

# 4. Editar
nano docker-compose.yml
# o
nano .env

# 5. Añadir las variables que mencioné arriba

# 6. Reiniciar
docker-compose down && docker-compose up -d

# 7. Ver logs
docker-compose logs -f auth
```

---

## ✅ Después de aplicar los cambios:

1. Espera 20 segundos
2. Borra localStorage (F12 → Application → Clear)
3. Recarga la página (F5)
4. Ve a `/register`
5. Registra un usuario
6. ✅ Debería funcionar

---

## 📝 RESUMEN

**Problema:** El servidor tiene deshabilitado el login por email
**Solución:** Cambiar configuración de GoTrue
**Variables clave:** 
- `GOTRUE_EXTERNAL_EMAIL_ENABLED=true`
- `GOTRUE_EMAIL_ENABLE=true`
- `GOTRUE_DISABLE_SIGNUP=false`
- `GOTRUE_MAILER_AUTOCONFIRM=true`

**Sin acceso al servidor:** No se puede solucionar desde la aplicación, necesitas acceso al servidor.
