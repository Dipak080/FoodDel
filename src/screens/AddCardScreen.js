import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Screen, AppHeader, Field, PrimaryButton } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';

export default function AddCardScreen({ navigation }) {
  const [number, setNumber] = useState('');
  const [name, setName] = useState('');

  return (
    <Screen bg={COLORS.surface}>
      <AppHeader title="Add New Card" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        {/* Card preview */}
        <View style={styles.card}>
          <Text style={styles.chip}>▭</Text>
          <Text style={styles.cardNum}>{number || '•••• •••• •••• ••••'}</Text>
          <View style={styles.cardBottom}>
            <View>
              <Text style={styles.cardSmallLabel}>CARD HOLDER</Text>
              <Text style={styles.cardSmall}>{name || 'YOUR NAME'}</Text>
            </View>
            <Text style={styles.brand}>VISA</Text>
          </View>
        </View>

        <Field label="Card number" icon="💳" placeholder="1234 5678 9012 3456" keyboardType="number-pad" value={number} onChangeText={setNumber} maxLength={19} />
        <Field label="Card holder name" placeholder="Name on card" value={name} onChangeText={setName} autoCapitalize="characters" />
        <View style={styles.rowFields}>
          <View style={{ flex: 1 }}><Field label="Expiry" placeholder="MM/YY" keyboardType="number-pad" /></View>
          <View style={{ flex: 1 }}><Field label="CVV" placeholder="•••" keyboardType="number-pad" secureTextEntry maxLength={3} /></View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Save Card" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.text, borderRadius: RADIUS.lg, padding: 22, height: 180, justifyContent: 'space-between', marginBottom: 24 },
  chip: { color: '#FFD700', fontSize: 26 },
  cardNum: { color: '#fff', fontSize: 20, letterSpacing: 2, fontWeight: '700' },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  cardSmallLabel: { color: '#aaa', fontSize: 10, letterSpacing: 1 },
  cardSmall: { color: '#fff', fontSize: 14, fontWeight: '700', marginTop: 2 },
  brand: { color: '#fff', fontSize: 20, fontWeight: '900', fontStyle: 'italic' },
  rowFields: { flexDirection: 'row', gap: 14 },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
});
