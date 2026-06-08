import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { orders } from '../data/appData';

const statusColor = { Delivered: COLORS.success, Cancelled: COLORS.danger, 'On the way': COLORS.primary };

export default function OrdersScreen({ navigation }) {
  return (
    <Screen>
      <AppHeader title="My Orders" />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, gap: 14 }}>
        {orders.map((o) => (
          <Card key={o.id}>
            <View style={styles.head}>
              <View>
                <Text style={styles.rest}>{o.restaurant}</Text>
                <Text style={styles.id}>Order {o.id}</Text>
              </View>
              <Text style={[styles.status, { color: statusColor[o.status] || COLORS.textMuted }]}>● {o.status}</Text>
            </View>
            <Divider />
            {o.items.map((it, i) => (
              <Text key={i} style={styles.item}>• {it}</Text>
            ))}
            <Text style={styles.date}>{o.date}</Text>
            <View style={styles.foot}>
              <Text style={styles.total}>₹{o.total}</Text>
              <View style={styles.actions}>
                {o.status === 'Delivered' && !o.rated && (
                  <Pressable style={styles.outBtn} onPress={() => navigation.navigate('RateOrder', { order: o })}>
                    <Text style={styles.outText}>Rate</Text>
                  </Pressable>
                )}
                <Pressable style={styles.outBtn} onPress={() => navigation.navigate('OrderTracking', { order: o })}>
                  <Text style={styles.outText}>Track</Text>
                </Pressable>
                <Pressable style={styles.reorder}>
                  <Text style={styles.reorderText}>Reorder</Text>
                </Pressable>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  rest: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  id: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  status: { fontSize: 12, fontWeight: '700' },
  item: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  date: { fontSize: 12, color: COLORS.textFaint, marginTop: 8 },
  foot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  total: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  actions: { flexDirection: 'row', gap: 8 },
  outBtn: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 7 },
  outText: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  reorder: { backgroundColor: COLORS.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 7 },
  reorderText: { fontSize: 13, fontWeight: '700', color: '#fff' },
});
