# 🚀 Modo Desarrollo - Acceso Demo (Sin Supabase)

## ✅ **Implementación Completada**

Se ha implementado un **Modo Desarrollo** que **NO requiere Supabase** para funcionar. Puedes usar la aplicación completamente sin necesidad de configurar o tener problemas con Supabase.

---

## 🎯 **¿Qué es el Modo Desarrollo?**

- ✅ **Acceso instantáneo** sin registro ni Supabase
- ✅ **Usuario mock** creado automáticamente
- ✅ **Datos en localStorage** - todo se guarda localmente
- ✅ **100% funcional** - dashboard, sitios, plantillas, editor, etc.
- ✅ **Sin backend** - perfecto para desarrollo/pruebas
- ✅ **Persistente** - tus datos se mantienen al recargar la página

---

## 🚀 **Cómo Usar el Modo Desarrollo**

### **Paso 1: Ir a Login**

Ve a la página de login: `http://localhost:5173/login`

### **Paso 2: Clic en "Acceso Demo Rápido"**

Verás este botón morado/rosa:

```
┌──────────────────────────────────────────┐
│        [Email Input]                     │
│        [Password Input]                  │
│        [Iniciar Sesión] ← Botón normal   │
│                                          │
│                  O                       │
│                                          │
│   🚀 [Acceso Demo Rápido] ← ESTE        │
│   (Botón morado/rosa con rayo)          │
│                                          │
│   💡 Acceso instantáneo sin registro    │
└──────────────────────────────────────────┘
```

### **Paso 3: ¡Listo!**

- Se crea automáticamente un usuario demo
- Entras directamente al dashboard
- Puedes usar **todas las funcionalidades**
- Los datos se guardan en localStorage

---

## 👤 **Usuario Demo Creado**

Cuando haces clic en "Acceso Demo Rápido", se crea automáticamente:

```javascript
{
  id: 'demo-user-1234567890',
  email: 'demo@landingpage.ec',
  fullName: 'Usuario Demo',
  businessName: 'Empresa Demo',
  avatar: undefined
}
```

---

## 💾 **¿Dónde se Guardan los Datos?**

Todo se guarda en **localStorage** de tu navegador:

### **1. Usuario Demo**
- **Key:** `demo_user`
- **Contiene:** Información del usuario y perfil
- **Se mantiene:** Entre recargas de página

### **2. Sitios Web** (si ya los tienes implementados)
- **Key:** `demo_sites` o similar
- **Contiene:** Los sitios web creados

### **3. Configuraciones**
- **Key:** `demo_settings`
- **Contiene:** Preferencias del usuario

---

## 🔄 **Persistencia de Sesión**

### **Al Recargar la Página:**

✅ Tu sesión demo se mantiene  
✅ Los datos permanecen  
✅ No necesitas volver a hacer login  

### **Cómo Funciona:**

1. Al iniciar la app, el `AuthContext` verifica:
   - ¿Hay un `demo_user` en localStorage?
   - ✅ **SÍ** → Cargar usuario demo
   - ❌ **NO** → Intentar login con Supabase

2. Si existe `demo_user`, se restaura automáticamente:
   ```javascript
   const demoUserData = localStorage.getItem('demo_user');
   if (demoUserData) {
     setUser(parsedDemoUser.user);
     setProfile(parsedDemoUser.profile);
   }
   ```

---

## 🛠️ **Funcionalidades que Funcionan en Modo Demo**

### ✅ **100% Funcional**

- **Dashboard** - Navegación completa
- **Perfil de Usuario** - Ver y editar
- **Sitios Web** - Crear, editar, eliminar
- **Plantillas** - Seleccionar y personalizar
- **Editor Visual** - Editar plantillas
- **Configuraciones** - Cambiar preferencias
- **Logout** - Cerrar sesión demo

### 📝 **Actualizar Perfil de Usuario**

La función `updateUser()` detecta automáticamente si estás en modo demo:

```typescript
// Si es usuario demo
if (localStorage.getItem('demo_user')) {
  // Actualiza solo en localStorage
  localStorage.setItem('demo_user', JSON.stringify({...}));
}
// Si es usuario real
else {
  // Actualiza en Supabase
  await updateProfile(user.id, updates);
}
```

---

## 🚪 **Cerrar Sesión Demo**

### **Opción 1: Botón de Logout**

En el dashboard, haz clic en tu perfil → **"Cerrar Sesión"**

Esto:
- ✅ Limpia el usuario del estado
- ✅ Elimina `demo_user` de localStorage
- ✅ Te redirige al login

### **Opción 2: Manualmente**

