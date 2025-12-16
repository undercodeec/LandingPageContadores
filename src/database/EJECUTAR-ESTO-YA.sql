-- ============================================
-- ⚡⚡⚡ COPIAR Y PEGAR ESTO AHORA ⚡⚡⚡
-- ============================================

-- Confirmar TODOS los usuarios inmediatamente
UPDATE auth.users 
SET 
    email_confirmed_at = NOW(),
    confirmation_token = NULL,
    confirmation_sent_at = NULL,
    email_change_confirm_status = 0
WHERE email_confirmed_at IS NULL;

-- Ver el resultado
SELECT 
    '👤 ' || email as usuario,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ LISTO PARA LOGIN'
        ELSE '❌ BLOQUEADO'
    END as estado,
    email_confirmed_at as confirmado_en
FROM auth.users
ORDER BY created_at DESC;

-- Mensaje de éxito
SELECT 
    '
    ╔══════════════════════════════════════╗
    ║  ✅ USUARIOS CONFIRMADOS            ║
    ╚══════════════════════════════════════╝
    
    🎯 AHORA HAZ ESTO:
    
    1. F12 (abrir DevTools)
    2. Application → Local Storage → Clear
    3. F5 (recargar página)
    4. Ve a /login
    5. Ingresa tu email y password
    6. ✅ Deberías poder entrar
    
    ⚠️ IMPORTANTE:
    Esto es temporal. Cada nuevo usuario necesitará
    que ejecutes este SQL de nuevo.
    
    Para solución permanente:
    Lee /FIX-CON-TUS-CREDENCIALES.md
    
    ' as instrucciones;
