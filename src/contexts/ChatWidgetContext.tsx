import { createContext, useContext, useState, ReactNode } from 'react';

interface ChatWidgetContextType {
  isVisible: boolean;
  showChatWidget: () => void;
  hideChatWidget: () => void;
  autoMessage: string | null;
  setAutoMessage: (message: string | null) => void;
  openChatWithMessage: (message: string) => void;
}

const ChatWidgetContext = createContext<ChatWidgetContextType | undefined>(undefined);

export function ChatWidgetProvider({ children }: { children: ReactNode }) {
  const [isVisible, setIsVisible] = useState(true);
  const [autoMessage, setAutoMessage] = useState<string | null>(null);

  const showChatWidget = () => setIsVisible(true);
  const hideChatWidget = () => setIsVisible(false);
  
  const openChatWithMessage = (message: string) => {
    setAutoMessage(message);
  };

  return (
    <ChatWidgetContext.Provider value={{ 
      isVisible, 
      showChatWidget, 
      hideChatWidget,
      autoMessage,
      setAutoMessage,
      openChatWithMessage
    }}>
      {children}
    </ChatWidgetContext.Provider>
  );
}

export function useChatWidget() {
  const context = useContext(ChatWidgetContext);
  if (context === undefined) {
    throw new Error('useChatWidget must be used within a ChatWidgetProvider');
  }
  return context;
}