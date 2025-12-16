# 🚀 LandingPage.ec

Plataforma web orientada a profesionales contadores que ofrece servicios de creación de landing pages.

## 📊 Estado del Proyecto

- **Landing Page Pública**: ✅ 100% Completa
- **Sistema de Autenticación**: ✅ 90% Completo (sin verificación de email)
- **Dashboard**: ✅ 100% Completo
- **Sistema de Pagos**: ✅ 100% Completo (Stripe + PayPhone)
- **Progreso Total**: 🎯 85%

---

## 🎨 Diseño

- **Paleta de Colores**:
  - Teal principal: `#218089`
  - Slate oscuro: `#134252`
  - Accent rojo: `#ff5459`
  - Gradientes: teal-cyan

- **Estilo**: Elegante, minimalista, profesional, orientado al sector contable

---

## 💰 Planes de Precios

1. **Plantillas Automáticas**: $150 USD
2. **Personalizadas**: $500-1500 USD
3. **Diseño Custom**: $2000-5000 USD

---

## 🗄️ Base de Datos

### 🆕 REINICIO COMPLETO

**¿Quieres empezar de cero sin verificación de email?**

👉 **[Sigue estas instrucciones](./INSTRUCCIONES-REINICIO.md)**

### 🔧 Fix Rápido (sin borrar datos)

**¿Solo quieres desactivar la verificación de email?**

1. Ve al SQL Editor de Supabase
2. Ejecuta el script: `/database/quick-fix-email-confirmation.sql`
3. Borra localStorage
4. Recarga la página

### 📚 Documentación Completa

- [README de la Base de Datos](./database/README.md)
- [Script de Reinicio Completo](./database/reset-database.sql)
- [Fix Rápido de Email](./database/quick-fix-email-confirmation.sql)

---

## 🏗️ Estructura del Proyecto

```
/
├── App.tsx                          # Componente principal
├── components/                      # Componentes de la aplicación
│   ├── auth/                       # Componentes de autenticación
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   └── ProtectedRoute.tsx
│   ├── dashboard/                  # Componentes del dashboard
│   │   ├── DashboardLayout.tsx
│   │   ├── DashboardHome.tsx
│   │   ├── MyLandingPages.tsx
│   │   └── CreateLandingPage.tsx
│   └── landing/                    # Landing page pública
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── Pricing.tsx
│       └── Footer.tsx
├── contexts/                        # React Context
│   └── AuthContext.tsx             # Contexto de autenticación
├── lib/                            # Librerías y utilidades
│   └── supabase/                   # Configuración de Supabase
│       ├── client.ts               # Cliente de Supabase
│       ├── auth.ts                 # Funciones de autenticación
│       └── types.ts                # Tipos TypeScript
├── database/                        # Scripts SQL
│   ├── README.md
│   ├── reset-database.sql
│   └── quick-fix-email-confirmation.sql
└── styles/                         # Estilos globales
    └── globals.css
```

---

## 🔐 Autenticación

### Características

- ✅ Registro sin verificación de email
- ✅ Login instantáneo
- ✅ Perfiles creados automáticamente
- ✅ Row Level Security (RLS) configurado
- ✅ Protección de rutas

### Flujo de Registro

1. Usuario se registra con email, contraseña y nombre completo
2. El trigger `on_auth_user_created` crea el perfil automáticamente
3. Usuario puede hacer login inmediatamente
4. Se redirige al dashboard

### Flujo de Login

1. Usuario ingresa email y contraseña
2. Supabase Auth valida credenciales
3. Se obtiene el perfil del usuario
4. Se redirige al dashboard

---

## 📦 Instalación

### Prerrequisitos

- Node.js 18+
- Cuenta de Supabase configurada

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPO]
   cd landingpage-ec
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crea un archivo `.env` con:
   ```env
   VITE_SUPABASE_URL=https://supabase-accountants-landing.bnex.cloud
   VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
   ```

4. **Configurar la base de datos**
   
   👉 **[Sigue las instrucciones de reinicio](./INSTRUCCIONES-REINICIO.md)**

5. **Iniciar el proyecto**
   ```bash
   npm run dev
   ```

6. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

---

## 🧪 Pruebas

### Probar Registro

1. Ve a `/register`
2. Completa el formulario:
   - Email: `test@example.com`
   - Contraseña: `Test123456!`
   - Nombre: `Usuario de Prueba`
3. Haz clic en "Registrarse"
4. Deberías ser redirigido al dashboard automáticamente

### Probar Login

1. Ve a `/login`
2. Ingresa las credenciales del usuario de prueba
3. Haz clic en "Iniciar sesión"
4. Deberías entrar al dashboard

---

## 🐛 Solución de Problemas

### Error: "Database error querying schema"

**Causa**: Problemas con las políticas RLS o triggers

**Solución**:
1. Ejecuta el script de reinicio completo
2. O ejecuta el quick-fix de confirmación de email

### Error: "Email not confirmed"

**Causa**: El usuario no tiene `email_confirmed_at` configurado

**Solución**:
```sql
UPDATE auth.users 
SET email_confirmed_at = NOW()
WHERE email = 'tu_email@example.com';
```

### El perfil no se crea automáticamente

**Causa**: El trigger `on_auth_user_created` no está funcionando

**Solución**:
1. Verifica que el trigger existe:
   ```sql
   SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
   ```
2. Si no existe, ejecuta el script de reinicio

---

## 📚 Tecnologías

- **Frontend**: React + TypeScript + Vite
- **Estilos**: Tailwind CSS
- **Autenticación**: Supabase Auth
- **Base de Datos**: PostgreSQL (Supabase)
- **Pagos**: Stripe + PayPhone
- **Automatización**: N8N (planificado)

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es privado y confidencial.

---

## 📞 Contacto

Para soporte o consultas sobre el proyecto, contacta al equipo de desarrollo.

---

## ✅ Checklist de Configuración Inicial

- [ ] Clonar repositorio
- [ ] Instalar dependencias (`npm install`)
- [ ] Configurar variables de entorno (`.env`)
- [ ] Ejecutar script de reinicio de base de datos
- [ ] Verificar que todos los usuarios están confirmados
- [ ] Probar registro de usuario nuevo
- [ ] Probar login con usuario existente
- [ ] Verificar acceso al dashboard
- [ ] Limpiar localStorage si hay problemas
- [ ] Revisar consola del navegador para errores

---

## 🎯 Próximos Pasos

1. ✅ Completar sistema de autenticación (sin verificación de email)
2. ⏳ Integrar creación de landing pages
3. ⏳ Implementar chatbot con OpenAI
4. ⏳ Configurar automatización con N8N
5. ⏳ Testing completo
6. ⏳ Deployment a producción

---

**Última actualización**: Diciembre 2024
