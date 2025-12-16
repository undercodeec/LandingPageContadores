#!/bin/bash

# ============================================
# 🔍 DIAGNÓSTICO DEL SERVIDOR SUPABASE
# Ejecuta esto en el servidor donde está Supabase
# ============================================

echo "╔════════════════════════════════════════════════════╗"
echo "║  🔍 DIAGNÓSTICO DE SUPABASE                        ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# ============================================
# 1. Buscar instalación de Supabase
# ============================================

echo "📁 Buscando instalación de Supabase..."
echo ""

# Buscar docker-compose.yml
COMPOSE_FILES=$(find / -name "docker-compose.yml" -path "*/supabase/*" 2>/dev/null)

if [ -n "$COMPOSE_FILES" ]; then
    echo "✅ Encontrado docker-compose.yml:"
    echo "$COMPOSE_FILES"
else
    echo "❌ No se encontró docker-compose.yml de Supabase"
fi

echo ""

# Buscar archivos .env
ENV_FILES=$(find / -name ".env" -path "*/supabase/*" 2>/dev/null)

if [ -n "$ENV_FILES" ]; then
    echo "✅ Encontrado .env:"
    echo "$ENV_FILES"
else
    echo "❌ No se encontró .env de Supabase"
fi

echo ""
echo "----------------------------------------"
echo ""

# ============================================
# 2. Verificar contenedores Docker
# ============================================

echo "🐳 Verificando contenedores Docker..."
echo ""

if command -v docker &> /dev/null; then
    echo "✅ Docker está instalado"
    echo ""
    
    # Listar contenedores relacionados con Supabase
    echo "📦 Contenedores de Supabase:"
    docker ps -a | grep -i supabase || echo "❌ No hay contenedores de Supabase"
    
    echo ""
    
    # Verificar contenedor de auth
    AUTH_CONTAINER=$(docker ps -a | grep -i "supabase.*auth\|gotrue" | awk '{print $1}')
    
    if [ -n "$AUTH_CONTAINER" ]; then
        echo "✅ Contenedor de Auth encontrado: $AUTH_CONTAINER"
        echo ""
        echo "🔧 Estado del contenedor:"
        docker inspect $AUTH_CONTAINER | grep -i "status"
    else
        echo "❌ No se encontró contenedor de Auth"
    fi
else
    echo "❌ Docker no está instalado"
fi

echo ""
echo "----------------------------------------"
echo ""

# ============================================
# 3. Ver configuración actual de GoTrue
# ============================================

echo "⚙️ Configuración actual de GoTrue..."
echo ""

if [ -n "$AUTH_CONTAINER" ]; then
    echo "📋 Variables de entorno del contenedor de Auth:"
    docker exec $AUTH_CONTAINER env | grep -i "GOTRUE" || echo "❌ No se pudieron obtener variables"
else
    echo "❌ No se puede verificar (contenedor no encontrado)"
fi

echo ""
echo "----------------------------------------"
echo ""

# ============================================
# 4. Verificar estado de Email Auth
# ============================================

echo "📧 Estado de Email Authentication..."
echo ""

if [ -n "$AUTH_CONTAINER" ]; then
    echo "🔍 Verificando variables clave:"
    
    EMAIL_ENABLED=$(docker exec $AUTH_CONTAINER env | grep "GOTRUE_EXTERNAL_EMAIL_ENABLED" || echo "NOT_SET")
    SIGNUP_DISABLED=$(docker exec $AUTH_CONTAINER env | grep "GOTRUE_DISABLE_SIGNUP" || echo "NOT_SET")
    AUTOCONFIRM=$(docker exec $AUTH_CONTAINER env | grep "GOTRUE_MAILER_AUTOCONFIRM" || echo "NOT_SET")
    
    echo "$EMAIL_ENABLED"
    echo "$SIGNUP_DISABLED"
    echo "$AUTOCONFIRM"
else
    echo "❌ No se puede verificar (contenedor no encontrado)"
fi

echo ""
echo "----------------------------------------"
echo ""

# ============================================
# 5. Ver logs recientes
# ============================================

echo "📝 Últimos logs del servicio de Auth..."
echo ""

if [ -n "$AUTH_CONTAINER" ]; then
    docker logs --tail 20 $AUTH_CONTAINER
else
    echo "❌ No se pueden ver logs (contenedor no encontrado)"
fi

echo ""
echo "----------------------------------------"
echo ""

# ============================================
# 6. Ubicación de archivos de configuración
# ============================================

echo "📁 Ubicación de archivos de configuración:"
echo ""

# Buscar directorios comunes
COMMON_PATHS=(
    "/opt/supabase"
    "/var/lib/supabase"
    "$HOME/supabase"
    "/srv/supabase"
    "/etc/supabase"
)

for path in "${COMMON_PATHS[@]}"; do
    if [ -d "$path" ]; then
        echo "✅ Encontrado: $path"
        ls -la "$path" 2>/dev/null
    fi
done

echo ""
echo "----------------------------------------"
echo ""

# ============================================
# 7. Resumen y recomendaciones
# ============================================

echo "╔════════════════════════════════════════════════════╗"
echo "║  📊 RESUMEN Y PRÓXIMOS PASOS                       ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

if [ -n "$AUTH_CONTAINER" ]; then
    echo "✅ Servidor Supabase encontrado y corriendo"
    echo ""
    echo "🔧 PARA HABILITAR EMAIL LOGIN:"
    echo ""
    echo "1. Ubicar el archivo de configuración:"
    
    if [ -n "$COMPOSE_FILES" ]; then
        echo "   📄 docker-compose.yml: $COMPOSE_FILES"
    fi
    
    if [ -n "$ENV_FILES" ]; then
        echo "   📄 .env: $ENV_FILES"
    fi
    
    echo ""
    echo "2. Editar y añadir estas variables:"
    echo "   GOTRUE_EXTERNAL_EMAIL_ENABLED=true"
    echo "   GOTRUE_EMAIL_ENABLE=true"
    echo "   GOTRUE_DISABLE_SIGNUP=false"
    echo "   GOTRUE_MAILER_AUTOCONFIRM=true"
    echo ""
    echo "3. Reiniciar los servicios:"
    echo "   docker-compose down"
    echo "   docker-compose up -d"
    echo ""
    echo "4. Verificar logs:"
    echo "   docker-compose logs -f auth"
else
    echo "❌ No se encontró instalación de Supabase activa"
    echo ""
    echo "🔍 POSIBLES CAUSAS:"
    echo "   - Supabase no está instalado"
    echo "   - Los contenedores están detenidos"
    echo "   - Instalación en ubicación no estándar"
    echo ""
    echo "📝 SIGUIENTE PASO:"
    echo "   Ejecuta: docker ps -a"
    echo "   Para ver todos los contenedores"
fi

echo ""
echo "✅ Diagnóstico completado"
echo ""

# ============================================
# FIN DEL SCRIPT
# ============================================
