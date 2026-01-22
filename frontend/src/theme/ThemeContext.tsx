import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

/* =======================
   TIPOS
======================= */

export type Theme = {
  background: string;
  surface: string;
  border: string;

  text: string;
  mutedText: string;

  primary: string;

  userBubble: string;
  assistantBubble: string;
};

export type ThemeMode = 'light' | 'dark' | 'system';

type ThemeContextType = {
  theme: Theme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isDark: boolean;
};

/* =======================
   THEMES
======================= */

const darkTheme: Theme = {
  background: '#0B1220',
  surface: '#0F172A',
  border: '#1E293B',

  text: '#FFFFFF',
  mutedText: '#94A3B8',

  primary: '#2563EB',

  userBubble: '#2563EB',
  assistantBubble: '#1E293B',
};

const lightTheme: Theme = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E5E7EB',

  text: '#0F172A',
  mutedText: '#64748B',

  primary: '#2563EB',

  userBubble: '#2563EB',
  assistantBubble: '#E5E7EB',
};

/* =======================
   CONTEXT
======================= */

const ThemeContext = createContext<ThemeContextType>({
  theme: darkTheme,
  mode: 'system',
  setMode: () => {},
  isDark: true,
});

/* =======================
   PROVIDER
======================= */

export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');

  // 🔄 cargar preferencia
  useEffect(() => {
    AsyncStorage.getItem('theme-mode').then(saved => {
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        setModeState(saved);
      }
    });
  }, []);

  const setMode = async (newMode: ThemeMode) => {
    setModeState(newMode);
    await AsyncStorage.setItem('theme-mode', newMode);
  };

  const isDark =
    mode === 'dark' ||
    (mode === 'system' && systemScheme === 'dark');

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

/* =======================
   HOOK
======================= */

export const useTheme = () => useContext(ThemeContext);
