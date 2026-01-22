import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, IconButton } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChat } from '../contexts/ChatContext';
import { useTheme } from '../theme/ThemeContext';

export default function ChatInput() {
  const [text, setText] = useState('');
  const { sendMessage, cancelStream, isStreaming } = useChat();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme(); // ✅ CLAVE

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text);
    setText('');
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          paddingBottom: Math.max(insets.bottom, 8), // ✅ evita huecos
        },
      ]}
    >
      <TextInput
        mode="outlined"
        value={text}
        onChangeText={setText}
        placeholder="Escribe un mensaje…"
        multiline
        maxLength={4000}
        style={styles.input}
        theme={{
          colors: {
            primary: theme.primary,
            background: theme.surface,
            text: theme.text,
            placeholder: theme.mutedText,
            outline: theme.border,
          },
        }}
      />

      <IconButton
        icon={isStreaming ? 'stop-circle' : 'send'}
        size={26}
        iconColor={theme.primary}
        onPress={isStreaming ? cancelStream : handleSend}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingTop: 6,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    marginRight: 4,
    maxHeight: 120, // ✅ evita que el input rompa el layout
  },
});
