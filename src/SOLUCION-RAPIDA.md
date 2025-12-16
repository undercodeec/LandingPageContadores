# ⚡ SOLUCIÓN RÁPIDA - Email logins are disabled

## ❌ Error actual

```
AuthApiError: Email logins are disabled
```

---

## 🎯 El problema

Tu servidor Supabase tiene **DESHABILITADO** el login por email/password.

Esto es una **configuración del servidor**, NO de la base de datos.

La base de datos está perfecta ✅. El problema está en el servidor de autenticación (GoTrue).

---

## ✅ SOLUCIÓN (3 opciones)

### 🔥 OPCIÓN 1: Si tienes acceso SSH al servidor

```bash
# 1. Conectarse al servidor
ssh tu-usuario@servidor

# 2. Ir al directorio de Supabase
cd /opt/supabase
# O donde esté instalado

# 3. Buscar el archivo .env o docker-compose.yml
ls -la

# 4. Editar el archivo
nano .env
# o
nano docker-compose.yml

# 5. Añadir/cambiar estas líneas:
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true
GOTRUE_DISABLE_SIGNUP=false
GOTRUE_MAILER_AUTOCONFIRM=true

# 6. Guardar (Ctrl+O, Enter, Ctrl+X)

# 7. Reiniciar
docker-compose down
docker-compose up -d

# 8. Esperar 20 segundos y probar
```

---

### 🌐 OPCIÓN 2: Si tienes panel web de administración

1. Ve a: `https://supabase-accountants-landing.bnex.cloud`
2. Busca **"Settings"** o **"Configuration"**
3. Busca **"Authentication"** o **"Auth Providers"**
4. Busca **"Email Provider"** o **"Email/Password"**
5. **Activa** el toggle o checkbox
6. **Guarda** los cambios
7. Espera 20 segundos
8. Prueba tu aplicación

---

### 📞 OPCIÓN 3: Si NO tienes acceso

**No hay forma de arreglarlo desde tu aplicación.**

Necesitas:
- Contactar al administrador del servidor
- Pedirle que habilite email authentication
- Darle este archivo: `/database/HABILITAR-EMAIL-LOGIN.md`

---

## 🔍 DIAGNÓSTICO

### Si tienes acceso SSH:

Ejecuta este script para ver la configuración actual:

```bash
# Copiar el script al servidor
scp database/DIAGNOSTICO-SERVIDOR.sh usuario@servidor:~/

# Conectar y ejecutar
ssh usuario@servidor
chmod +x DIAGNOSTICO-SERVIDOR.sh
./DIAGNOSTICO-SERVIDOR.sh
```

---

## 📝 Variables que necesitas cambiar

En el archivo `.env` o `docker-compose.yml`:

```env
# ✅ Estas deben estar en "true"
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true

# ✅ Esta debe estar en "false"
GOTRUE_DISABLE_SIGNUP=false

# ✅ Esta debe estar en "true" (para desarrollo sin email)
GOTRUE_MAILER_AUTOCONFIRM=true
```

---

## 🎯 Ejemplo de configuración completa

### Archivo `.env`:

```env
# Email authentication
GOTRUE_EXTERNAL_EMAIL_ENABLED=true
GOTRUE_EMAIL_ENABLE=true
GOTRUE_DISABLE_SIGNUP=false
GOTRUE_MAILER_AUTOCONFIRM=true

# Site URL (cambia por tu dominio)
GOTRUE_SITE_URL=http://localhost:5173

# JWT settings
GOTRUE_JWT_EXP=3600
GOTRUE_JWT_SECRET=tu-secreto-super-seguro-minimo-32-caracteres

# Database
DATABASE_URL=postgresql://postgres:password@db:5432/postgres?search_path=auth
```

### Archivo `docker-compose.yml`:

```yaml
auth:
  image: supabase/gotrue:latest
  environment:
    GOTRUE_EXTERNAL_EMAIL_ENABLED: "true"
    GOTRUE_EMAIL_ENABLE: "true"
    GOTRUE_DISABLE_SIGNUP: "false"
    GOTRUE_MAILER_AUTOCONFIRM: "true"
    GOTRUE_SITE_URL: "http://localhost:5173"
    GOTRUE_JWT_EXP: "3600"
    DATABASE_URL: "postgresql://postgres:password@db:5432/postgres?search_path=auth"
```

---

## ⚠️ IMPORTANTE

**Después de cambiar la configuración:**

1. **Reiniciar** los servicios:
   ```bash
   docker-compose down
   docker-compose up -d
   ```

2. **Esperar** 20-30 segundos

3. **Limpiar** localStorage en tu navegador:
   - F12 → Application → Local Storage → Clear

4. **Recargar** la página (F5)

5. **Probar** registro/login

---

## 🆘 Si no funciona después de los cambios

### Ver logs del servicio de auth:

```bash
docker-compose logs -f auth
```

### Verificar que el contenedor está corriendo:

```bash
docker ps | grep auth
```

### Verificar variables de entorno:

```bash
docker exec CONTAINER_ID env | grep GOTRUE
```

---

## 📞 NECESITO SABER

Para darte instrucciones MÁS ESPECÍFICAS:

1. **¿Tienes acceso SSH al servidor?**
   - [ ] Sí
   - [ ] No
   - [ ] No sé

2. **¿Cómo accedes a Supabase?**
   - [ ] Panel web
   - [ ] SSH
   - [ ] Solo URL de la API

3. **¿Quién instaló Supabase?**
   - [ ] Yo
   - [ ] Otra persona
   - [ ] Servicio managed

4. **¿Dónde está el servidor?**
   - [ ] Mi computadora
   - [ ] Servidor dedicado
   - [ ] Cloud (AWS, DigitalOcean, etc.)
   - [ ] No sé

**Responde esas preguntas y te doy pasos EXACTOS para tu caso.**

---

## 📚 Documentación completa

- **Diagnóstico**: `/database/DIAGNOSTICO-SERVIDOR.sh`
- **Instrucciones detalladas**: `/database/HABILITAR-EMAIL-LOGIN.md`
- **Configuración de BD**: `/database/README.md`

---

## ✅ RESUMEN

| Problema | Causa | Solución |
|----------|-------|----------|
| "Email logins are disabled" | Servidor tiene deshabilitado email auth | Cambiar configuración del servidor |
| La base de datos está bien | ✅ | No hacer nada en la BD |
| Es problema del servidor | Configuración de GoTrue | Cambiar variables de entorno |

**NO puedes arreglarlo desde tu código. NECESITAS acceso al servidor.**
