/**
 * Script para limpiar Storage y tablas relacionadas en Supabase
 * 
 * USO: npx tsx scripts/cleanup.ts
 * 
 * ⚠️ ADVERTENCIA: Este script BORRA datos permanentemente.
 * Solo usar en desarrollo/testing.
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtener __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar variables de entorno desde el directorio padre (raíz del proyecto)
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SERVICE_ROLE_KEY; // Nombre correcto según el backend

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Error: Faltan variables de entorno SUPABASE_URL o SERVICE_ROLE_KEY');
  console.error('   Asegúrate de que existe el archivo .env en la raíz del proyecto');
  process.exit(1);
}


const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Configuración de qué limpiar
const CONFIG = {
  // Tablas a limpiar (en orden de dependencias - las dependientes primero)
  tables: [
    'sites',              // Sitios editados por usuarios
    'published_sites',    // Sitios publicados
    // 'payments',        // Descomentar si quieres limpiar pagos
    // 'subscriptions',   // Descomentar si quieres limpiar suscripciones
  ],
  
  // Buckets de storage a limpiar
  storageBuckets: [
    'site-builds',        // Builds ZIP generados
    // 'uploads',         // Descomentar si existe bucket de uploads
  ],
  
  // NO limpiar estas tablas (datos de configuración)
  preserveTables: [
    'templates',          // Plantillas base - NO BORRAR
    'template_versions',  // Versiones de plantillas - NO BORRAR (opcional)
  ]
};

async function cleanupStorage() {
  console.log('\n🗑️  Limpiando Storage...\n');
  
  for (const bucketName of CONFIG.storageBuckets) {
    console.log(`  📦 Bucket: ${bucketName}`);
    
    try {
      // Listar todos los archivos en el bucket
      const { data: files, error: listError } = await supabase
        .storage
        .from(bucketName)
        .list('', { 
          limit: 1000,
          sortBy: { column: 'name', order: 'asc' }
        });
      
      if (listError) {
        console.log(`     ⚠️  Error listando bucket: ${listError.message}`);
        continue;
      }
      
      if (!files || files.length === 0) {
        console.log(`     ✓ Bucket vacío`);
        continue;
      }
      
      // Para limpiar recursivamente, necesitamos manejar carpetas
      await cleanBucketRecursively(bucketName, '');
      
    } catch (err) {
      console.log(`     ❌ Error: ${(err as Error).message}`);
    }
  }
}

async function cleanBucketRecursively(bucketName: string, path: string) {
  const { data: items, error } = await supabase
    .storage
    .from(bucketName)
    .list(path, { limit: 1000 });
  
  if (error || !items) return;
  
  const filesToDelete: string[] = [];
  
  for (const item of items) {
    const fullPath = path ? `${path}/${item.name}` : item.name;
    
    if (item.id === null) {
      // Es una carpeta, limpiar recursivamente
      await cleanBucketRecursively(bucketName, fullPath);
    } else {
      // Es un archivo
      filesToDelete.push(fullPath);
    }
  }
  
  if (filesToDelete.length > 0) {
    const { error: deleteError } = await supabase
      .storage
      .from(bucketName)
      .remove(filesToDelete);
    
    if (deleteError) {
      console.log(`     ❌ Error borrando archivos: ${deleteError.message}`);
    } else {
      console.log(`     ✓ Eliminados ${filesToDelete.length} archivos de ${path || 'raíz'}`);
    }
  }
}

async function cleanupTables() {
  console.log('\n🗃️  Limpiando Tablas...\n');
  
  for (const tableName of CONFIG.tables) {
    console.log(`  📋 Tabla: ${tableName}`);
    
    try {
      // Primero contar registros
      const { count, error: countError } = await supabase
        .from(tableName)
        .select('*', { count: 'exact', head: true });
      
      if (countError) {
        console.log(`     ⚠️  Error contando: ${countError.message}`);
        continue;
      }
      
      if (count === 0) {
        console.log(`     ✓ Tabla vacía`);
        continue;
      }
      
      console.log(`     → ${count} registros encontrados`);
      
      // Borrar todos los registros
      // Usamos un filtro que siempre es true para borrar todo
      const { error: deleteError } = await supabase
        .from(tableName)
        .delete()
        .gte('created_at', '1970-01-01'); // Esto borra todos los registros
      
      if (deleteError) {
        // Si falla por la columna created_at, intentar con id
        const { error: deleteError2 } = await supabase
          .from(tableName)
          .delete()
          .not('id', 'is', null);
        
        if (deleteError2) {
          console.log(`     ❌ Error borrando: ${deleteError2.message}`);
        } else {
          console.log(`     ✓ Eliminados ${count} registros`);
        }
      } else {
        console.log(`     ✓ Eliminados ${count} registros`);
      }
      
    } catch (err) {
      console.log(`     ❌ Error: ${(err as Error).message}`);
    }
  }
}

async function showSummary() {
  console.log('\n📊 Resumen actual de la base de datos:\n');
  
  const allTables = [...CONFIG.tables, ...CONFIG.preserveTables];
  
  for (const tableName of allTables) {
    try {
      const { count } = await supabase
        .from(tableName)
        .select('*', { count: 'exact', head: true });
      
      const preserved = CONFIG.preserveTables.includes(tableName) ? ' (preservada)' : '';
      console.log(`  ${tableName}: ${count ?? 0} registros${preserved}`);
    } catch {
      console.log(`  ${tableName}: (no existe o error)`);
    }
  }
}

async function main() {
  console.log('═══════════════════════════════════════════════════════');
  console.log('     🧹 SCRIPT DE LIMPIEZA - SUPABASE');
  console.log('═══════════════════════════════════════════════════════');
  console.log(`\n📍 URL: ${supabaseUrl}`);
  console.log(`📅 Fecha: ${new Date().toISOString()}`);
  
  // Mostrar resumen antes
  await showSummary();
  
  // Pedir confirmación
  console.log('\n⚠️  Este script BORRARÁ los siguientes datos:');
  console.log(`   - Tablas: ${CONFIG.tables.join(', ')}`);
  console.log(`   - Storage: ${CONFIG.storageBuckets.join(', ')}`);
  console.log('\n   Las siguientes tablas serán PRESERVADAS:');
  console.log(`   - ${CONFIG.preserveTables.join(', ')}`);
  
  // Auto-ejecutar en modo automático o esperar confirmación
  const args = process.argv.slice(2);
  const autoConfirm = args.includes('--yes') || args.includes('-y');
  
  if (!autoConfirm) {
    console.log('\n   Agrega --yes o -y para ejecutar automáticamente.');
    console.log('   Ejemplo: npx tsx scripts/cleanup.ts --yes\n');
    
    // En modo interactivo, preguntar
    const readline = await import('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    const answer = await new Promise<string>((resolve) => {
      rl.question('   ¿Continuar? (escribe "SI" para confirmar): ', resolve);
    });
    rl.close();
    
    if (answer !== 'SI') {
      console.log('\n❌ Operación cancelada.\n');
      process.exit(0);
    }
  }
  
  // Ejecutar limpieza
  console.log('\n🚀 Iniciando limpieza...');
  
  await cleanupStorage();
  await cleanupTables();
  
  // Mostrar resumen después
  await showSummary();
  
  console.log('\n✅ Limpieza completada!\n');
}

main().catch(console.error);
