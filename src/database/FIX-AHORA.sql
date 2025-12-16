-- ============================================
-- ⚡ FIX INSTANTÁNEO - Confirmar todos los usuarios
-- Ejecuta esto AHORA en el SQL Editor de Supabase
-- ============================================

-- 1. Confirmar TODOS los usuarios
UPDATE auth.users 
SET 
    email_confirmed_at = NOW(),
    confirmation_token = NULL,
    confirmation_sent_at = NULL,
    email_change_confirm_status = 0
WHERE email_confirmed_at IS NULL;

-- 2. Verificar resultado
SELECT 
    email,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ CONFIRMADO - Listo para login'
        ELSE '❌ PROBLEMA'
    END as estado,
    created_at
FROM auth.users
ORDER BY created_at DESC;

-- ============================================
-- ✅ Ahora haz esto:
-- 1. F12 → Application → Local Storage → Clear
-- 2. F5 (recargar)
-- 3. Ve a /login
-- 4. Ingresa tu email y password
-- 5. ✅ Debería funcionar
-- ============================================
