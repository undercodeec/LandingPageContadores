import { createContext, useContext, useState, ReactNode } from 'react';

interface ChatWidgetContextType {
  isVisible: boolean;
  showChatWidget: () => void;
  hideChatWidget: () => void;
}

const ChatWidgetContext = createContext<ChatWidgetContextType | undefined>(undefined);

export function ChatWidgetProvider({ children }: { children: ReactNode }) {
  const [isVisible, setIsVisible] = useState(true);

  const showChatWidget = () => setIsVisible(true);
  const hideChatWidget = () => setIsVisible(false);

  return (
    <ChatWidgetContext.Provider value={{ isVisible, showChatWidget, hideChatWidget }}>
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
