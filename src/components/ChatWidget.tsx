import { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, AlertCircle, RefreshCw, LogIn, Package, Mail, Check, Landmark, Upload, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getChatbotResponse, openAIService } from '../lib/openai';
import { useChatWidget } from '../contexts/ChatWidgetContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { BankAccountsUpload } from './BankAccountsUpload';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp?: Date;
  isPlansCard?: boolean; // Nueva propiedad para identificar tarjetas de planes
  isBankAccounts?: boolean; // Nueva propiedad para identificar tarjetas de cuentas bancarias
}

interface ChatWidgetProps {
  onSplashComplete?: boolean;
}

export function ChatWidget({ onSplashComplete = false }: ChatWidgetProps) {
  const { isVisible, autoMessage, setAutoMessage } = useChatWidget();
  const [isOpen, setIsOpen] = useState(false);
  const [showSpotlight, setShowSpotlight] = useState(false);
  const [showAttentionPulse, setShowAttentionPulse] = useState(false);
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
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const hasProcessedAutoMessage = useRef(false);

  // Auto-scroll al último mensaje
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Procesar mensaje automático cuando se establece
  useEffect(() => {
    if (autoMessage && !hasProcessedAutoMessage.current && auth?.isAuthenticated) {
      hasProcessedAutoMessage.current = true;
      setIsOpen(true);
      setShowSpotlight(false);
      
      // Verificar si es el mensaje especial para checkout
      if (autoMessage === '__CHECKOUT_WELCOME__') {
        setTimeout(() => {
          const aiMessage: Message = {
            id: messages.length + 1,
            text: '¡Perfecto! 🎉 Estás a un paso de publicar tu sitio web. Completa tu pago de forma segura y tu sitio estará en línea en minutos. ¿Necesitas ayuda con algo?',
            sender: 'ai',
            timestamp: new Date()
          };
          
          setMessages(prev => [...prev, aiMessage]);
          setAutoMessage(null);
        }, 500);
        return;
      }
      
      // Verificar si es el mensaje especial para mostrar cuentas bancarias
      if (autoMessage === '__SHOW_BANK_ACCOUNTS__') {
        setTimeout(() => {
          const aiMessage: Message = {
            id: messages.length + 1,
            text: '¡Perfecto! Has elegido transferencia bancaria. 🏦 Aquí están nuestras cuentas disponibles. Realiza tu transferencia y sube el comprobante:',
            sender: 'ai',
            timestamp: new Date()
          };
          
          const bankAccountsMessage: Message = {
            id: messages.length + 2,
            text: '', // El texto no importa para las tarjetas
            sender: 'ai',
            timestamp: new Date(),
            isBankAccounts: true
          };
          
          setMessages(prev => [...prev, aiMessage, bankAccountsMessage]);
          setAutoMessage(null);
        }, 500);
        return;
      }
      
      // Verificar si es el mensaje especial para mostrar planes
      if (autoMessage === '__SHOW_PLANS__') {
        setTimeout(() => {
          const aiMessage: Message = {
            id: messages.length + 1,
            text: '¡Tu sitio se ve genial! 🎉 Para publicarlo, necesitas elegir el plan que mejor se adapte a ti:',
            sender: 'ai',
            timestamp: new Date()
          };
          
          const plansCardMessage: Message = {
            id: messages.length + 2,
            text: '', // El texto no importa para las tarjetas
            sender: 'ai',
            timestamp: new Date(),
            isPlansCard: true
          };
          
          setMessages(prev => [...prev, aiMessage, plansCardMessage]);
          setAutoMessage(null);
        }, 500);
        return;
      }
      
      // Esperar un momento para que el chat se abra
      setTimeout(() => {
        // Agregar mensaje del usuario
        const userMessage: Message = {
          id: messages.length + 1,
          text: autoMessage,
          sender: 'user',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        // Obtener respuesta del chatbot
        getChatbotResponse(autoMessage)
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

        // Limpiar el mensaje automático
        setAutoMessage(null);
      }, 500);
    } else if (autoMessage && !hasProcessedAutoMessage.current && !auth?.isAuthenticated) {
      // Si no está autenticado, abrir el chat y mostrar mensaje de login
      hasProcessedAutoMessage.current = true;
      setIsOpen(true);
      setShowSpotlight(false);
      
      setTimeout(() => {
        const userMessage: Message = {
          id: messages.length + 1,
          text: autoMessage,
          sender: 'user',
          timestamp: new Date()
        };
        
        const loginMessage: Message = {
          id: messages.length + 2,
          text: '🔒 Para usar el asistente IA necesitas iniciar sesión o registrarte. ¡Es completamente gratis y solo toma unos segundos! 🚀',
          sender: 'ai',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, userMessage, loginMessage]);
        setAutoMessage(null);
      }, 500);
    }
  }, [autoMessage, auth?.isAuthenticated, setAutoMessage]);

  // Efecto spotlight - SOLO la primera vez que visita el sitio
  useEffect(() => {
    // Verificar si el usuario ya vio el spotlight anteriormente
    const hasSeenSpotlight = localStorage.getItem('chatbot-spotlight-seen');
    
    if (onSplashComplete && !hasSeenSpotlight) {
      // Esperar 500ms después del splash para activar spotlight
      const activateTimer = setTimeout(() => {
        setShowSpotlight(true);
        
        // Desactivar spotlight después de 5 segundos
        const deactivateTimer = setTimeout(() => {
          setShowSpotlight(false);
          // Marcar como visto en localStorage
          localStorage.setItem('chatbot-spotlight-seen', 'true');
        }, 5000);
        
        return () => clearTimeout(deactivateTimer);
      }, 500);
      
      return () => clearTimeout(activateTimer);
    }
  }, [onSplashComplete]);

  // Efecto de atención periódico - Parpadea cada 10 segundos
  useEffect(() => {
    // Solo activar si el chat está cerrado y el spotlight inicial ya terminó
    if (!isOpen && !showSpotlight) {
      const intervalId = setInterval(() => {
        setShowAttentionPulse(true);
        
        // Desactivar después de 2.5 segundos
        setTimeout(() => {
          setShowAttentionPulse(false);
        }, 2500);
      }, 10000); // Cada 10 segundos
      
      return () => clearInterval(intervalId);
    }
  }, [isOpen, showSpotlight]);

  // Marcar como visto cuando el usuario abre el chat manualmente
  const handleOpenChat = () => {
    setIsOpen(true);
    setShowSpotlight(false);
    // Guardar que ya vio el spotlight
    localStorage.setItem('chatbot-spotlight-seen', 'true');
  };
  
  const handleCloseChat = () => {
    setIsOpen(false);
    // Resetear el flag para permitir que se procese un nuevo mensaje automático
    hasProcessedAutoMessage.current = false;
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Verificar si el usuario está autenticado
    if (!auth?.isAuthenticated) {
      // Agregar mensaje del usuario primero
      const userMessage: Message = {
        id: messages.length + 1,
        text: inputValue,
        sender: 'user',
        timestamp: new Date()
      };
      
      // Mostrar mensaje de que debe registrarse
      const loginMessage: Message = {
        id: messages.length + 2,
        text: '🔒 Para usar el asistente IA necesitas iniciar sesión o registrarte. ¡Es completamente gratis y solo toma unos segundos! 🚀',
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage, loginMessage]);
      setInputValue('');
      return;
    }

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

  // Ocultar el chat widget en rutas del editor de plantillas
  const isEditorRoute = location.pathname.includes('/templates/') && location.pathname.includes('/edit');
  
  // Si estamos en una ruta del editor, no mostrar el widget
  if (isEditorRoute) {
    return null;
  }

  return (
    <>
      {/* Mostrar solo si isVisible es true */}
      {!isVisible ? null : (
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
                    scale: (showSpotlight || showAttentionPulse) ? [1, 1.15, 1, 1.15, 1] : 1,
                  }}
                  exit={{ scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleOpenChat}
                  transition={{
                    scale: {
                      duration: 2,
                      repeat: (showSpotlight || showAttentionPulse) ? Infinity : 0,
                      repeatType: "loop"
                    }
                  }}
                  className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50"
                  style={{
                    boxShadow: showSpotlight 
                      ? '0 0 0 0 rgba(33, 128, 137, 0.7), 0 0 0 10px rgba(33, 128, 137, 0.5), 0 0 0 20px rgba(33, 128, 137, 0.3), 0 0 40px rgba(33, 128, 137, 0.8)'
                      : showAttentionPulse
                      ? '0 0 20px rgba(33, 128, 137, 0.6), 0 0 40px rgba(33, 128, 137, 0.4)'
                      : undefined
                  }}
                >
                  <Bot className="w-6 h-6" />
                  
                  {/* Anillos de brillo animados - Spotlight completo */}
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
                  
                  {/* Anillos de brillo animados - Pulso de atención (más sutil) */}
                  {showAttentionPulse && !showSpotlight && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full border-3 border-teal-400"
                        animate={{
                          scale: [1, 1.6, 1.6],
                          opacity: [0.7, 0, 0]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut"
                        }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full border-3 border-cyan-400"
                        animate={{
                          scale: [1, 1.8, 1.8],
                          opacity: [0.5, 0, 0]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: 0.3
                        }}
                      />
                      
                      {/* Pequeño badge de notificación */}
                      <motion.div
                        className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-pink-500 to-red-500 rounded-full border-2 border-white"
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <span className="absolute inset-0 rounded-full bg-pink-500 animate-ping opacity-75"></span>
                      </motion.div>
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
                    onClick={handleCloseChat}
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
                      {message.isPlansCard ? (
                        // Tarjetas de planes
                        <div className="w-full space-y-3">
                          {/* Plan 1: Landing Page */}
                          <motion.button
                            onClick={() => {
                              navigate('/checkout?plan=landing-page');
                              setIsOpen(false);
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-white border-2 border-teal-200 rounded-xl p-4 text-left hover:border-teal-500 hover:shadow-lg transition-all group"
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Package className="w-5 h-5 text-white" />
                              </div>
                              
                              <div className="flex-1">
                                <h3 className="font-bold text-gray-900 text-sm mb-1">Landing Page Profesional</h3>
                                <p className="text-xs text-gray-600 mb-2">Tu máquina automática de generar leads</p>
                                
                                <div className="flex items-baseline gap-2">
                                  <span className="text-lg font-bold text-teal-600">$180</span>
                                  <span className="text-xs text-gray-500">USD</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-center px-3 py-1 bg-teal-500 text-white rounded-lg text-xs font-semibold group-hover:bg-teal-600 transition-colors">
                                Seleccionar
                              </div>
                            </div>
                          </motion.button>

                          {/* Plan 2: Email Corporativo */}
                          <motion.button
                            onClick={() => {
                              navigate('/checkout?plan=email-corporativo');
                              setIsOpen(false);
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-white border-2 border-blue-200 rounded-xl p-4 text-left hover:border-blue-500 hover:shadow-lg transition-all group"
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Mail className="w-5 h-5 text-white" />
                              </div>
                              
                              <div className="flex-1">
                                <h3 className="font-bold text-gray-900 text-sm mb-1">Email Profesional</h3>
                                <p className="text-xs text-gray-600 mb-2">Credibilidad instantánea</p>
                                
                                <div className="flex items-baseline gap-2">
                                  <span className="text-lg font-bold text-blue-600">$39</span>
                                  <span className="text-xs text-gray-500">USD/AÑO</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-center px-3 py-1 bg-blue-500 text-white rounded-lg text-xs font-semibold group-hover:bg-blue-600 transition-colors">
                                Seleccionar
                              </div>
                            </div>
                          </motion.button>

                          {/* Plan 3: Paquete Completo */}
                          <motion.button
                            onClick={() => {
                              navigate('/checkout?plan=paquete-completo');
                              setIsOpen(false);
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-orange-300 rounded-xl p-4 text-left hover:border-orange-500 hover:shadow-lg transition-all group relative overflow-hidden"
                          >
                            <div className="absolute top-2 right-2">
                              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                MEJOR OFERTA
                              </span>
                            </div>
                            
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                <Sparkles className="w-5 h-5 text-white" />
                              </div>
                              
                              <div className="flex-1">
                                <h3 className="font-bold text-gray-900 text-sm mb-1">Paquete Completo</h3>
                                <p className="text-xs text-gray-600 mb-2">Web + Email - Todo incluido</p>
                                
                                <div className="flex items-baseline gap-2">
                                  <span className="text-lg font-bold text-orange-600">$200</span>
                                  <span className="text-xs text-gray-500">USD</span>
                                  <span className="text-xs text-green-600 font-semibold">(Ahorra $19)</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-center px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg text-xs font-semibold group-hover:shadow-lg transition-all">
                                Seleccionar
                              </div>
                            </div>
                          </motion.button>
                        </div>
                      ) : message.isBankAccounts ? (
                        // Tarjetas de cuentas bancarias con upload
                        <div className="w-full">
                          <BankAccountsUpload />
                        </div>
                      ) : (
                        <div
                          className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                            message.sender === 'user'
                              ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
                              : 'bg-white text-gray-900 border border-gray-200'
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          
                          {/* Botones de acción si el mensaje es de autenticación */}
                          {message.text.includes('🔒 Para usar el asistente IA necesitas') && (
                            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-200">
                              <button
                                onClick={() => {
                                  setIsOpen(false);
                                  navigate('/register');
                                }}
                                className="w-full px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm font-semibold"
                              >
                                <LogIn size={16} />
                                Registrarse Gratis
                              </button>
                              <button
                                onClick={() => {
                                  setIsOpen(false);
                                  navigate('/login');
                                }}
                                className="w-full px-4 py-2 bg-white text-teal-600 border-2 border-teal-600 rounded-lg hover:bg-teal-50 transition-all flex items-center justify-center gap-2 text-sm font-semibold"
                              >
                                Ya tengo cuenta
                              </button>
                            </div>
                          )}
                        </div>
                      )}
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
      )}
    </>
  );
}