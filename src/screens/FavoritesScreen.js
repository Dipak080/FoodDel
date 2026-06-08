import React from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, RatingPill } from '../components/ui';
import { COLORS, SPACING, RADIUS, SHADOW } from '../theme';
import { restaurants } from '../data/foodData';

export default function FavoritesScreen({ navigation }) {
  const favs = restaurants.slice(0, 3);
  return (
    <Screen>
      <AppHeader title="Favorites" subtitle={`${favs.length} saved`} navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, gap: 14 }}>
        {favs.map((r) => (
          <Pressable key={r.id} style={styles.card} onPress={() => navigation.navigate('Restaurant', { restaurant: r })}>
            <Image source={{ uri: r.image }} style={styles.img} />
            <Pressable style={styles.heart}><Text style={styles.heartIcon}>❤️</Text></Pressable>
            <View style={styles.info}>
              <View style={styles.titleRow}>
                <Text style={styles.name}>{r.name}</Text>
                <RatingPill value={r.rating} />
              </View>
              <Text style={styles.cuisine} numberOfLines={1}>{r.cuisines.join(', ')}</Text>
              <Text style={styles.meta}>🕒 {r.deliveryTime} min · {r.distance} km</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.surface, borderRadius: RADIUS.lg, overflow: 'hidden', ...SHADOW },
  img: { width: '100%', height: 150, backgroundColor: COLORS.border },
  heart: { position: 'absolute', top: 10, right: 10, backgroundColor: '#fff', width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  heartIcon: { fontSize: 16 },
  info: { padding: 14 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '800', color: COLORS.text, flex: 1 },
  cuisine: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  meta: { fontSize: 12, color: COLORS.textMuted, marginTop: 6 },
});
