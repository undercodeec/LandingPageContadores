-- ============================================
-- ⚡ CONFIRMAR TODOS LOS USUARIOS INMEDIATAMENTE
-- Ejecuta esto para poder hacer login SIN cambiar el servidor
-- ============================================

-- Confirmar TODOS los usuarios (existentes y que se crearon ahora)
UPDATE auth.users 
SET email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
    confirmation_token = NULL,
    confirmation_sent_at = NULL,
    email_change_confirm_status = 0
WHERE email_confirmed_at IS NULL
   OR confirmation_token IS NOT NULL;

-- Ver resultado
SELECT 
    '👤 ' || email as usuario,
    created_at as registrado,
    email_confirmed_at as confirmado,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ LISTO PARA LOGIN'
        ELSE '❌ AÚN BLOQUEADO'
    END as estado
FROM auth.users
ORDER BY created_at DESC;

-- Resumen
SELECT 
    '
    ╔════════════════════════════════════════╗
    ║  ✅ USUARIOS CONFIRMADOS              ║
    ╚════════════════════════════════════════╝
    
    Total usuarios: ' || COUNT(*) || '
    Confirmados: ' || COUNT(*) FILTER (WHERE email_confirmed_at IS NOT NULL) || '
    Pendientes: ' || COUNT(*) FILTER (WHERE email_confirmed_at IS NULL) || '
    
    ' || CASE 
        WHEN COUNT(*) FILTER (WHERE email_confirmed_at IS NULL) = 0 
        THEN '✅ ¡TODOS CONFIRMADOS! Ahora puedes hacer login'
        ELSE '⚠️ Aún hay usuarios sin confirmar. Ejecuta este script de nuevo.'
    END || '
    
    🎯 PRÓXIMOS PASOS:
    
    1. Ve a tu aplicación web
    2. Presiona F12 → Application → Local Storage → Clear
    3. Recarga (F5)
    4. Ve a /login
    5. Ingresa:
       Email: (el email que registraste)
       Password: (tu contraseña)
    6. ✅ ¡Deberías poder entrar!
    
    ⚠️ IMPORTANTE:
    Cada vez que registres un usuario nuevo, tendrás que:
    - Ejecutar este script de nuevo
    - O cambiar la configuración del servidor (ver FIX-SERVER-CONFIG.md)
    
    ' as resumen
FROM auth.users;

-- ============================================
-- 📝 PARA CONFIRMAR UN USUARIO ESPECÍFICO
-- ============================================

-- Descomenta y cambia el email:
-- UPDATE auth.users 
-- SET email_confirmed_at = NOW(),
--     confirmation_token = NULL,
--     confirmation_sent_at = NULL
-- WHERE email = 'TU_EMAIL_AQUI@example.com';

-- ============================================
-- ✅ SCRIPT COMPLETADO
-- ============================================
