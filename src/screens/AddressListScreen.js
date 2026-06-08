import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { addresses } from '../data/appData';

export default function AddressListScreen({ navigation }) {
  return (
    <Screen>
      <AppHeader title="Saved Addresses" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, gap: 12 }}>
        <Pressable style={styles.addNew} onPress={() => navigation.navigate('AddAddress')}>
          <Text style={styles.addIcon}>＋</Text>
          <Text style={styles.addText}>Add New Address</Text>
        </Pressable>

        {addresses.map((a) => (
          <Card key={a.id}>
            <View style={styles.head}>
              <Text style={styles.label}>{a.type} {a.label}</Text>
              {a.isDefault && <View style={styles.badge}><Text style={styles.badgeText}>DEFAULT</Text></View>}
            </View>
            <Text style={styles.line}>{a.line}</Text>
            <Text style={styles.phone}>📞 {a.phone}</Text>
            <View style={styles.actions}>
              <Pressable onPress={() => navigation.navigate('AddAddress', { address: a })}><Text style={styles.action}>Edit</Text></Pressable>
              <Text style={styles.sep}>·</Text>
              <Pressable><Text style={styles.action}>Delete</Text></Pressable>
            </View>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  addNew: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.primary, borderRadius: 14, padding: 16, justifyContent: 'center' },
  addIcon: { fontSize: 22, color: COLORS.primary, fontWeight: '800' },
  addText: { color: COLORS.primary, fontWeight: '800', fontSize: 15 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  badge: { backgroundColor: COLORS.primaryLight, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 10, fontWeight: '800', color: COLORS.primaryDark },
  line: { fontSize: 14, color: COLORS.textMuted, marginTop: 8, lineHeight: 20 },
  phone: { fontSize: 13, color: COLORS.textMuted, marginTop: 6 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
  action: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
  sep: { color: COLORS.border },
});
