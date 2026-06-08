import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet } from 'react-native';
import { Screen, Field, SectionTitle, RatingPill } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { restaurants, categories } from '../data/foodData';

const popular = ['Biryani', 'Pizza', 'Burger', 'Cake', 'Rolls', 'Momos', 'Ice Cream'];

export default function SearchScreen({ navigation }) {
  const [q, setQ] = useState('');
  const results = q
    ? restaurants.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()) ||
        r.cuisines.join(' ').toLowerCase().includes(q.toLowerCase()))
    : [];

  return (
    <Screen>
      <View style={styles.searchWrap}>
        <Field icon="🔍" placeholder="Search dishes, restaurants" value={q} onChangeText={setQ} autoFocus />
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 24 }}>
        {!q ? (
          <>
            <SectionTitle title="Popular searches" />
            <View style={styles.tags}>
              {popular.map((t) => (
                <Pressable key={t} style={styles.tag} onPress={() => setQ(t)}>
                  <Text style={styles.tagText}>🔥 {t}</Text>
                </Pressable>
              ))}
            </View>

            <SectionTitle title="Browse by category" />
            <View style={styles.grid}>
              {categories.map((c) => (
                <Pressable key={c.id} style={styles.gridItem} onPress={() => navigation.navigate('Category', { category: c })}>
                  <Text style={styles.gridEmoji}>{c.emoji}</Text>
                  <Text style={styles.gridName}>{c.name}</Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : (
          <>
            <Text style={styles.resultCount}>{results.length} result(s) for "{q}"</Text>
            {results.map((r) => (
              <Pressable key={r.id} style={styles.row} onPress={() => navigation.navigate('Restaurant', { restaurant: r })}>
                <Image source={{ uri: r.image }} style={styles.rowImg} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowName}>{r.name}</Text>
                  <Text style={styles.rowCuisine} numberOfLines={1}>{r.cuisines.join(', ')}</Text>
                  <Text style={styles.rowMeta}>🕒 {r.deliveryTime} min · {r.distance} km</Text>
                </View>
                <RatingPill value={r.rating} />
              </Pressable>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchWrap: { paddingHorizontal: SPACING.lg, paddingTop: 8 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: SPACING.lg },
  tag: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.pill, paddingHorizontal: 14, paddingVertical: 8 },
  tagText: { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: SPACING.lg - 4, marginTop: 4 },
  gridItem: { width: '25%', alignItems: 'center', paddingVertical: 14 },
  gridEmoji: { fontSize: 34 },
  gridName: { fontSize: 12, color: COLORS.text, marginTop: 6, fontWeight: '600' },
  resultCount: { fontSize: 13, color: COLORS.textMuted, padding: SPACING.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: SPACING.lg, paddingVertical: 12 },
  rowImg: { width: 64, height: 64, borderRadius: 12, backgroundColor: COLORS.border },
  rowName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  rowCuisine: { fontSize: 13, color: COLORS.textMuted, marginTop: 3 },
  rowMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 3 },
});
