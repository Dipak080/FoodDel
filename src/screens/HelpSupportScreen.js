import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { faqs } from '../data/appData';

const topics = [
  { icon: '🧾', label: 'Order issues' },
  { icon: '💳', label: 'Payment & refunds' },
  { icon: '📍', label: 'Address & delivery' },
  { icon: '👤', label: 'Account' },
];

export default function HelpSupportScreen({ navigation }) {
  const [open, setOpen] = useState(null);
  return (
    <Screen>
      <AppHeader title="Help & Support" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <View style={styles.grid}>
          {topics.map((t) => (
            <Pressable key={t.label} style={styles.topic}>
              <Text style={styles.topicIcon}>{t.icon}</Text>
              <Text style={styles.topicLabel}>{t.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>FREQUENTLY ASKED</Text>
        <Card style={{ padding: 0 }}>
          {faqs.map((f, i) => (
            <View key={f.id} style={[i < faqs.length - 1 && styles.border]}>
              <Pressable style={styles.qRow} onPress={() => setOpen(open === f.id ? null : f.id)}>
                <Text style={styles.q}>{f.q}</Text>
                <Text style={styles.chev}>{open === f.id ? '−' : '+'}</Text>
              </Pressable>
              {open === f.id && <Text style={styles.a}>{f.a}</Text>}
            </View>
          ))}
        </Card>

        <Pressable style={styles.chatBtn} onPress={() => navigation.navigate('ChatSupport')}>
          <Text style={styles.chatText}>💬  Chat with us</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  topic: { width: '47%', backgroundColor: COLORS.surface, borderRadius: 14, padding: 18, borderWidth: 1, borderColor: COLORS.border },
  topicIcon: { fontSize: 26 },
  topicLabel: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginTop: 8 },
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  border: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  qRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  q: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text },
  chev: { fontSize: 22, color: COLORS.primary, fontWeight: '700' },
  a: { fontSize: 13, color: COLORS.textMuted, paddingHorizontal: 16, paddingBottom: 16, lineHeight: 20 },
  chatBtn: { backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 22 },
  chatText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
