import React from 'react';
import { View, Text, ScrollView, Pressable, Alert, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider, VegDot } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { lines, restaurantName, inc, dec, remove, clear, itemTotal, deliveryFee, taxes, grandTotal, itemCount } = useCart();

  const confirmClear = () =>
    Alert.alert('Clear cart?', 'This will remove all items from your cart.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clear },
    ]);

  if (itemCount === 0) {
    return (
      <Screen>
        <AppHeader title="Cart" navigation={navigation} />
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Pressable style={styles.browse} onPress={() => navigation.navigate('Main')}>
            <Text style={styles.browseText}>Browse Restaurants</Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader
        title="Your Cart"
        subtitle={restaurantName}
        navigation={navigation}
        right={
          <Pressable hitSlop={8} onPress={confirmClear}>
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 120 }}>
        <Card style={{ padding: 0 }}>
          {lines.map((l, i) => (
            <View key={l.uid} style={[styles.item, i < lines.length - 1 && styles.itemBorder]}>
              <View style={styles.itemTop}>
                <VegDot isVeg={l.item.isVeg} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{l.item.name}</Text>
                  {l.addons.length > 0 && (
                    <Text style={styles.addon}>{l.addons.map((a) => a.name).join(', ')}</Text>
                  )}
                </View>
                <View style={styles.stepper}>
                  <Pressable onPress={() => dec(l.uid)} style={styles.stepBtn}><Text style={styles.stepText}>–</Text></Pressable>
                  <Text style={styles.qty}>{l.qty}</Text>
                  <Pressable onPress={() => inc(l.uid)} style={styles.stepBtn}><Text style={styles.stepText}>+</Text></Pressable>
                </View>
                <Text style={styles.price}>₹{l.unitPrice * l.qty}</Text>
              </View>
              <Pressable hitSlop={8} style={styles.removeBtn} onPress={() => remove(l.uid)}>
                <Text style={styles.removeText}>🗑  Remove</Text>
              </Pressable>
            </View>
          ))}
        </Card>

        <Pressable style={styles.coupon} onPress={() => navigation.navigate('Coupon')}>
          <Text style={styles.couponText}>🏷️  Apply Coupon</Text>
          <Text style={styles.chev}>›</Text>
        </Pressable>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.billTitle}>Bill Details</Text>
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
          <Text style={styles.footSub}>{itemCount} item{itemCount > 1 ? 's' : ''}</Text>
        </View>
        <Pressable style={styles.checkout} onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.checkoutText}>Proceed to Pay →</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

function Row({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { padding: 14 },
  itemBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  itemTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  itemName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  addon: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.primary, borderRadius: 8, overflow: 'hidden' },
  stepBtn: { paddingHorizontal: 10, paddingVertical: 5 },
  stepText: { color: COLORS.primary, fontSize: 16, fontWeight: '800' },
  qty: { fontSize: 14, fontWeight: '800', color: COLORS.primary, minWidth: 18, textAlign: 'center' },
  price: { fontSize: 14, fontWeight: '700', color: COLORS.text, minWidth: 54, textAlign: 'right' },
  removeBtn: { alignSelf: 'flex-start', marginTop: 8, marginLeft: 26 },
  removeText: { fontSize: 12, color: COLORS.danger, fontWeight: '700' },
  clearText: { fontSize: 14, color: COLORS.danger, fontWeight: '800' },
  coupon: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 16, marginTop: 14, borderWidth: 1, borderColor: COLORS.border },
  couponText: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  chev: { fontSize: 22, color: COLORS.textFaint },
  billTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  rowLabel: { fontSize: 14, color: COLORS.textMuted },
  rowValue: { fontSize: 14, color: COLORS.text },
  bold: { fontWeight: '800', color: COLORS.text, fontSize: 16 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
  footTotal: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  footSub: { fontSize: 12, color: COLORS.textMuted },
  checkout: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingVertical: 14, paddingHorizontal: 24 },
  checkoutText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyEmoji: { fontSize: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginTop: 12, marginBottom: 18 },
  browse: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingVertical: 12, paddingHorizontal: 24 },
  browseText: { color: '#fff', fontWeight: '800' },
});
