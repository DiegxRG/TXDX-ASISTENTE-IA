import React, { useRef, useEffect } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useChat } from '../contexts/ChatContext';
import ChatBubble from './ChatBubble';

export default function MessageList() {
  const { messages } = useChat();
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <FlatList
      ref={listRef}
      data={messages}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <ChatBubble message={item} />}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 40,
  },
});