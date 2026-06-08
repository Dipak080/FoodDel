import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, PrimaryButton, Field } from '../components/ui';
import { COLORS, SPACING } from '../theme';

const guests = [1, 2, 3, 4, 5, 6];
const times = ['12:30', '1:30', '7:00', '8:00', '8:30', '9:00'];

export default function TableBookingScreen({ navigation, route }) {
  const restaurant = route.params?.restaurant || { name: 'Spice Junction' };
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState('8:00');

  return (
    <Screen>
      <AppHeader title="Book a Table" subtitle={restaurant.name} navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Text style={styles.section}>Number of guests</Text>
        <View style={styles.row}>
          {guests.map((g) => (
            <Pressable key={g} style={[styles.bubble, people === g && styles.bubbleOn]} onPress={() => setPeople(g)}>
              <Text style={[styles.bubbleText, people === g && styles.bubbleTextOn]}>{g}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>Select date</Text>
        <Field icon="📅" placeholder="Today, Jun 8" />

        <Text style={styles.section}>Select time</Text>
        <View style={styles.slots}>
          {times.map((t) => (
            <Pressable key={t} style={[styles.slot, time === t && styles.slotOn]} onPress={() => setTime(t)}>
              <Text style={[styles.slotText, time === t && styles.slotTextOn]}>{t} PM</Text>
            </Pressable>
          ))}
        </View>

        <Field label="Special request (optional)" placeholder="e.g. Window seat, birthday" style={{ marginTop: 22 }} />
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.summary}>{people} guests · Today · {time} PM</Text>
        <PrimaryButton title="Confirm Booking" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 18, marginBottom: 12 },
  row: { flexDirection: 'row', gap: 10 },
  bubble: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surface },
  bubbleOn: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  bubbleText: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  bubbleTextOn: { color: '#fff' },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slot: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surface },
  slotOn: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  slotText: { fontSize: 14, fontWeight: '700', color: COLORS.textMuted },
  slotTextOn: { color: COLORS.primaryDark },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
  summary: { textAlign: 'center', fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
});
