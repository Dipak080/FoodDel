import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';

const days = ['Today', 'Tomorrow', 'Mon 10', 'Tue 11'];
const slots = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM'];

export default function ScheduleOrderScreen({ navigation }) {
  const [day, setDay] = useState('Today');
  const [slot, setSlot] = useState('7:30 PM');

  return (
    <Screen>
      <AppHeader title="Schedule Order" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Text style={styles.note}>📅 Choose when you'd like your order delivered.</Text>

        <Text style={styles.section}>Select day</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {days.map((d) => (
            <Pressable key={d} style={[styles.day, day === d && styles.dayOn]} onPress={() => setDay(d)}>
              <Text style={[styles.dayText, day === d && styles.dayTextOn]}>{d}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.section}>Select time slot</Text>
        <View style={styles.slots}>
          {slots.map((sl) => (
            <Pressable key={sl} style={[styles.slot, slot === sl && styles.slotOn]} onPress={() => setSlot(sl)}>
              <Text style={[styles.slotText, slot === sl && styles.slotTextOn]}>{sl}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.summary}>Scheduled for {day}, {slot}</Text>
        <PrimaryButton title="Confirm Schedule" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { fontSize: 14, color: COLORS.textMuted, lineHeight: 20 },
  section: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 22, marginBottom: 12 },
  day: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, marginRight: 10, backgroundColor: COLORS.surface },
  dayOn: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dayText: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  dayTextOn: { color: '#fff' },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slot: { width: '22%', alignItems: 'center', paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surface },
  slotOn: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  slotText: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  slotTextOn: { color: COLORS.primaryDark },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
  summary: { textAlign: 'center', fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
});
