import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, PrimaryButton, Card } from '../components/ui';
import { COLORS, SPACING } from '../theme';

const steps = [
  { icon: '📤', text: 'Share your code with friends' },
  { icon: '🛒', text: 'They place their first order' },
  { icon: '🎁', text: 'You both get ₹100 off!' },
];

export default function ReferEarnScreen({ navigation }) {
  return (
    <Screen>
      <AppHeader title="Refer & Earn" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>🎁</Text>
          <Text style={styles.heroTitle}>Give ₹100, Get ₹100</Text>
          <Text style={styles.heroSub}>Invite friends to FoodDel and you both save on your next order.</Text>
        </View>

        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>YOUR REFERRAL CODE</Text>
          <View style={styles.codeRow}>
            <Text style={styles.code}>DIPAK100</Text>
            <Pressable style={styles.copy}><Text style={styles.copyText}>Copy</Text></Pressable>
          </View>
        </View>

        <Text style={styles.section}>HOW IT WORKS</Text>
        <Card>
          {steps.map((s, i) => (
            <View key={i} style={styles.step}>
              <Text style={styles.stepIcon}>{s.icon}</Text>
              <Text style={styles.stepText}>{s.text}</Text>
            </View>
          ))}
        </Card>

        <View style={{ marginTop: 22 }}>
          <PrimaryButton title="📤  Share Invite" onPress={() => {}} />
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}><Text style={styles.statNum}>3</Text><Text style={styles.statLabel}>Invited</Text></View>
          <View style={styles.stat}><Text style={styles.statNum}>₹200</Text><Text style={styles.statLabel}>Earned</Text></View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: 16 },
  heroEmoji: { fontSize: 60 },
  heroTitle: { fontSize: 24, fontWeight: '900', color: COLORS.text, marginTop: 10 },
  heroSub: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginTop: 8, lineHeight: 20, paddingHorizontal: 20 },
  codeCard: { backgroundColor: COLORS.primaryLight, borderRadius: 16, padding: 18, marginTop: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: COLORS.primary },
  codeLabel: { fontSize: 11, fontWeight: '800', color: COLORS.primaryDark, letterSpacing: 1 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  code: { fontSize: 26, fontWeight: '900', color: COLORS.text, letterSpacing: 2 },
  copy: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 8 },
  copyText: { color: '#fff', fontWeight: '800' },
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 },
  stepIcon: { fontSize: 24 },
  stepText: { fontSize: 14, color: COLORS.text, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 22 },
  stat: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 14, padding: 18, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  statNum: { fontSize: 24, fontWeight: '900', color: COLORS.primary },
  statLabel: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
});
