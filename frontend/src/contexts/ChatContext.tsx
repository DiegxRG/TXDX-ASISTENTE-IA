import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

type StoredSession = {
  sessionId: string | null;
  messages: Message[];
};

type ChatContextType = {
  sessionId: string | null;
  messages: Message[];
  sendMessage: (text: string) => void;
  cancelStream: () => void;
  isStreaming: boolean;
  clearSession: () => void;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const WS_URL = 'ws://192.168.1.3:8000/chat/ws';
const STORAGE_KEY = '@chat_session';

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const socketRef = useRef<WebSocket | null>(null);
  const assistantIdRef = useRef<string | null>(null);

  const bufferRef = useRef<string>('');
  const flushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * 🔹 Restaurar sesión guardada
   */
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed: StoredSession = JSON.parse(stored);
          setSessionId(parsed.sessionId);
          setMessages(parsed.messages || []);
        }
      } catch (e) {
        console.warn('Error restaurando sesión', e);
      }
    })();
  }, []);

  /**
   * 🔹 Persistir sesión
   */
  useEffect(() => {
    const payload: StoredSession = {
      sessionId,
      messages,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [sessionId, messages]);

  /**
   * 🔹 WebSocket
   */
  useEffect(() => {
    const socket = new WebSocket(WS_URL);
    socketRef.current = socket;

    socket.onmessage = event => {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case 'session':
          setSessionId(data.session_id);
          break;

        case 'token':
          if (!assistantIdRef.current) return;

          bufferRef.current += data.content;

          if (!flushTimerRef.current) {
            flushTimerRef.current = setTimeout(() => {
              const chunk = bufferRef.current;
              bufferRef.current = '';
              flushTimerRef.current = null;

              setMessages(prev =>
                prev.map(msg =>
                  msg.id === assistantIdRef.current
                    ? { ...msg, content: msg.content + chunk }
                    : msg
                )
              );
            }, 30);
          }
          break;

        case 'done':
          if (bufferRef.current) {
            const rest = bufferRef.current;
            bufferRef.current = '';

            setMessages(prev =>
              prev.map(msg =>
                msg.id === assistantIdRef.current
                  ? { ...msg, content: msg.content + rest }
                  : msg
              )
            );
          }

          assistantIdRef.current = null;
          setIsStreaming(false);
          break;

        case 'error':
          console.error(data.message);
          setIsStreaming(false);
          break;
      }
    };

    socket.onerror = () => setIsStreaming(false);

    socket.onclose = () => {
      setIsStreaming(false);
      socketRef.current = null;
    };

    return () => socket.close();
  }, []);

  /**
   * 🔹 Enviar mensaje
   */
  const sendMessage = (text: string) => {
    if (!text.trim() || isStreaming || !socketRef.current) return;

    const userMessage: Message = {
      id: cryptoSafeId(),
      role: 'user',
      content: text,
    };

    const assistantId = cryptoSafeId();
    assistantIdRef.current = assistantId;

    bufferRef.current = '';

    setMessages(prev => [
      ...prev,
      userMessage,
      { id: assistantId, role: 'assistant', content: '' },
    ]);

    setIsStreaming(true);
    socketRef.current.send(JSON.stringify({ message: text }));
  };

  /**
   * 🔹 Cancelar stream
   */
  const cancelStream = () => {
    socketRef.current?.close();
    socketRef.current = null;
    setIsStreaming(false);
  };

  /**
   * 🔹 Cerrar sesión manualmente
   */
  const clearSession = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setSessionId(null);
    setMessages([]);
    socketRef.current?.close();
    socketRef.current = null;
  };

  return (
    <ChatContext.Provider
      value={{
        sessionId,
        messages,
        sendMessage,
        cancelStream,
        isStreaming,
        clearSession,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat debe usarse dentro de ChatProvider');
  }
  return context;
};

function cryptoSafeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
