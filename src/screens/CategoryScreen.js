import React from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, RatingPill, Chip } from '../components/ui';
import { COLORS, SPACING, RADIUS, SHADOW } from '../theme';
import { restaurants } from '../data/foodData';

export default function CategoryScreen({ navigation, route }) {
  const category = route.params?.category || { name: 'Pizza', emoji: '🍕' };
  return (
    <Screen>
      <AppHeader title={`${category.emoji} ${category.name}`} navigation={navigation} right={<Pressable onPress={() => navigation.navigate('Filter')}><Text style={styles.filter}>⚙️</Text></Pressable>} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
          {['Sort', 'Pure Veg', 'Rating 4.0+', 'Offers', 'Fast'].map((f, i) => (
            <Chip key={f} label={f} active={i === 0} />
          ))}
        </ScrollView>
        {restaurants.map((r) => (
          <Pressable key={r.id} style={styles.card} onPress={() => navigation.navigate('Restaurant', { restaurant: r })}>
            <Image source={{ uri: r.image }} style={styles.img} />
            <View style={{ flex: 1 }}>
              <View style={styles.titleRow}>
                <Text style={styles.name}>{r.name}</Text>
                <RatingPill value={r.rating} />
              </View>
              <Text style={styles.cuisine} numberOfLines={1}>{r.cuisines.join(', ')}</Text>
              <Text style={styles.meta}>🕒 {r.deliveryTime} min · {r.distance} km</Text>
              <View style={styles.offerPill}><Text style={styles.offerText}>{r.offer}</Text></View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filter: { fontSize: 18 },
  card: { flexDirection: 'row', gap: 12, backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, padding: 12, marginBottom: 12, ...SHADOW },
  img: { width: 92, height: 92, borderRadius: 12, backgroundColor: COLORS.border },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '800', color: COLORS.text, flex: 1 },
  cuisine: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  meta: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  offerPill: { alignSelf: 'flex-start', backgroundColor: COLORS.primaryLight, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, marginTop: 6 },
  offerText: { color: COLORS.primaryDark, fontSize: 11, fontWeight: '700' },
});
