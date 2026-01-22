import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ChatProvider } from './src/contexts/ChatContext';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import LoginScreen from './src/screens/LoginScreen';
import ChatScreen from './src/screens/ChatScreen';

export type RootStackParamList = {
  Login: undefined;
  Chat: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * 🔌 Puente ThemeContext → react-native-paper
 */
function PaperThemeBridge({ children }: { children: React.ReactNode }) {
  const { theme, mode } = useTheme();

  const paperTheme = {
    dark: mode === 'dark',
    colors: {
      primary: theme.primary,
      background: theme.background,
      surface: theme.surface,
      text: theme.text,
      placeholder: theme.mutedText,
      outline: theme.border,
    },
  };

  return (
    <PaperProvider theme={paperTheme as any}>
      {children}
    </PaperProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <PaperThemeBridge>
          <NavigationContainer>
            <ChatProvider>
              <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{ headerShown: false }}
              >
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Chat" component={ChatScreen} />
              </Stack.Navigator>
            </ChatProvider>
          </NavigationContainer>
        </PaperThemeBridge>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
