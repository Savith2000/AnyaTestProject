import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS } from '../theme';
import { CHAT_RESPONSES } from '../data/mockData';

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: CHAT_RESPONSES.greeting },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  const quickPrompts = [
    { label: 'Plan me a trip ✈️', key: 'trip' },
    { label: "What's my delay?", key: 'delay' },
    { label: 'Check my points', key: 'points' },
  ];

  const send = (text, key) => {
    const userMsg = { id: Date.now(), from: 'user', text };
    const botMsg = {
      id: Date.now() + 1,
      from: 'bot',
      text: CHAT_RESPONSES[key] || CHAT_RESPONSES.fallback,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Chat header */}
      <View
        style={{
          padding: SPACE.lg,
          paddingBottom: SPACE.md,
          backgroundColor: COLORS.card,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontFamily: FONTS.bold,
            color: COLORS.text,
          }}
        >
          AeroLink AI
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamily: FONTS.regular,
            color: COLORS.textMuted,
          }}
        >
          Your personal travel assistant
        </Text>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1, padding: SPACE.md }}
        contentContainerStyle={{ paddingBottom: 10 }}
      >
        {messages.map((m) => (
          <View
            key={m.id}
            style={{
              maxWidth: '82%',
              alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor:
                m.from === 'user' ? COLORS.primary : COLORS.card,
              borderRadius: 20,
              borderBottomRightRadius: m.from === 'user' ? 4 : 20,
              borderBottomLeftRadius: m.from === 'bot' ? 4 : 20,
              padding: 14,
              marginBottom: 10,
              shadowColor: COLORS.shadow,
              shadowOpacity: m.from === 'bot' ? 1 : 0,
              shadowRadius: 6,
              elevation: 1,
            }}
          >
            <Text
              style={{
                color: m.from === 'user' ? '#fff' : COLORS.text,
                fontFamily: FONTS.regular,
                fontSize: 14,
                lineHeight: 21,
              }}
            >
              {m.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Quick prompts */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          paddingHorizontal: 12,
          paddingVertical: 8,
          flexGrow: 0,
        }}
      >
        {quickPrompts.map((p) => (
          <TouchableOpacity
            key={p.key}
            onPress={() => send(p.label, p.key)}
            style={{
              backgroundColor: COLORS.card,
              borderRadius: RADIUS.pill,
              paddingHorizontal: 16,
              paddingVertical: 10,
              marginRight: 8,
              borderWidth: 1,
              borderColor: COLORS.border,
            }}
          >
            <Text
              style={{
                fontFamily: FONTS.medium,
                color: COLORS.primary,
                fontSize: 13,
              }}
            >
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Input bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 12,
          backgroundColor: COLORS.card,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
        }}
      >
        <TextInput
          style={{
            flex: 1,
            backgroundColor: COLORS.bg,
            borderRadius: RADIUS.pill,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontFamily: FONTS.regular,
            fontSize: 14,
            color: COLORS.text,
          }}
          placeholder="Ask anything..."
          placeholderTextColor={COLORS.textMuted}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() =>
            input.trim() && send(input, 'fallback')
          }
        />
        <TouchableOpacity
          onPress={() => input.trim() && send(input, 'fallback')}
          style={{
            width: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: COLORS.primary,
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: 8,
          }}
        >
          <Text
            style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}
          >
            ↑
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