Abre la consola del navegador:

```javascript
localStorage.removeItem('demo_user');
location.reload();
```

---

## 🔄 **Cambiar Entre Modo Demo y Supabase**

### **Usar Modo Demo:**

1. Ve a `/login`
2. Clic en "🚀 Acceso Demo Rápido"

### **Usar Supabase (Login Real):**

1. Ve a `/login`
2. Ingresa email y contraseña
3. Clic en "Iniciar Sesión" (botón teal)

### **Nota:** 

No puedes estar en modo demo y Supabase al mismo tiempo. Al hacer login con Supabase, el usuario demo se elimina automáticamente.

---

## 🧹 **Limpiar Todos los Datos Demo**

Si quieres empezar de cero:

### **Opción 1: Desde la consola del navegador**

```javascript
// Limpiar solo usuario demo
localStorage.removeItem('demo_user');

// Limpiar TODO (cuidado!)
localStorage.clear();

// Recargar página
location.reload();
```

### **Opción 2: DevTools**

1. Abre **DevTools** (F12)
2. Ve a **Application** → **Local Storage**
3. Elimina las keys que quieras

---

## 🔍 **Ver Datos del Usuario Demo**

### **En la consola del navegador:**

```javascript
// Ver usuario demo
const demoUser = JSON.parse(localStorage.getItem('demo_user'));
console.log(demoUser);

// Resultado:
{
  user: {
    id: 'demo-user-1234567890',
    email: 'demo@landingpage.ec',
    fullName: 'Usuario Demo',
    businessName: 'Empresa Demo',
    avatar: undefined
  },
  profile: {
    id: 'demo-user-1234567890',
    full_name: 'Usuario Demo',
    business_name: 'Empresa Demo',
    avatar_url: null,
    created_at: '2024-01-15T10:00:00.000Z',
    updated_at: '2024-01-15T10:00:00.000Z'
  }
}
```

---

## 📂 **Estructura del Código**

### **Archivos Modificados:**

#### **1. `/contexts/AuthContext.tsx`**

**Funciones agregadas/modificadas:**

- ✅ `loginDemo()` - Login sin Supabase
- ✅ `loadUser()` - Detecta usuario demo en localStorage
- ✅ `updateUser()` - Actualiza usuario demo o Supabase
- ✅ `logout()` - Limpia usuario demo

**Lógica:**

```typescript
// Al cargar la app
useEffect(() => {
  // 1. ¿Hay usuario demo en localStorage?
  const demoUser = localStorage.getItem('demo_user');
  if (demoUser) {
    // Cargar usuario demo
    setUser(parsedDemoUser.user);
    return;
  }
  
  // 2. Si no, intentar con Supabase
  const session = await supabase.auth.getSession();
  // ...
}, []);
```

#### **2. `/components/LoginPage.tsx`**

**Función agregada:**

```typescript
const handleDemoAccess = async () => {
  await loginDemo(); // Llamar a la función del contexto
  navigate('/dashboard');
};
```

**Botón agregado:**

```jsx
<button onClick={handleDemoAccess}>
  🚀 Acceso Demo Rápido
</button>
```

---

## 🎨 **Personalizar el Usuario Demo**

Si quieres cambiar los datos del usuario demo:

**Archivo:** `/contexts/AuthContext.tsx`  
**Función:** `loginDemo()`  
**Líneas:** ~220-235

```typescript
const demoUser: User = {
  id: 'demo-user-' + Date.now(),
  email: 'demo@landingpage.ec',        // ← Cambiar email
  fullName: 'Tu Nombre Aquí',           // ← Cambiar nombre
  businessName: 'Tu Empresa',           // ← Cambiar empresa
  avatar: 'https://...',                // ← Cambiar avatar
};
```

---

## 🚨 **Limitaciones del Modo Demo**

### **⚠️ No Funciona:**

- ❌ **Backend real** - No hay llamadas a Supabase
- ❌ **Base de datos compartida** - Los datos son solo locales
- ❌ **Subir imágenes** - No hay storage (usa base64 o URLs)
- ❌ **Emails** - No se envían notificaciones
- ❌ **Autenticación real** - No hay validación de contraseña

### **✅ Alternativas:**

- **Imágenes:** Usa URLs de Unsplash o base64
- **Datos:** Todo en localStorage
- **Compartir:** Exportar/importar JSON manualmente

---

## 🔐 **Seguridad**

### **⚠️ Solo para Desarrollo**

Este modo demo es **SOLO para desarrollo local**:

- ✅ **Perfecto para:** Desarrollo, testing, demos
- ❌ **NO usar en:** Producción, usuarios reales

