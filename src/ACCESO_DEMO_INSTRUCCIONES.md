# 🚀 Configuración de Acceso Demo

## ✅ **Implementación Completada**

Se ha agregado un **botón de "Acceso Demo Rápido"** en la página de inicio de sesión (`/login`) que permite ingresar directamente sin necesidad de registro.

---

## 📍 **Ubicación del Botón**

El botón aparece en la página de **Login** (`/login`):

```
┌──────────────────────────────────────────┐
│        [Email Input]                     │
│        [Password Input]                  │
│        [Iniciar Sesión] ← Botón normal   │
│                                          │
│                  O                       │
│                                          │
│   🚀 [Acceso Demo Rápido] ← NUEVO       │
│   (Botón morado/rosa con efecto)        │
│                                          │
│   💡 Acceso instantáneo sin registro    │
└──────────────────────────────────────────┘
```

---

## 🔧 **Cómo Configurar las Credenciales Demo**

### **Paso 1: Crear Usuario Demo en Supabase**

Tienes 2 opciones:

#### **Opción A: Usar tu usuario existente (RECOMENDADO)**

Si ya tienes un usuario verificado en Supabase, puedes usar ese:

1. Ve al **SQL Editor** en Supabase
2. Ejecuta este query para ver tu email:

```sql
SELECT email FROM auth.users WHERE email_confirmed_at IS NOT NULL LIMIT 1;
```

3. Copia el email que aparece
4. Ve al archivo `/components/LoginPage.tsx`
5. Busca la función `handleDemoAccess` (línea ~50)
6. Reemplaza las credenciales:

```typescript
const demoEmail = 'TU_EMAIL_AQUI@ejemplo.com';  // ← Cambiar
const demoPassword = 'TU_CONTRASEÑA_AQUI';      // ← Cambiar
```

**Ejemplo:**
```typescript
const demoEmail = 'juan@landingpage.ec';
const demoPassword = 'MiPassword123';
```

#### **Opción B: Crear un usuario nuevo específico para demo**

1. Ve a **Supabase Dashboard → Authentication → Users**
2. Haz clic en **"Add user"** (o usa SQL)
3. Crea un usuario con:
   - Email: `demo@landingpage.ec`
   - Password: `Demo123456` (o la que prefieras)
   - Email Confirm: ✅ Activado

**O usa SQL:**

```sql
-- Crear usuario demo manualmente
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  invited_at,
  confirmation_token,
  confirmation_sent_at,
  recovery_token,
  recovery_sent_at,
  email_change_token_new,
  email_change,
  email_change_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  created_at,
  updated_at,
  phone,
  phone_confirmed_at,
  phone_change,
  phone_change_token,
  phone_change_sent_at,
  email_change_token_current,
  email_change_confirm_status,
  banned_until,
  reauthentication_token,
  reauthentication_sent_at
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'demo@landingpage.ec',
  crypt('Demo123456', gen_salt('bf')),
  NOW(),
  NULL,
  '',
  NULL,
  '',
  NULL,
  '',
  '',
  NULL,
  NULL,
  '{"provider":"email","providers":["email"]}',
  '{}',
  NULL,
  NOW(),
  NOW(),
  NULL,
  NULL,
  '',
  '',
  NULL,
  '',
  0,
  NULL,
  '',
  NULL
);
```

4. Luego actualiza las credenciales en `/components/LoginPage.tsx`:

```typescript
const demoEmail = 'demo@landingpage.ec';
const demoPassword = 'Demo123456';
```

---

## 📝 **Archivo a Modificar**

**Archivo:** `/components/LoginPage.tsx`

**Líneas a modificar:** ~52-53

```typescript
const handleDemoAccess = async () => {
  setIsLoading(true);
  
  // ⬇️ CAMBIA ESTAS LÍNEAS ⬇️
  const demoEmail = 'demo@landingpage.ec';        // ← TU EMAIL
  const demoPassword = 'Demo123456';              // ← TU CONTRASEÑA
  // ⬆️ CAMBIA ESTAS LÍNEAS ⬆️

  try {
    await login(demoEmail, demoPassword);
    toast.success('¡Acceso demo exitoso! 🎉');
    navigate('/dashboard');
  } catch (error: any) {
    toast.error('Error en acceso demo. Verifica las credenciales en el código.');
    console.error('Demo login error:', error);
  } finally {
    setIsLoading(false);
  }
};
```

---

