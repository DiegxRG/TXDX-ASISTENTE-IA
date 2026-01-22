import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { useChat } from '../contexts/ChatContext';

export default function ChatHeader() {
  const { theme, setMode, isDark } = useTheme();
  const { clearSession, isStreaming } = useChat();
  const insets = useSafeAreaInsets();

  const toggleTheme = () => {
    setMode(isDark ? 'light' : 'dark');
  };

  const handleLogout = () => {
    if (isStreaming) return; // 🔒 evita cortar stream activo
    clearSession();
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 8,
          backgroundColor: theme.surface,
          borderBottomColor: theme.border,
        },
      ]}
    >
      {/* LOGO + TEXTO */}
      <View style={styles.left}>
        <Image
          source={require('../../assets/logoxdsinfondo.png')}
          style={styles.logo}
        />
        <View>
          <Text style={[styles.title, { color: theme.text }]}>
            TxDxSecure AI
          </Text>
          <Text style={[styles.subtitle, { color: theme.mutedText }]}>
            Online
          </Text>
        </View>
      </View>

      {/* ACCIONES */}
      <View style={styles.actions}>
        {/* TOGGLE TEMA */}
        <IconButton
          icon={isDark ? 'weather-sunny' : 'weather-night'}
          iconColor={theme.primary}
          size={22}
          onPress={toggleTheme}
        />

        {/* CERRAR SESIÓN */}
        <IconButton
          icon="logout"
          iconColor={theme.mutedText}
          size={22}
          onPress={handleLogout}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 34,
    height: 34,
    marginRight: 12,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
  },
});
