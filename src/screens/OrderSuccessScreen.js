import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';

export default function OrderSuccessScreen({ navigation, route }) {
  const total = route.params?.total || 465;
  return (
    <Screen bg={COLORS.surface}>
      <View style={styles.body}>
        <View style={styles.circle}>
          <Text style={styles.tick}>✓</Text>
        </View>
        <Text style={styles.title}>Order Placed!</Text>
        <Text style={styles.sub}>Your order has been confirmed and is being prepared. You'll receive updates shortly.</Text>

        <View style={styles.card}>
          <Row label="Order ID" value="#4822" />
          <Row label="Amount Paid" value={`₹${total}`} />
          <Row label="Est. Delivery" value="30-35 min" />
        </View>
      </View>

      <View style={styles.footer}>
        <PrimaryButton title="Track Order" onPress={() => navigation.replace('OrderTracking')} />
        <PrimaryButton variant="outline" title="Back to Home" style={{ marginTop: 12 }} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Main' }] })} />
      </View>
    </Screen>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rLabel}>{label}</Text>
      <Text style={styles.rValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
  circle: { width: 110, height: 110, borderRadius: 55, backgroundColor: COLORS.success, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  tick: { color: '#fff', fontSize: 60, fontWeight: '900' },
  title: { fontSize: 28, fontWeight: '900', color: COLORS.text },
  sub: { fontSize: 15, color: COLORS.textMuted, textAlign: 'center', marginTop: 12, lineHeight: 22 },
  card: { width: '100%', backgroundColor: COLORS.bg, borderRadius: 16, padding: 18, marginTop: 28 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7 },
  rLabel: { fontSize: 14, color: COLORS.textMuted },
  rValue: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  footer: { padding: SPACING.lg },
});
