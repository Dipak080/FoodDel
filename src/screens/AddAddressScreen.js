import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Field, PrimaryButton } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';

const types = [
  { key: 'Home', icon: '🏠' },
  { key: 'Work', icon: '🏢' },
  { key: 'Other', icon: '📍' },
];

export default function AddAddressScreen({ navigation, route }) {
  const editing = route.params?.address;
  const [type, setType] = useState(editing?.label || 'Home');

  return (
    <Screen bg={COLORS.surface}>
      <AppHeader title={editing ? 'Edit Address' : 'Add Address'} navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <View style={styles.mapMock}>
          <Text style={styles.pin}>📍</Text>
          <Text style={styles.mapText}>Drag map to set location</Text>
        </View>

        <Text style={styles.label}>Save as</Text>
        <View style={styles.typeRow}>
          {types.map((t) => (
            <Pressable key={t.key} style={[styles.type, type === t.key && styles.typeOn]} onPress={() => setType(t.key)}>
              <Text style={styles.typeIcon}>{t.icon}</Text>
              <Text style={[styles.typeText, type === t.key && styles.typeTextOn]}>{t.key}</Text>
            </Pressable>
          ))}
        </View>

        <Field label="Flat / House no." placeholder="e.g. 12B" defaultValue={editing?.line?.split(',')[0]} />
        <Field label="Area / Locality" placeholder="e.g. Lake Garden" />
        <Field label="Landmark (optional)" placeholder="e.g. Near City Mall" />
        <Field label="Receiver phone" placeholder="+91" keyboardType="phone-pad" defaultValue={editing?.phone} />
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Save Address" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapMock: { height: 160, borderRadius: RADIUS.lg, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', marginBottom: 18, borderWidth: 1, borderColor: COLORS.border },
  pin: { fontSize: 38 },
  mapText: { color: COLORS.textMuted, marginTop: 6 },
  label: { fontSize: 13, fontWeight: '700', color: COLORS.text, marginBottom: 10 },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  type: { flex: 1, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingVertical: 14 },
  typeOn: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  typeIcon: { fontSize: 22 },
  typeText: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, fontWeight: '600' },
  typeTextOn: { color: COLORS.primaryDark },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
});
