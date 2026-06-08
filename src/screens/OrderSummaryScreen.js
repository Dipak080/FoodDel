import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider, PrimaryButton, VegDot } from '../components/ui';
import { COLORS, SPACING } from '../theme';

const items = [
  { name: 'Chicken Biryani (Full)', isVeg: false, qty: 1, price: 330 },
  { name: 'Butter Naan', isVeg: true, qty: 2, price: 90 },
];

export default function OrderSummaryScreen({ navigation, route }) {
  const total = route.params?.total || 465;
  return (
    <Screen>
      <AppHeader title="Order Summary" subtitle="Spice Junction" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 110 }}>
        <Card style={{ padding: 0 }}>
          {items.map((it, i) => (
            <View key={i} style={[styles.item, i < items.length - 1 && styles.border]}>
              <VegDot isVeg={it.isVeg} />
              <Text style={styles.name}>{it.name}</Text>
              <Text style={styles.qty}>x{it.qty}</Text>
              <Text style={styles.price}>₹{it.price}</Text>
            </View>
          ))}
        </Card>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.billTitle}>Bill Details</Text>
          <Row label="Item total" value="₹420" />
          <Row label="Delivery fee" value="₹30" />
          <Row label="Taxes & charges" value="₹15" />
          <Row label="Coupon (WELCOME50)" value="-₹100" green />
          <Divider />
          <Row label="Grand Total" value={`₹${total}`} bold />
        </Card>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.billTitle}>Delivery to</Text>
          <Text style={styles.addr}>🏠 Home · 12B, Lake Garden, Kolkata</Text>
          <Divider />
          <Text style={styles.addr}>💳 Paid via Google Pay (UPI)</Text>
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Track Order" onPress={() => navigation.navigate('OrderTracking')} />
      </View>
    </Screen>
  );
}

function Row({ label, value, bold, green }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rValue, bold && styles.bold, green && { color: COLORS.success }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 },
  border: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  name: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.text },
  qty: { fontSize: 13, color: COLORS.textMuted, marginRight: 8 },
  price: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  billTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  rLabel: { fontSize: 14, color: COLORS.textMuted },
  rValue: { fontSize: 14, color: COLORS.text },
  bold: { fontWeight: '800', color: COLORS.text, fontSize: 16 },
  addr: { fontSize: 14, color: COLORS.text },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.surface, padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
});
