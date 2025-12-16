// ============================================
// SCRIPT DE PRUEBA RÁPIDA - OpenAI Integration
// ============================================
// Este archivo es solo para pruebas en desarrollo
// No se usa en producción

import { openAIService } from './service';
import { OPENAI_CONFIG } from './config';

/**
 * Función de prueba para verificar la integración
 * 
 * Para ejecutar:
 * 1. Abre la consola del navegador (F12)
 * 2. Importa esta función
 * 3. Llámala: testOpenAI()
 */
export async function testOpenAI() {
  console.log('🧪 Iniciando prueba de OpenAI...\n');

  // 1. Verificar configuración
  console.log('📋 Verificando configuración...');
  console.log('   API Key configurada:', openAIService.isConfigured() ? '✅' : '❌');
  console.log('   Modelo:', OPENAI_CONFIG.model);
  console.log('   Max tokens:', OPENAI_CONFIG.maxTokens);
  console.log('   Temperature:', OPENAI_CONFIG.temperature);
  console.log('');

  if (!openAIService.isConfigured()) {
    console.error('❌ API Key no configurada. Configura VITE_OPENAI_API_KEY en tu .env');
    return;
  }

  // 2. Enviar mensaje de prueba
  console.log('💬 Enviando mensaje de prueba...');
  const testMessage = '¿Cuáles son los planes disponibles?';
  console.log(`   Usuario: "${testMessage}"`);
  console.log('   Esperando respuesta...\n');

  try {
    const response = await openAIService.sendMessage(testMessage);

    if (response.success && response.message) {
      console.log('✅ Respuesta recibida con éxito:');
      console.log('');
      console.log('╔════════════════════════════════════════╗');
      console.log('║  RESPUESTA DEL CHATBOT                 ║');
      console.log('╚════════════════════════════════════════╝');
      console.log('');
      console.log(response.message);
      console.log('');
      console.log('✅ Integración funcionando correctamente!');
    } else {
      console.error('❌ Error en la respuesta:');
      console.error(response.error);
    }
  } catch (error) {
    console.error('❌ Error al llamar a OpenAI:');
    console.error(error);
  }

  // 3. Mostrar estadísticas
  console.log('');
  console.log('📊 Estadísticas:');
  const stats = openAIService.getStats();
  console.log('   Mensajes en historial:', stats.messagesInHistory);
  console.log('   Total de intercambios:', stats.totalMessages);
  console.log('');
  console.log('🎉 Prueba completada!');
}

/**
 * Prueba de múltiples mensajes
 */
export async function testConversation() {
  console.log('🧪 Probando conversación completa...\n');

  const messages = [
    '¿Cuáles son los planes?',
    '¿Qué incluye el plan Premium?',
    '¿Cuánto tiempo tarda?',
  ];

  for (let i = 0; i < messages.length; i++) {
    console.log(`\n📨 Mensaje ${i + 1}/${messages.length}: "${messages[i]}"`);
    console.log('⏳ Esperando respuesta...');

    try {
      const response = await openAIService.sendMessage(messages[i]);

      if (response.success && response.message) {
        console.log('✅ Respuesta:');
        console.log(response.message);
      } else {
        console.error('❌ Error:', response.error);
      }
    } catch (error) {
      console.error('❌ Error:', error);
    }

    // Esperar un poco entre mensajes
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log('\n🎉 Conversación completada!');
  console.log('\n📊 Historial final:');
  const history = openAIService.getConversationHistory();
  console.table(
    history.map((msg, i) => ({
      '#': i + 1,
      Rol: msg.role,
      Mensaje: msg.content.substring(0, 50) + '...',
    }))
  );
}

/**
 * Reiniciar conversación
 */
export function resetChat() {
  openAIService.resetConversation();
  console.log('🔄 Conversación reiniciada');
}

// Para usar en la consola del navegador:
// Descomentar esta línea para hacer las funciones globales
// (window as any).testOpenAI = testOpenAI;
// (window as any).testConversation = testConversation;
// (window as any).resetChat = resetChat;

console.log('🧪 Tests de OpenAI cargados');
console.log('   testOpenAI() - Prueba básica');
console.log('   testConversation() - Conversación completa');
console.log('   resetChat() - Reiniciar conversación');
