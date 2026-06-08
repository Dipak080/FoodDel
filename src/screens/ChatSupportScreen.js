import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { Screen, AppHeader } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';

const initial = [
  { id: 1, from: 'bot', text: 'Hi! 👋 I\'m your FoodDel assistant. How can I help you today?' },
  { id: 2, from: 'bot', text: 'You can ask about your order, refunds, or offers.' },
];
const quick = ['Where is my order?', 'Request a refund', 'Apply a coupon'];

export default function ChatSupportScreen({ navigation }) {
  const [msgs, setMsgs] = useState(initial);
  const [text, setText] = useState('');

  const send = (t) => {
    const body = t || text;
    if (!body.trim()) return;
    setMsgs((p) => [...p, { id: Date.now(), from: 'me', text: body }]);
    setText('');
    setTimeout(() => {
      setMsgs((p) => [...p, { id: Date.now() + 1, from: 'bot', text: 'Thanks! A support agent will assist you shortly. 🙌' }]);
    }, 600);
  };

  return (
    <Screen bg={COLORS.bg}>
      <AppHeader title="Support Chat" subtitle="Online · replies in ~1 min" navigation={navigation} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: SPACING.lg, gap: 10 }}>
          {msgs.map((m) => (
            <View key={m.id} style={[styles.bubble, m.from === 'me' ? styles.me : styles.bot]}>
              <Text style={[styles.bubbleText, m.from === 'me' && { color: '#fff' }]}>{m.text}</Text>
            </View>
          ))}
          <View style={styles.quickRow}>
            {quick.map((q) => (
              <Pressable key={q} style={styles.quick} onPress={() => send(q)}>
                <Text style={styles.quickText}>{q}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        <View style={styles.inputBar}>
          <TextInput style={styles.input} placeholder="Type a message…" placeholderTextColor={COLORS.textFaint} value={text} onChangeText={setText} />
          <Pressable style={styles.sendBtn} onPress={() => send()}>
            <Text style={styles.sendIcon}>➤</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 16 },
  bot: { backgroundColor: COLORS.surface, alignSelf: 'flex-start', borderTopLeftRadius: 4 },
  me: { backgroundColor: COLORS.primary, alignSelf: 'flex-end', borderTopRightRadius: 4 },
  bubbleText: { fontSize: 14, color: COLORS.text, lineHeight: 20 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  quick: { borderWidth: 1, borderColor: COLORS.primary, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: COLORS.surface },
  quickText: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: SPACING.md, backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.divider },
  input: { flex: 1, backgroundColor: COLORS.bg, borderRadius: RADIUS.pill, paddingHorizontal: 16, paddingVertical: 12, fontSize: 14, color: COLORS.text },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  sendIcon: { color: '#fff', fontSize: 18 },
});
