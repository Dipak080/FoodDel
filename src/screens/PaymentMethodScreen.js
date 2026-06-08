import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { paymentMethods } from '../data/appData';

export default function PaymentMethodScreen({ navigation }) {
  const [selected, setSelected] = useState(paymentMethods[0].id);
  const grouped = {
    UPI: paymentMethods.filter((p) => p.type === 'UPI'),
    Cards: paymentMethods.filter((p) => p.type === 'Card'),
    More: paymentMethods.filter((p) => ['Wallet', 'COD'].includes(p.type)),
  };

  return (
    <Screen>
      <AppHeader title="Payment Methods" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        {Object.entries(grouped).map(([group, items]) => (
          <View key={group} style={{ marginBottom: 18 }}>
            <Text style={styles.group}>{group.toUpperCase()}</Text>
            <Card style={{ padding: 0 }}>
              {items.map((p, i) => (
                <Pressable key={p.id} style={[styles.row, i < items.length - 1 && styles.rowBorder]} onPress={() => setSelected(p.id)}>
                  <Text style={styles.icon}>{p.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.label}>{p.label}</Text>
                    <Text style={styles.detail}>{p.detail}</Text>
                  </View>
                  <View style={[styles.radio, selected === p.id && styles.radioOn]}>
                    {selected === p.id && <View style={styles.dot} />}
                  </View>
                </Pressable>
              ))}
            </Card>
          </View>
        ))}

        <Pressable style={styles.addCard} onPress={() => navigation.navigate('AddCard')}>
          <Text style={styles.addText}>＋  Add new card</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  group: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  icon: { fontSize: 24 },
  label: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  detail: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: COLORS.primary },
  dot: { width: 11, height: 11, borderRadius: 6, backgroundColor: COLORS.primary },
  addCard: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.primary, borderRadius: 14, padding: 16, alignItems: 'center' },
  addText: { color: COLORS.primary, fontWeight: '800', fontSize: 15 },
});
