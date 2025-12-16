// ============================================
// SERVICIO DE OPENAI - API CLIENT
// ============================================

import { OPENAI_CONFIG, SYSTEM_PROMPT } from './config';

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
  private apiKey: string;
  private model: string;
  private conversationHistory: ChatMessage[] = [];

  constructor() {
    this.apiKey = OPENAI_CONFIG.apiKey;
    this.model = OPENAI_CONFIG.model;
    
    // Inicializar con el prompt del sistema
    this.conversationHistory = [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },
    ];
  }

  /**
   * Verificar si la API key está configurada
   */
  isConfigured(): boolean {
    return !!this.apiKey && this.apiKey.length > 0;
  }

  /**
   * Enviar mensaje al chatbot y obtener respuesta
   */
  async sendMessage(userMessage: string): Promise<ChatCompletionResponse> {
    // Validar API key
    if (!this.isConfigured()) {
      return {
        success: false,
        error: 'API key de OpenAI no configurada. Por favor, configura VITE_OPENAI_API_KEY en tu archivo .env',
      };
    }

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

      // Llamar a la API de OpenAI
      const response = await fetch(OPENAI_CONFIG.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: this.conversationHistory,
          max_tokens: OPENAI_CONFIG.maxTokens,
          temperature: OPENAI_CONFIG.temperature,
        }),
      });

      // Verificar respuesta
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('OpenAI API Error:', errorData);
        
        // Manejar errores específicos
        if (response.status === 401) {
          return {
            success: false,
            error: 'API key inválida. Verifica tu configuración.',
          };
        }
        
        if (response.status === 429) {
          return {
            success: false,
            error: 'Límite de uso excedido. Intenta de nuevo en unos momentos.',
          };
        }
        
        return {
          success: false,
          error: `Error de API: ${response.status} - ${response.statusText}`,
        };
      }

      // Parsear respuesta
      const data = await response.json();
      
      // Extraer mensaje del asistente
      const assistantMessage = data.choices?.[0]?.message?.content;
      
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
        error: error instanceof Error ? error.message : 'Error desconocido al conectar con OpenAI',
      };
    }
  }

  /**
   * Reiniciar la conversación
   */
  resetConversation(): void {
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
