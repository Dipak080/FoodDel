import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { offers, coupons } from '../data/appData';

export default function OffersScreen({ navigation }) {
  return (
    <Screen>
      <AppHeader title="Offers & Deals" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        {offers.map((o) => (
          <View key={o.id} style={[styles.banner, { backgroundColor: o.color }]}>
            <Text style={styles.bTitle}>{o.title}</Text>
            <Text style={styles.bSub}>{o.sub}</Text>
          </View>
        ))}

        <Text style={styles.section}>COUPONS FOR YOU</Text>
        {coupons.map((c) => (
          <View key={c.id} style={styles.coupon}>
            <View style={styles.codeBox}>
              <Text style={styles.code}>{c.code}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.desc}>{c.desc}</Text>
              <Text style={styles.min}>Min order ₹{c.min}</Text>
            </View>
            <Pressable style={styles.applyBtn} onPress={() => navigation.navigate('Coupon')}>
              <Text style={styles.applyText}>APPLY</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: RADIUS.lg, padding: 22, marginBottom: 12 },
  bTitle: { color: '#fff', fontSize: 26, fontWeight: '900' },
  bSub: { color: '#fff', fontSize: 14, marginTop: 4, opacity: 0.95 },
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 12, marginBottom: 10 },
  coupon: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed' },
  codeBox: { backgroundColor: COLORS.primaryLight, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 14 },
  code: { color: COLORS.primaryDark, fontWeight: '900', fontSize: 12, transform: [{ rotate: '-90deg' }], width: 70, textAlign: 'center' },
  desc: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  min: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  applyBtn: { paddingHorizontal: 6 },
  applyText: { color: COLORS.primary, fontWeight: '900', fontSize: 13 },
});
