import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Field, PrimaryButton, Card } from '../components/ui';
import { COLORS, SPACING } from '../theme';

const tags = ['Delicious 😋', 'Well packed 📦', 'On time ⏱️', 'Value for money 💰', 'Hot & fresh 🔥'];

export default function RateOrderScreen({ navigation, route }) {
  const order = route.params?.order || { restaurant: 'Spice Junction' };
  const [food, setFood] = useState(0);
  const [delivery, setDelivery] = useState(0);
  const [selected, setSelected] = useState([]);

  const toggle = (t) => setSelected((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  return (
    <Screen bg={COLORS.surface}>
      <AppHeader title="Rate your order" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Card style={styles.center}>
          <Text style={styles.rest}>{order.restaurant}</Text>
          <Text style={styles.label}>How was the food?</Text>
          <Stars value={food} onChange={setFood} />
        </Card>

        <Card style={[styles.center, { marginTop: 14 }]}>
          <Text style={styles.label}>How was the delivery?</Text>
          <Stars value={delivery} onChange={setDelivery} />
        </Card>

        <Text style={styles.section}>What went well?</Text>
        <View style={styles.tags}>
          {tags.map((t) => {
            const on = selected.includes(t);
            return (
              <Pressable key={t} style={[styles.tag, on && styles.tagOn]} onPress={() => toggle(t)}>
                <Text style={[styles.tagText, on && styles.tagTextOn]}>{t}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={{ marginTop: 18 }}>
          <Field label="Add a review (optional)" placeholder="Tell us more…" multiline numberOfLines={4} style={{ height: 100 }} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton title="Submit Review" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}

function Stars({ value, onChange }) {
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable key={n} onPress={() => onChange(n)}>
          <Text style={[styles.star, n <= value && styles.starOn]}>★</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  rest: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  label: { fontSize: 14, color: COLORS.textMuted, marginTop: 12 },
  stars: { flexDirection: 'row', gap: 8, marginTop: 12 },
  star: { fontSize: 40, color: COLORS.border },
  starOn: { color: COLORS.star },
  section: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 22, marginBottom: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tag: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 },
  tagOn: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  tagText: { fontSize: 13, color: COLORS.textMuted, fontWeight: '600' },
  tagTextOn: { color: COLORS.primaryDark },
  footer: { padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
});
