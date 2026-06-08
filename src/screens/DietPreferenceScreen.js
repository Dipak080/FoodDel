import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';

const diets = [
  { key: 'all', icon: '🍽️', title: 'Everything', sub: 'Show all dishes' },
  { key: 'veg', icon: '🥗', title: 'Vegetarian', sub: 'Only pure veg dishes' },
  { key: 'vegan', icon: '🌱', title: 'Vegan', sub: 'No animal products' },
  { key: 'nonveg', icon: '🍗', title: 'Non-Vegetarian', sub: 'Include meat & seafood' },
];
const allergens = ['Peanuts', 'Gluten', 'Dairy', 'Soy', 'Shellfish', 'Eggs'];

export default function DietPreferenceScreen({ navigation }) {
  const [diet, setDiet] = useState('all');
  const [avoid, setAvoid] = useState([]);
  const toggle = (a) => setAvoid((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));

  return (
    <Screen>
      <AppHeader title="Diet Preference" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Text style={styles.section}>Your preference</Text>
        {diets.map((d) => (
          <Pressable key={d.key} style={[styles.card, diet === d.key && styles.cardOn]} onPress={() => setDiet(d.key)}>
            <Text style={styles.icon}>{d.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{d.title}</Text>
              <Text style={styles.sub}>{d.sub}</Text>
            </View>
            <View style={[styles.radio, diet === d.key && styles.radioOn]}>
              {diet === d.key && <View style={styles.dot} />}
            </View>
          </Pressable>
        ))}

        <Text style={styles.section}>Allergens to avoid</Text>
        <View style={styles.chips}>
          {allergens.map((a) => {
            const on = avoid.includes(a);
            return (
              <Pressable key={a} style={[styles.chip, on && styles.chipOn]} onPress={() => toggle(a)}>
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{on ? '✓ ' : ''}{a}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={{ marginTop: 24 }}>
          <PrimaryButton title="Save Preference" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 14, marginBottom: 12 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: COLORS.surface, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  cardOn: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  icon: { fontSize: 26 },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: COLORS.primary },
  dot: { width: 11, height: 11, borderRadius: 6, backgroundColor: COLORS.primary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 10 },
  chipOn: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  chipText: { fontSize: 14, color: COLORS.textMuted, fontWeight: '600' },
  chipTextOn: { color: COLORS.primaryDark },
});
