import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Field } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { coupons } from '../data/appData';

export default function CouponScreen({ navigation }) {
  const [applied, setApplied] = useState(null);

  return (
    <Screen>
      <AppHeader title="Apply Coupon" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <View style={styles.inputRow}>
          <View style={{ flex: 1 }}>
            <Field icon="🏷️" placeholder="Enter coupon code" autoCapitalize="characters" />
          </View>
          <Pressable style={styles.applyBtn}><Text style={styles.applyText}>APPLY</Text></Pressable>
        </View>

        <Text style={styles.section}>AVAILABLE COUPONS</Text>
        {coupons.map((c) => (
          <View key={c.id} style={[styles.coupon, applied === c.id && styles.couponOn]}>
            <View style={styles.codeRow}>
              <View style={styles.codeBox}><Text style={styles.code}>{c.code}</Text></View>
              <Pressable onPress={() => { setApplied(c.id); setTimeout(() => navigation.goBack(), 400); }}>
                <Text style={styles.apply}>{applied === c.id ? 'APPLIED ✓' : 'APPLY'}</Text>
              </Pressable>
            </View>
            <Text style={styles.desc}>{c.desc}</Text>
            <Text style={styles.min}>Valid on orders above ₹{c.min}</Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  inputRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  applyBtn: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingHorizontal: 18, paddingVertical: 15 },
  applyText: { color: '#fff', fontWeight: '800' },
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 8, marginBottom: 12 },
  coupon: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, padding: 16, marginBottom: 12, backgroundColor: COLORS.surface },
  couponOn: { borderColor: COLORS.success, backgroundColor: '#F1FBF6' },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  codeBox: { borderWidth: 1, borderStyle: 'dashed', borderColor: COLORS.primary, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 5 },
  code: { color: COLORS.primaryDark, fontWeight: '900', fontSize: 14 },
  apply: { color: COLORS.primary, fontWeight: '900', fontSize: 14 },
  desc: { fontSize: 14, color: COLORS.text, fontWeight: '600', marginTop: 12 },
  min: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
});
