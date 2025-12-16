import { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getChatbotResponse, openAIService } from '../lib/openai';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp?: Date;
}

interface ChatWidgetProps {
  onSplashComplete?: boolean;
}

export function ChatWidget({ onSplashComplete = false }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showSpotlight, setShowSpotlight] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '👋 ¡Hola! Soy tu asistente virtual de LandingPage.ec. ¿Listo para crear tu landing page profesional en minutos?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al último mensaje
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Efecto spotlight después del preloader
  useEffect(() => {
    if (onSplashComplete) {
      // Esperar 500ms después del splash para activar spotlight
      const activateTimer = setTimeout(() => {
        setShowSpotlight(true);
        
        // Desactivar spotlight después de 5 segundos
        const deactivateTimer = setTimeout(() => {
          setShowSpotlight(false);
        }, 5000);
        
        return () => clearTimeout(deactivateTimer);
      }, 500);
      
      return () => clearTimeout(activateTimer);
    }
  }, [onSplashComplete]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
    setIsTyping(true);

    // Obtener respuesta del chatbot
    getChatbotResponse(inputValue)
      .then(response => {
        const aiResponse: Message = {
          id: messages.length + 2,
          text: response,
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
        setIsTyping(false);
      })
      .catch(err => {
        setError('Hubo un error al obtener la respuesta del chatbot. Por favor, intenta nuevamente.');
        setIsTyping(false);
      });
  };

  return (
    <>
      {/* Overlay oscuro para spotlight */}
      <AnimatePresence>
        {showSpotlight && !isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-40"
            style={{ backdropFilter: 'blur(2px)' }}
          />
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <>
            <motion.button
              initial={{ scale: 0 }}
              animate={{ 
                scale: showSpotlight ? [1, 1.15, 1, 1.15, 1] : 1,
              }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setIsOpen(true);
                setShowSpotlight(false);
              }}
              transition={{
                scale: {
                  duration: 2,
                  repeat: showSpotlight ? Infinity : 0,
                  repeatType: "loop"
                }
              }}
              className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50"
              style={{
                boxShadow: showSpotlight 
                  ? '0 0 0 0 rgba(33, 128, 137, 0.7), 0 0 0 10px rgba(33, 128, 137, 0.5), 0 0 0 20px rgba(33, 128, 137, 0.3), 0 0 40px rgba(33, 128, 137, 0.8)'
                  : undefined
              }}
            >
              <Bot className="w-6 h-6" />
              
              {/* Anillos de brillo animados */}
              {showSpotlight && (
                <>
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-teal-400"
                    animate={{
                      scale: [1, 1.8, 1.8],
                      opacity: [0.8, 0, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-cyan-400"
                    animate={{
                      scale: [1, 2, 2],
                      opacity: [0.6, 0, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: 0.4
                    }}
                  />
                </>
              )}
            </motion.button>

            {/* Tooltip explicativo */}
            {showSpotlight && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.8 }}
                className="fixed bottom-24 right-6 z-50 bg-white rounded-2xl shadow-2xl p-4 max-w-xs border-2 border-teal-500"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-1">¡Asistente IA Disponible!</h4>
                    <p className="text-sm text-gray-600">
                      Crea tu website profesional en minutos con ayuda de nuestra IA. ¡Haz clic para comenzar!
                    </p>
                  </div>
                </div>
                
                {/* Flecha apuntando al botón */}
                <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r-2 border-b-2 border-teal-500 transform rotate-45" />
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200 overflow-hidden mx-4 sm:mx-0"
            style={{ height: '500px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold">Asistente IA</div>
                  <div className="text-xs text-white/80">En línea</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
                        : 'bg-white text-gray-900 border border-gray-200'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white px-4 py-2 rounded-2xl border border-gray-200">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center"
                >
                  <div className="bg-red-50 border border-red-200 px-4 py-2 rounded-lg flex items-start gap-2 max-w-[90%]">
                    <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-red-700">{error}</p>
                      <button
                        onClick={() => setError(null)}
                        className="text-xs text-red-600 hover:text-red-800 underline mt-1"
                      >
                        Cerrar
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Referencia para auto-scroll */}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg disabled:opacity-50 flex items-center justify-center hover:shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}