# Sistema de Routing - LandingPage.ec

## 📋 Descripción General

Este documento describe el sistema de routing implementado en la plataforma LandingPage.ec, incluyendo rutas públicas, privadas, autenticación y navegación.

---

## 🗺️ Mapa de Rutas

### **Rutas Públicas** (Accesibles sin autenticación)

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `LandingPage` | Página principal de marketing |
| `/forgot-password` | `ForgotPasswordPage` | Solicitar recuperación de contraseña |
| `/reset-password` | `ResetPasswordPage` | Crear nueva contraseña |

### **Rutas de Autenticación** (Redirigen al dashboard si ya estás logueado)

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/login` | `LoginPage` | Inicio de sesión |
| `/register` | `RegisterPage` | Registro de nueva cuenta |

### **Rutas Privadas** (Requieren autenticación)

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/dashboard` | `DashboardPage` | Panel principal del usuario |

### **Rutas Especiales**

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `*` (404) | `NotFoundPage` | Página no encontrada |

---

## 🔐 Sistema de Autenticación

### **AuthContext** (`/contexts/AuthContext.tsx`)

Proporciona el estado global de autenticación en toda la aplicación.

**Estado:**
```typescript
{
  user: User | null,           // Datos del usuario actual
  isAuthenticated: boolean,    // Estado de autenticación
  isLoading: boolean,          // Cargando verificación
  login: Function,             // Iniciar sesión
  register: Function,          // Registrar usuario
  logout: Function,            // Cerrar sesión
  updateUser: Function         // Actualizar datos de usuario
}
```

**Uso:**
```typescript
import { useAuth } from './contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth();
  
  if (isAuthenticated) {
    return <p>Hola {user.fullName}</p>;
  }
  
  return <button onClick={() => login(email, password)}>Login</button>;
}
```

### **Persistencia de Sesión**

- Los datos del usuario se guardan en `localStorage` bajo la clave `user`
- El token JWT se guarda en `localStorage` bajo la clave `token`
- Al recargar la página, el estado se restaura automáticamente

---

## 🛡️ Componentes de Protección de Rutas

### **1. PrivateRoute** (`/components/routing/PrivateRoute.tsx`)

Protege rutas que solo deben ser accesibles por usuarios autenticados.

**Comportamiento:**
- ✅ Si el usuario está autenticado → Muestra el contenido
- ❌ Si NO está autenticado → Redirige a `/login`
- ⏳ Mientras verifica → Muestra pantalla de carga

**Uso:**
```tsx
<Route 
  path="/dashboard" 
  element={
    <PrivateRoute>
      <DashboardPage />
    </PrivateRoute>
  } 
/>
```

### **2. PublicRoute** (`/components/routing/PublicRoute.tsx`)

Rutas de autenticación que redirigen al dashboard si ya estás logueado.

**Comportamiento:**
- ✅ Si NO está autenticado → Muestra el contenido (login/register)
- ❌ Si está autenticado → Redirige a `/dashboard`
- ⏳ Mientras verifica → Muestra pantalla de carga

**Uso:**
```tsx
<Route 
  path="/login" 
  element={
    <PublicRoute redirectTo="/dashboard">
      <LoginPage />
    </PublicRoute>
  } 
/>
```

---

## 🔄 Flujos de Navegación

### **Flujo de Registro**
```
1. Usuario visita /register
2. Completa el formulario
3. Se crea cuenta y guarda en localStorage
4. AuthContext actualiza estado isAuthenticated = true
5. Redirige automáticamente a /dashboard
```

### **Flujo de Login**
```
1. Usuario visita /login
2. Ingresa credenciales
3. Se valida y guarda en localStorage
4. AuthContext actualiza estado
5. Redirige a /dashboard
```

### **Flujo de Logout**
```
1. Usuario hace clic en "Cerrar Sesión"
2. Se ejecuta logout() del AuthContext
3. Se elimina user y token de localStorage
4. isAuthenticated = false
5. PrivateRoute detecta cambio y redirige a /login
```

### **Flujo de Recuperación de Contraseña**
```
1. /login → Click "Olvidaste tu contraseña?"
2. /forgot-password → Ingresa email
3. Recibe confirmación (simulada)
4. Click en enlace del email (simulado)
5. /reset-password → Crea nueva contraseña
6. Redirige a /login
7. Puede iniciar sesión con nueva contraseña
```

---

## 📱 Navegación Programática

### **Usando useNavigate**
```typescript
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();
  
  const handleSuccess = () => {
    navigate('/dashboard');
  };
  
  const goBack = () => {
    navigate(-1); // Ir a página anterior
  };
}
```

### **Usando Link**
```tsx
import { Link } from 'react-router-dom';

<Link to="/dashboard">Ir al Dashboard</Link>
<Link to="/login" className="btn">Iniciar Sesión</Link>
```

---

## 🚀 Añadir Nuevas Rutas

### **Ruta Pública**
```tsx
// En App.tsx
<Route path="/nueva-ruta" element={<NuevoComponente />} />
```

### **Ruta Privada**
```tsx
// En App.tsx
<Route 
  path="/nueva-ruta-privada" 
  element={
    <PrivateRoute>
      <NuevoComponente />
    </PrivateRoute>
  } 
/>
```

### **Ruta de Autenticación**
```tsx
// En App.tsx (redirige si ya está logueado)
<Route 
  path="/nueva-auth" 
  element={
    <PublicRoute redirectTo="/dashboard">
      <NuevoComponente />
    </PublicRoute>
  } 
/>
```

---

## 🎯 Próximas Mejoras

- [ ] Rutas con parámetros dinámicos (`/site/:id`)
- [ ] Breadcrumbs automáticos
- [ ] Rutas basadas en roles (admin, user, etc.)
- [ ] Layouts anidados
- [ ] Lazy loading de componentes
- [ ] Caché de navegación
- [ ] Historial de navegación
- [ ] Deep linking

---

## 📁 Estructura de Archivos

```
/
├── App.tsx                          # Configuración principal de rutas
├── contexts/
│   └── AuthContext.tsx              # Contexto de autenticación
├── components/
│   ├── routing/
│   │   ├── PrivateRoute.tsx         # Rutas protegidas
│   │   ├── PublicRoute.tsx          # Rutas públicas
│   │   └── index.ts                 # Exportaciones
│   ├── LandingPage.tsx              # Página principal
│   ├── LoginPage.tsx                # Login
│   ├── RegisterPage.tsx             # Registro
│   ├── ForgotPasswordPage.tsx       # Recuperar contraseña
│   ├── ResetPasswordPage.tsx        # Nueva contraseña
│   ├── NotFoundPage.tsx             # 404
│   └── dashboard/
│       └── DashboardPage.tsx        # Dashboard principal
└── ROUTING.md                       # Este documento
```

---

## 🔧 Mantenimiento

### **Verificar Rutas Rotas**
1. Revisar que todos los Links usen rutas existentes
2. Verificar redirecciones
3. Comprobar que PublicRoute y PrivateRoute funcionen

### **Testing de Rutas**
```bash
# Verificar cada ruta manualmente:
- / → ✅ Landing visible
- /login → ✅ Redirige a /dashboard si autenticado
- /register → ✅ Redirige a /dashboard si autenticado
- /dashboard → ✅ Redirige a /login si NO autenticado
- /ruta-invalida → ✅ Muestra 404
```

---

**Última actualización:** Diciembre 2024  
**Versión:** 1.0
