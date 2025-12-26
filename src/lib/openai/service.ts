// ============================================
// SERVICIO DE OPENAI - API CLIENT (BACKEND)
// ============================================

import { SYSTEM_PROMPT } from './config';

// URL del backend API
const API_URL = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || 
  'http://localhost:3001';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompletionResponse {
  success: boolean;
  message?: string;
  error?: string;
}

// ============================================
// CLASE PRINCIPAL DEL SERVICIO
// ============================================

class OpenAIService {
  private conversationHistory: ChatMessage[] = [];
  private sessionId: string;

  constructor() {
    // Generar un sessionId único para esta instancia
    this.sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Inicializar con el prompt del sistema
    this.conversationHistory = [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },
    ];
  }

  /**
   * Verificar si el backend está configurado
   */
  isConfigured(): boolean {
    return true; // El backend maneja la configuración
  }

  /**
   * Enviar mensaje al chatbot y obtener respuesta
   */
  async sendMessage(userMessage: string): Promise<ChatCompletionResponse> {
    // Validar mensaje
    if (!userMessage || userMessage.trim().length === 0) {
      return {
        success: false,
        error: 'El mensaje no puede estar vacío',
      };
    }

    try {
      // Añadir mensaje del usuario al historial
      this.conversationHistory.push({
        role: 'user',
        content: userMessage.trim(),
      });

      // ✅ Llamar al backend que tiene la API key segura
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.trim(),
          sessionId: this.sessionId,
        }),
      });

      // Verificar respuesta
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Backend API Error:', errorData);
        
        return {
          success: false,
          error: errorData.error || `Error de API: ${response.status} - ${response.statusText}`,
        };
      }

      // Parsear respuesta
      const data = await response.json();
      
      // Extraer mensaje del asistente
      const assistantMessage = data.message;
      
      if (!assistantMessage) {
        return {
          success: false,
          error: 'No se recibió respuesta del asistente',
        };
      }

      // Añadir respuesta al historial
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage,
      });

      // Limitar historial a últimos 20 mensajes (10 pares user-assistant)
      // para no exceder límites de tokens
      if (this.conversationHistory.length > 21) {
        this.conversationHistory = [
          this.conversationHistory[0], // Mantener system prompt
          ...this.conversationHistory.slice(-20), // Últimos 20 mensajes
        ];
      }

      return {
        success: true,
        message: assistantMessage,
      };
    } catch (error) {
      console.error('Error en OpenAI Service:', error);
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido al conectar con el servidor',
      };
    }
  }

  /**
   * Reiniciar la conversación
   */
  async resetConversation(): Promise<void> {
    try {
      // Llamar al endpoint de reset del backend
      await fetch(`${API_URL}/api/chat/reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: this.sessionId,
        }),
      });
    } catch (error) {
      console.error('Error resetting conversation:', error);
    }

    // Generar nuevo sessionId
    this.sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Reiniciar historial local
    this.conversationHistory = [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },
    ];
  }

  /**
   * Obtener el historial de la conversación (sin el system prompt)
   */
  getConversationHistory(): ChatMessage[] {
    return this.conversationHistory.slice(1); // Excluir system prompt
  }

  /**
   * Obtener estadísticas de uso
   */
  getStats() {
    return {
      messagesInHistory: this.conversationHistory.length - 1, // Sin contar system prompt
      totalMessages: Math.floor((this.conversationHistory.length - 1) / 2),
      isConfigured: this.isConfigured(),
    };
  }
}

// ============================================
// EXPORTAR INSTANCIA SINGLETON
// ============================================

export const openAIService = new OpenAIService();

// ============================================
// FUNCIÓN DE UTILIDAD PARA RESPUESTAS RÁPIDAS
// ============================================

export async function getChatbotResponse(userMessage: string): Promise<string> {
  const response = await openAIService.sendMessage(userMessage);
  
  if (response.success && response.message) {
    return response.message;
  }
  
  // Fallback en caso de error
  return '😅 Disculpa, tuve un problema al procesar tu mensaje. ¿Podrías intentarlo de nuevo? Si el problema persiste, contáctanos en soporte@landingpage.ec';
}