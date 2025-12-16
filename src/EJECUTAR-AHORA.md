# ⚡ EJECUTAR AHORA - 3 Pasos

## 🎯 Paso 1: Abrir SQL Editor

1. Ve a: `https://supabase-accountants-landing.bnex.cloud/project/default`
2. Menú lateral → **SQL Editor**
3. Click en **"New query"**

---

## 📋 Paso 2: Copiar y Ejecutar

1. Abre el archivo: `/database/BORRAR-TODO-Y-RECREAR.sql`
2. **Ctrl+A** (seleccionar todo)
3. **Ctrl+C** (copiar)
4. Pega en el SQL Editor de Supabase (**Ctrl+V**)
5. Click en **"Run"** ▶️
6. Espera 10-15 segundos

---

## ✅ Paso 3: Verificar

Al final deberías ver:

```
╔════════════════════════════════════════════╗
║   ✅ BASE DE DATOS RECREADA CON ÉXITO     ║
╚════════════════════════════════════════════╝

📊 Tablas creadas: 3
🔐 Políticas RLS: 11+
🔧 Triggers: 3+
⚡ Funciones: 2+

✅ Todo listo para usar!
```

Si ves esto → **¡PERFECTO!** ✅

---

## 🧪 Paso 4: Probar

### En tu aplicación:

1. **F12** → **Application** → **Local Storage** → **Clear**
2. **F5** (recargar)
3. Ve a `/register`
4. Registra:
   - Email: `test@example.com`
   - Password: `Test123456!`
   - Nombre: `Usuario de Prueba`
5. Click **"Registrarse"**

### Resultado esperado:

- ✅ Te redirige al dashboard **INMEDIATAMENTE**
- ✅ NO pide confirmar email
- ✅ Estás logueado automáticamente

---

## 🎉 ¡Listo!

Si funcionó:
- ✅ Base de datos limpia desde cero
- ✅ Sin verificación de email
- ✅ Login instantáneo
- ✅ Perfiles creados automáticamente
- ✅ RLS configurado correctamente

---

## 🐛 Si algo falla

### Error en el SQL Editor:

```sql
-- Ejecuta esto para ver qué pasó:
SELECT * FROM pg_stat_activity 
WHERE state = 'active'
LIMIT 5;
```

### Error al hacer login:

1. Ejecuta en SQL Editor:
```sql
-- Ver usuarios
SELECT email, email_confirmed_at FROM auth.users;

-- Si email_confirmed_at es NULL:
UPDATE auth.users SET email_confirmed_at = NOW();
```

2. Borra localStorage
3. Recarga
4. Intenta de nuevo

---

## ⏱️ Tiempo total: ~3 minutos

¡Es muy rápido! Solo sigue los 4 pasos.

---

**✅ Cuando termines, tu base de datos estará 100% lista y funcional.**
