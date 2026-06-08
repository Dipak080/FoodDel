import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider, RatingPill } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { restaurants } from '../data/foodData';

const hours = [
  { day: 'Mon - Fri', time: '11:00 AM - 11:00 PM' },
  { day: 'Sat - Sun', time: '10:00 AM - 12:00 AM' },
];

export default function RestaurantInfoScreen({ navigation, route }) {
  const r = route.params?.restaurant || restaurants[0];
  return (
    <Screen>
      <AppHeader title="Restaurant Info" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Image source={{ uri: r.image }} style={styles.img} />
        <Text style={styles.name}>{r.name}</Text>
        <Text style={styles.cuisine}>{r.cuisines.join(', ')}</Text>
        <View style={styles.metaRow}>
          <RatingPill value={r.rating} />
          <Text style={styles.meta}>{r.deliveryTime} min · ₹{r.priceForTwo} for two</Text>
        </View>

        <Card style={{ marginTop: 18 }}>
          <Text style={styles.cardTitle}>📍 Address</Text>
          <Text style={styles.text}>14, Food Street, Park Avenue, Kolkata 700045</Text>
          <Divider />
          <Text style={styles.cardTitle}>📞 Contact</Text>
          <Text style={styles.text}>+91 90000 12345</Text>
        </Card>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.cardTitle}>🕒 Opening Hours</Text>
          {hours.map((h) => (
            <View key={h.day} style={styles.hourRow}>
              <Text style={styles.day}>{h.day}</Text>
              <Text style={styles.time}>{h.time}</Text>
            </View>
          ))}
        </Card>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.cardTitle}>✨ Features</Text>
          <View style={styles.features}>
            {['🪑 Dine-in', '🛵 Delivery', '📦 Takeaway', '🅿️ Parking', '❄️ AC', '💳 Cards'].map((f) => (
              <View key={f} style={styles.feature}><Text style={styles.featureText}>{f}</Text></View>
            ))}
          </View>
        </Card>

        <View style={styles.mapMock}><Text style={styles.mapPin}>📍</Text></View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  img: { width: '100%', height: 170, borderRadius: 16, backgroundColor: COLORS.border },
  name: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginTop: 14 },
  cuisine: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  meta: { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  cardTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  text: { fontSize: 14, color: COLORS.textMuted, lineHeight: 20 },
  hourRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  day: { fontSize: 14, color: COLORS.text, fontWeight: '600' },
  time: { fontSize: 14, color: COLORS.textMuted },
  features: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  feature: { backgroundColor: COLORS.bg, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  featureText: { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  mapMock: { height: 150, borderRadius: 16, backgroundColor: '#DCE7DD', alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  mapPin: { fontSize: 40 },
});