## 🎯 **Cómo Usar el Acceso Demo**

### **Para Usuarios:**

1. Ir a `/login`
2. **Hacer clic en "🚀 Acceso Demo Rápido"** (botón morado)
3. ✅ Ingresar automáticamente al dashboard
4. Probar todas las funcionalidades

### **Para Ti (Desarrollador):**

1. Ve a `/login`
2. Clic en el botón morado
3. Si aparece error:
   - Revisa la consola del navegador
   - Verifica que el email y contraseña en el código sean correctos
   - Asegúrate que el usuario exista en Supabase y esté verificado

---

## 🔍 **Verificación**

Para verificar que el usuario demo existe y está verificado:

```sql
SELECT 
  email,
  email_confirmed_at,
  CASE 
    WHEN email_confirmed_at IS NOT NULL THEN '✅ Listo para demo'
    ELSE '❌ Necesita verificación'
  END as estado
FROM auth.users
WHERE email = 'demo@landingpage.ec';  -- O tu email
```

Resultado esperado:
```
email                  | email_confirmed_at     | estado
-----------------------|------------------------|-------------------
demo@landingpage.ec    | 2024-01-15 10:00:00    | ✅ Listo para demo
```

---

## 🎨 **Diseño del Botón**

El botón de acceso demo tiene:

✅ **Gradiente morado-rosa** (diferente al botón normal)  
✅ **Icono de rayo** (`Zap`) con animación pulse  
✅ **Emoji de cohete** 🚀  
✅ **Efecto hover** con overlay brillante  
✅ **Mensaje informativo** debajo con fondo morado claro  
✅ **Separador "O"** entre login normal y demo

---

## 🚨 **Importante: Seguridad**

### **⚠️ Solo para Desarrollo**

Este botón de acceso demo es **SOLO para desarrollo/testing**. 

**Antes de producción:**

1. **Eliminar el botón** o  
2. **Agregar variable de entorno** para ocultarlo:

```typescript
// En LoginPage.tsx
const showDemoButton = import.meta.env.DEV; // Solo en desarrollo

// Y en el render:
{showDemoButton && (
  <button onClick={handleDemoAccess}>
    🚀 Acceso Demo Rápido
  </button>
)}
```

3. **O usar credenciales de .env:**

```typescript
// .env
VITE_DEMO_EMAIL=demo@landingpage.ec
VITE_DEMO_PASSWORD=Demo123456

// LoginPage.tsx
const demoEmail = import.meta.env.VITE_DEMO_EMAIL;
const demoPassword = import.meta.env.VITE_DEMO_PASSWORD;
```

---

## ✅ **Checklist de Configuración**

- [ ] Usuario demo creado en Supabase
- [ ] Email verificado (`email_confirmed_at` no es NULL)
- [ ] Credenciales actualizadas en `LoginPage.tsx`
- [ ] Probado el botón de acceso demo
- [ ] Acceso exitoso al dashboard

---

## 🐛 **Troubleshooting**

### **Error: "Invalid login credentials"**

**Causa:** Email o contraseña incorrectos en el código

**Solución:**
1. Verifica en Supabase el email exacto del usuario
2. Asegúrate que la contraseña coincide
3. Revisa que no haya espacios extra

### **Error: "Email not confirmed"**

**Causa:** El usuario no está verificado

**Solución:**
```sql
UPDATE auth.users
SET email_confirmed_at = NOW()
WHERE email = 'demo@landingpage.ec';
```

### **Error: "User not found"**

**Causa:** El usuario no existe en Supabase

**Solución:** Crear el usuario con la Opción B (arriba)

---

## 📞 **Resumen Rápido**

1. **Ejecuta este SQL** (con TU email real):
```sql
SELECT email, email_confirmed_at 
FROM auth.users 
WHERE email = 'tu-email@ejemplo.com';
```

2. **Edita** `/components/LoginPage.tsx` líneas ~52-53:
```typescript
const demoEmail = 'tu-email@ejemplo.com';  // ← Email del query
const demoPassword = 'tu-contraseña';       // ← Tu contraseña real
```

3. **Guarda** el archivo

4. **Prueba** yendo a `/login` y haciendo clic en "🚀 Acceso Demo Rápido"

5. ✅ **Listo!** Deberías entrar al dashboard automáticamente

---

¡Ahora puedes acceder fácilmente sin necesidad de registro mientras resuelves los problemas con Supabase! 🎉
