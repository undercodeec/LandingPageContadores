// ============================================
// UTILIDAD PARA WHATSAPP
// ============================================

/**
 * Configuración de WhatsApp para El Contador EC
 */
export const WHATSAPP_CONFIG = {
  // Número de WhatsApp (Ecuador: +593)
  phoneNumber: '593999999999', // Cambiar por el número real
  
  // Mensajes predefinidos según el contexto
  messages: {
    general: '¡Hola! 👋 Me gustaría obtener más información sobre sus servicios contables profesionales.',
    
    auditoria: '¡Hola! 👋 Estoy interesado en el *Plan de Auditoría Externa* desde $600.\n\n' +
               '¿Podrían brindarme más información sobre:\n' +
               '• Auditoría de estados financieros\n' +
               '• Revisión de controles internos\n' +
               '• Tiempos de entrega\n\n' +
               'Muchas gracias! 😊',
    
    empresas: '¡Hola! 👋 Me interesa el *Plan Flores Empresas* desde $150/mes.\n\n' +
              '¿Podrían brindarme más información sobre:\n' +
              '• Contabilidad mensual completa\n' +
              '• Declaraciones de impuestos\n' +
              '• Asesoría tributaria ilimitada\n' +
              '• Análisis financiero mensual\n\n' +
              '¡Espero su respuesta! 😊',
    
    pequenos: '¡Hola! 👋 Estoy interesado en el *Plan para Pequeños* desde $120/mes.\n\n' +
              '¿Podrían brindarme más información sobre:\n' +
              '• Facturación electrónica\n' +
              '• Declaraciones básicas\n' +
              '• Asesoría contable mensual\n\n' +
              'Muchas gracias! 😊',
    
    consultoria: '¡Hola! 👋 Me gustaría agendar una *consultoría gratuita* para conocer más sobre sus servicios contables.\n\n' +
                 '¿Cuándo tienen disponibilidad para una reunión?\n\n' +
                 'Quedo atento. Gracias! 😊',
    
    hero: '¡Hola! 👋 Vi su landing page y me interesa solicitar una consultoría sobre servicios contables.\n\n' +
          '¿Podrían contactarme para coordinar una reunión?\n\n' +
          'Gracias! 😊',
  }
};

/**
 * Generar URL de WhatsApp con mensaje personalizado
 * @param message - Mensaje predefinido o personalizado
 * @returns URL completa de WhatsApp
 */
export function generateWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
}

/**
 * Generar enlace de WhatsApp según el tipo de plan
 * @param planType - Tipo de plan (auditoria, empresas, pequenos, etc.)
 * @returns URL de WhatsApp con mensaje apropiado
 */
export function getWhatsAppLinkForPlan(planType: keyof typeof WHATSAPP_CONFIG.messages): string {
  const message = WHATSAPP_CONFIG.messages[planType] || WHATSAPP_CONFIG.messages.general;
  return generateWhatsAppLink(message);
}

/**
 * Abrir WhatsApp en nueva ventana
 * @param message - Mensaje a enviar
 */
export function openWhatsApp(message: string): void {
  const link = generateWhatsAppLink(message);
  window.open(link, '_blank');
}