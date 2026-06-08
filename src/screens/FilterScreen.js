import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, PrimaryButton, Divider } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { filters } from '../data/appData';

export default function FilterScreen({ navigation }) {
  const [sort, setSort] = useState(filters.sort[0]);
  const [quick, setQuick] = useState([]);

  const toggleQuick = (q) =>
    setQuick((prev) => (prev.includes(q) ? prev.filter((x) => x !== q) : [...prev, q]));

  return (
    <Screen bg={COLORS.surface}>
      <AppHeader title="Filters & Sort" navigation={navigation} right={<Pressable onPress={() => { setSort(filters.sort[0]); setQuick([]); }}><Text style={styles.clear}>Clear</Text></Pressable>} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Text style={styles.section}>Sort by</Text>
        {filters.sort.map((s) => (
          <Pressable key={s} style={styles.radioRow} onPress={() => setSort(s)}>
            <Text style={styles.radioLabel}>{s}</Text>
            <View style={[styles.radio, sort === s && styles.radioOn]}>
              {sort === s && <View style={styles.radioDot} />}
            </View>
          </Pressable>
        ))}

        <Divider style={{ marginVertical: 20 }} />

        <Text style={styles.section}>Quick filters</Text>
        <View style={styles.chips}>
          {filters.quick.map((q) => {
            const on = quick.includes(q);
            return (
              <Pressable key={q} style={[styles.chip, on && styles.chipOn]} onPress={() => toggleQuick(q)}>
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{q}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Apply Filters" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  clear: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
  section: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  radioRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  radioLabel: { fontSize: 15, color: COLORS.text },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: COLORS.primary },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: COLORS.primary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 10 },
  chipOn: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  chipText: { fontSize: 14, color: COLORS.textMuted, fontWeight: '600' },
  chipTextOn: { color: COLORS.primaryDark },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
});
