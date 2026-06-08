import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Screen, PrimaryButton, Field, Divider } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { addresses } from '../data/appData';

export default function LocationScreen({ navigation }) {
  return (
    <Screen bg={COLORS.surface}>
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.mapMock}>
          <Text style={styles.pin}>📍</Text>
          <Text style={styles.mapText}>Map preview</Text>
        </View>

        <Pressable style={styles.detectBtn}>
          <Text style={styles.detectIcon}>🎯</Text>
          <Text style={styles.detectText}>Use my current location</Text>
        </Pressable>

        <Field label="Search for area, street name…" icon="🔍" placeholder="e.g. Salt Lake, Kolkata" />

        <Text style={styles.saved}>SAVED ADDRESSES</Text>
        {addresses.map((a) => (
          <View key={a.id}>
            <Pressable style={styles.addrRow} onPress={() => navigation.replace('Main')}>
              <Text style={styles.addrIcon}>{a.type}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.addrLabel}>{a.label}</Text>
                <Text style={styles.addrLine} numberOfLines={1}>{a.line}</Text>
              </View>
              <Text style={styles.chev}>›</Text>
            </Pressable>
            <Divider />
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Confirm Location" onPress={() => navigation.replace('Main')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { padding: SPACING.lg },
  mapMock: {
    height: 180, borderRadius: RADIUS.lg, backgroundColor: COLORS.bg,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    borderWidth: 1, borderColor: COLORS.border,
  },
  pin: { fontSize: 40 },
  mapText: { color: COLORS.textMuted, marginTop: 6 },
  detectBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.divider, marginBottom: 16,
  },
  detectIcon: { fontSize: 18 },
  detectText: { color: COLORS.primary, fontWeight: '700', fontSize: 15 },
  saved: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 8, marginBottom: 8 },
  addrRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  addrIcon: { fontSize: 22 },
  addrLabel: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  addrLine: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  chev: { fontSize: 24, color: COLORS.textFaint },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
});
