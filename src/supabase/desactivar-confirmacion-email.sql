-- ============================================
-- DESACTIVAR CONFIRMACIÓN DE EMAIL
-- ============================================

-- 1. Confirmar TODOS los usuarios existentes que no estén confirmados
UPDATE auth.users 
SET email_confirmed_at = NOW(),
    confirmation_token = NULL
WHERE email_confirmed_at IS NULL;

-- 2. Verificar que se aplicó correctamente
SELECT 
    id, 
    email, 
    email_confirmed_at,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ Confirmado'
        ELSE '❌ No confirmado'
    END as status
FROM auth.users
ORDER BY created_at DESC;
