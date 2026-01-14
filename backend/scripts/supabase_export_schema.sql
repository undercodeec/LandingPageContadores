-- ==========================================
-- SCRIPT PARA EXPORTAR ESQUEMA DE SUPABASE
-- ==========================================
-- Ejecuta este script en el SQL Editor de Supabase Dashboard
-- URL: https://app.supabase.com > Tu proyecto > SQL Editor
-- ==========================================

-- ==========================================
-- 1. VER TODAS LAS TABLAS PÚBLICAS
-- ==========================================
SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- ==========================================
-- 2. VER ESTRUCTURA DE CADA TABLA (COLUMNAS)
-- ==========================================
SELECT 
    c.table_name,
    c.column_name,
    c.data_type,
    c.character_maximum_length,
    c.is_nullable,
    c.column_default,
    c.udt_name,
    CASE 
        WHEN pk.column_name IS NOT NULL THEN 'PRIMARY KEY'
        ELSE ''
    END as key_type
FROM information_schema.columns c
LEFT JOIN (
    SELECT 
        kcu.column_name,
        kcu.table_name
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu 
        ON tc.constraint_name = kcu.constraint_name
        AND tc.table_schema = kcu.table_schema
    WHERE tc.constraint_type = 'PRIMARY KEY'
    AND tc.table_schema = 'public'
) pk ON c.column_name = pk.column_name AND c.table_name = pk.table_name
WHERE c.table_schema = 'public'
ORDER BY c.table_name, c.ordinal_position;

-- ==========================================
-- 3. VER CLAVES FORÁNEAS (RELACIONES)
-- ==========================================
SELECT
    tc.constraint_name,
    tc.table_name as from_table,
    kcu.column_name as from_column,
    ccu.table_name AS to_table,
    ccu.column_name AS to_column
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.table_schema = kcu.table_schema
JOIN information_schema.constraint_column_usage ccu
    ON ccu.constraint_name = tc.constraint_name
    AND ccu.table_schema = tc.table_schema
WHERE tc.constraint_type = 'FOREIGN KEY'
AND tc.table_schema = 'public'
ORDER BY tc.table_name;

-- ==========================================
-- 4. VER ÍNDICES
-- ==========================================
SELECT
    schemaname,
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
ORDER BY tablename, indexname;

-- ==========================================
-- 5. VER POLÍTICAS RLS (Row Level Security)
-- ==========================================
SELECT
    schemaname,
    tablename,
    policyname,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename;

-- ==========================================
-- 6. VER ENUMS (TIPOS PERSONALIZADOS)
-- ==========================================
SELECT 
    t.typname as enum_name,
    e.enumlabel as enum_value
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid  
JOIN pg_catalog.pg_namespace n ON n.oid = t.typnamespace
WHERE n.nspname = 'public'
ORDER BY t.typname, e.enumsortorder;

-- ==========================================
-- 7. VER TRIGGERS
-- ==========================================
SELECT 
    trigger_name,
    event_manipulation,
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public';

-- ==========================================
-- 8. EXPORTAR UN SELECT SIMPLE DE CADA TABLA
-- (Para ver datos existentes)
-- ==========================================

-- Descomenta y ejecuta uno a la vez:
-- SELECT * FROM templates LIMIT 10;
-- SELECT * FROM template_versions LIMIT 10;
-- SELECT * FROM sites LIMIT 10;
-- SELECT * FROM published_sites LIMIT 10;
-- SELECT * FROM subscriptions LIMIT 10;
-- SELECT * FROM payments LIMIT 10;

-- ==========================================
-- 9. SCRIPT PARA VER USUARIOS DE AUTH
-- (Requiere permisos de service_role)
-- ==========================================
-- SELECT id, email, created_at FROM auth.users LIMIT 10;

-- ==========================================
-- 10. VER BUCKETS DE STORAGE
-- ==========================================
-- SELECT * FROM storage.buckets;
-- SELECT * FROM storage.objects LIMIT 10;
