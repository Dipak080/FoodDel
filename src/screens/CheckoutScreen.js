import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { addresses, paymentMethods } from '../data/appData';
import { useCart } from '../context/CartContext';

export default function CheckoutScreen({ navigation }) {
  const { itemTotal, deliveryFee, taxes, grandTotal, clear } = useCart();
  const [addr] = useState(addresses[0]);
  const [pay, setPay] = useState(paymentMethods[0]);

  const placeOrder = () => {
    const paid = grandTotal;
    clear();
    navigation.replace('OrderSuccess', { total: paid });
  };

  return (
    <Screen>
      <AppHeader title="Checkout" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 120 }}>
        {/* Address */}
        <Card>
          <View style={styles.cardHead}>
            <Text style={styles.cardTitle}>📍 Delivery Address</Text>
            <Pressable onPress={() => navigation.navigate('AddressList')}><Text style={styles.change}>Change</Text></Pressable>
          </View>
          <Text style={styles.addrLabel}>{addr.type} {addr.label}</Text>
          <Text style={styles.addrLine}>{addr.line}</Text>
        </Card>

        {/* Delivery time */}
        <Card style={{ marginTop: 14 }}>
          <View style={styles.cardHead}>
            <Text style={styles.cardTitle}>🕒 Delivery in 30-35 min</Text>
            <Pressable onPress={() => navigation.navigate('ScheduleOrder')}><Text style={styles.change}>Schedule</Text></Pressable>
          </View>
        </Card>

        {/* Payment */}
        <Card style={{ marginTop: 14 }}>
          <View style={styles.cardHead}>
            <Text style={styles.cardTitle}>💳 Payment</Text>
            <Pressable onPress={() => navigation.navigate('PaymentMethod')}><Text style={styles.change}>Change</Text></Pressable>
          </View>
          <Pressable style={styles.payRow} onPress={() => navigation.navigate('PaymentMethod')}>
            <Text style={styles.payIcon}>{pay.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.payLabel}>{pay.label}</Text>
              <Text style={styles.payDetail}>{pay.detail}</Text>
            </View>
          </Pressable>
        </Card>

        {/* Bill */}
        <Card style={{ marginTop: 14 }}>
          <Text style={styles.cardTitle}>Bill Summary</Text>
          <Row label="Item total" value={`₹${itemTotal}`} />
          <Row label="Delivery fee" value={`₹${deliveryFee}`} />
          <Row label="Taxes & charges" value={`₹${taxes}`} />
          <Divider />
          <Row label="To Pay" value={`₹${grandTotal}`} bold />
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footTotal}>₹{grandTotal}</Text>
          <Text style={styles.footSub}>{pay.label}</Text>
        </View>
        <Pressable style={styles.place} onPress={placeOrder}>
          <Text style={styles.placeText}>Place Order</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

function Row({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  change: { color: COLORS.primary, fontWeight: '700', fontSize: 13 },
  addrLabel: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  addrLine: { fontSize: 13, color: COLORS.textMuted, marginTop: 3 },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  payIcon: { fontSize: 24 },
  payLabel: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  payDetail: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5, marginTop: 2 },
  rLabel: { fontSize: 14, color: COLORS.textMuted },
  rValue: { fontSize: 14, color: COLORS.text },
  bold: { fontWeight: '800', color: COLORS.text, fontSize: 16 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
  footTotal: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  footSub: { fontSize: 12, color: COLORS.textMuted },
  place: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingVertical: 14, paddingHorizontal: 36 },
  placeText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