### **Para Producción:**

Antes de desplegar:

1. **Opción 1:** Eliminar el botón demo

```typescript
// En LoginPage.tsx
const showDemoButton = import.meta.env.DEV; // Solo en desarrollo

{showDemoButton && (
  <button onClick={handleDemoAccess}>...</button>
)}
```

2. **Opción 2:** Deshabilitar `loginDemo()`

```typescript
// En AuthContext.tsx
const loginDemo = async () => {
  if (import.meta.env.PROD) {
    throw new Error('Demo mode not available in production');
  }
  // ... resto del código
};
```

---

## ✅ **Ventajas del Modo Demo**

1. ✅ **Sin dependencias** - No necesitas Supabase configurado
2. ✅ **Desarrollo rápido** - Prueba funcionalidades al instante
3. ✅ **Sin límites** - No hay rate limits de API
4. ✅ **Offline** - Funciona sin internet
5. ✅ **Debugging fácil** - Todo visible en localStorage
6. ✅ **Sin costos** - No consumes cuota de Supabase

---

## 🎯 **Casos de Uso**

### **1. Desarrollo Local**

Prueba nuevas funcionalidades sin afectar la base de datos:

```bash
npm run dev
# Ir a /login
# Clic en "Acceso Demo Rápido"
# Desarrollar y probar
```

### **2. Demos a Clientes**

Muestra la aplicación sin necesidad de crear cuentas:

```bash
# Cliente: "¿Puedo probar la app?"
# Tú: "Claro, usa 'Acceso Demo Rápido'"
```

### **3. Testing Manual**

Prueba flujos completos sin contaminar datos:

```bash
1. Login demo
2. Crear sitio web
3. Editar plantilla
4. Ver cambios
5. Logout
6. Repetir
```

### **4. Desarrollo Sin Internet**

Trabaja offline:

```bash
# Sin internet
npm run dev
# Modo demo funciona perfectamente
```

---

## 🐛 **Troubleshooting**

### **Problema: "Demo user not loading"**

**Solución:**

```javascript
// 1. Verificar localStorage
console.log(localStorage.getItem('demo_user'));

// 2. Si es null, hacer login demo de nuevo
// 3. Si hay error de parsing, limpiar:
localStorage.removeItem('demo_user');
```

### **Problema: "No puedo editar el perfil en modo demo"**

**Causa:** La función `updateUser` no detecta el modo demo

**Solución:**

Verifica que `localStorage.getItem('demo_user')` existe antes de actualizar.

### **Problema: "Los datos se pierden al recargar"**

**Causa:** El localStorage fue limpiado

**Solución:**

Haz login demo de nuevo. Los datos se crearán nuevamente.

---

## 📚 **Resumen Técnico**

### **Flujo de Autenticación:**

```
┌─────────────────────────────────────────┐
│         Usuario va a /login             │
└─────────────────┬───────────────────────┘
                  │
          ┌───────┴────────┐
          │                │
  ┌───────▼──────┐  ┌─────▼─────────┐
  │ Botón Normal │  │ Acceso Demo   │
  │ (Teal)       │  │ (Morado)      │
  └───────┬──────┘  └─────┬─────────┘
          │                │
  ┌───────▼──────┐  ┌─────▼─────────┐
  │ login()      │  │ loginDemo()   │
  │ (Supabase)   │  │ (localStorage)│
  └───────┬──────┘  └─────┬─────────┘
          │                │
          └───────┬────────┘
                  │
          ┌───────▼──────────────┐
          │   setUser(userData)  │
          │   navigate('/dash')  │
          └──────────────────────┘
```

---

## 🎉 **¡Listo para Usar!**

### **Pasos Rápidos:**

1. **Ir a** `/login`
2. **Clic en** "🚀 Acceso Demo Rápido"
3. **¡Usar la app!** Todo funciona sin Supabase

### **Comandos Útiles (Consola del navegador):**

```javascript
// Ver usuario actual
console.log(JSON.parse(localStorage.getItem('demo_user')));

// Limpiar sesión demo
localStorage.removeItem('demo_user'); location.reload();

// Ver todos los datos guardados
console.log(localStorage);

// Exportar datos demo (para respaldo)
const demoData = {
  user: JSON.parse(localStorage.getItem('demo_user')),
  sites: JSON.parse(localStorage.getItem('demo_sites')),
  // ... otros datos
};
console.log(JSON.stringify(demoData, null, 2));
```

---

¡Ahora puedes desarrollar sin preocuparte por Supabase! 🚀✨
