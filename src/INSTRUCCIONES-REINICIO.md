# 🚀 INSTRUCCIONES DE REINICIO - LandingPage.ec

## ⚠️ IMPORTANTE: Lee todo antes de comenzar

Este proceso **borrará TODOS los datos** de tu base de datos y la recreará desde cero sin verificación de email.

---

## 📋 PASO A PASO

### ✅ PASO 1: Abrir SQL Editor en Supabase

1. Abre tu navegador
2. Ve a: `https://supabase-accountants-landing.bnex.cloud/project/default`
3. Inicia sesión si es necesario
4. En el **menú lateral izquierdo**, busca el ícono de **SQL** o **SQL Editor**
5. Haz clic en **"New query"** o **"Nueva consulta"**

---

### ✅ PASO 2: Copiar el Script SQL

1. En tu editor de código (VS Code, etc.), abre el archivo:
   ```
   /database/reset-database.sql
   ```

2. **Selecciona TODO el contenido** (Ctrl+A o Cmd+A)

3. **Copia todo** (Ctrl+C o Cmd+C)

---

### ✅ PASO 3: Ejecutar el Script

1. En el SQL Editor de Supabase, **pega el script** (Ctrl+V o Cmd+V)

2. Verifica que se pegó correctamente (deberías ver mucho texto SQL)

3. Haz clic en el botón **"Run"** ▶️ (generalmente arriba a la derecha)

4. **Espera** entre 5-15 segundos mientras se ejecuta

5. Al terminar, verás varios resultados en la parte inferior:
   - ✅ Tablas creadas
   - ✅ Políticas configuradas
   - ✅ Triggers activos
   - ✅ Lista de usuarios

---

### ✅ PASO 4: Verificar que Funcionó

Al final del resultado deberías ver:

```
📊 Tablas creadas:
- profiles
- landing_pages  
- payments

🔐 Políticas RLS:
- authenticated_select_own_profile
- authenticated_update_own_profile
- (etc...)

🔧 Triggers:
- on_auth_user_created
- set_profiles_updated_at
- (etc...)
```

Si ves esto, **¡perfecto!** La base de datos está lista.

---

### ✅ PASO 5: Limpiar Aplicación

1. En tu aplicación web, presiona **F12** para abrir DevTools

2. Ve a la pestaña **"Application"** o **"Aplicación"**

3. En el menú lateral izquierdo, busca **"Local Storage"**

4. Haz clic derecho en tu dominio

5. Selecciona **"Clear"** o **"Limpiar"**

6. **Cierra las DevTools** (F12 nuevamente)

7. **Recarga la página** (F5 o Ctrl+R)

---

### ✅ PASO 6: Probar Registro

1. Ve a la página de **registro**

2. Completa el formulario:
   - **Email**: `prueba@test.com`
   - **Contraseña**: `Test123456!`
   - **Nombre completo**: `Usuario de Prueba`
   - **Nombre del negocio**: (déjalo vacío o pon algo)

3. Haz clic en **"Registrarse"**

4. **Deberías ser redirigido al dashboard INMEDIATAMENTE**
   - ❌ NO debería pedirte confirmar email
   - ✅ Deberías estar logueado automáticamente

---

### ✅ PASO 7: Probar Login

1. **Cierra sesión** (si estás logueado)

2. Ve a la página de **login**

3. Ingresa:
   - **Email**: `prueba@test.com`
   - **Contraseña**: `Test123456!`

4. Haz clic en **"Iniciar sesión"**

5. **Deberías entrar al dashboard sin problemas**

---

## 🐛 Solución de Problemas

### ❌ Error: "Database error querying schema"

**Solución:**
1. Ve al SQL Editor
2. Ejecuta este comando:
   ```sql
   UPDATE auth.users 
   SET email_confirmed_at = NOW()
   WHERE email_confirmed_at IS NULL;
   ```
3. Borra localStorage
4. Recarga
5. Intenta hacer login de nuevo

---

### ❌ Error: "Email not confirmed"

**Solución:**
1. Ve al SQL Editor
2. Ejecuta:
   ```sql
   SELECT email, email_confirmed_at FROM auth.users;
   ```
3. Si `email_confirmed_at` es `null`, ejecuta:
   ```sql
   UPDATE auth.users 
   SET email_confirmed_at = NOW()
   WHERE email = 'TU_EMAIL_AQUI';
   ```
4. Intenta hacer login de nuevo

---

### ❌ Error: "No se pudo crear el perfil"

**Solución:**
1. Verifica que el trigger existe:
   ```sql
   SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
   ```
2. Si no existe, ejecuta de nuevo el script completo

---

### ❌ Sigue sin funcionar

**Opciones:**

1. **Opción A: Ejecutar solo la parte de confirmación**
   ```sql
   -- Confirmar todos los usuarios
   UPDATE auth.users 
   SET email_confirmed_at = NOW(),
       confirmation_token = NULL,
       confirmation_sent_at = NULL;
   
   -- Verificar
   SELECT email, email_confirmed_at FROM auth.users;
   ```

2. **Opción B: Verificar políticas RLS**
   ```sql
   -- Ver políticas
   SELECT * FROM pg_policies WHERE schemaname = 'public';
   
   -- Si no hay políticas, ejecuta de nuevo el script
   ```

3. **Opción C: Reintentar desde cero**
   - Ejecuta el script completo otra vez
   - Borra localStorage
   - Recarga la página
   - Registra un usuario nuevo con un email diferente

---

## 📞 Contacto

Si después de seguir estos pasos sigue sin funcionar, comparte:

1. El **error exacto** que aparece en la consola (F12 → Console)
2. El **resultado** de ejecutar:
   ```sql
   SELECT email, email_confirmed_at FROM auth.users;
   ```
3. El **resultado** de ejecutar:
   ```sql
   SELECT * FROM pg_policies WHERE schemaname = 'public';
   ```

---

## ✅ Checklist Final

Antes de decir que "no funciona", verifica:

- [ ] Ejecuté el script SQL completo
- [ ] Vi los resultados de verificación al final
- [ ] Borré el localStorage (F12 → Application → Clear)
- [ ] Recargué la página (F5)
- [ ] Probé con un email nuevo que no haya usado antes
- [ ] Revisé la consola (F12) en busca de errores

---

## 🎉 ¡Listo!

Si todo salió bien, ahora tienes:

✅ Base de datos limpia y configurada
✅ Sin verificación de email
✅ Login instantáneo después de registro
✅ Perfiles creados automáticamente
✅ RLS configurado correctamente
✅ Todo funcionando sin errores

**¡A desarrollar! 🚀**
