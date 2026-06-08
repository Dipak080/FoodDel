import React from 'react';
import { View, Text, ScrollView, Image, Pressable, FlatList, StyleSheet } from 'react-native';
import { Screen, RatingPill, SectionTitle, VegDot } from '../components/ui';
import { COLORS, SPACING, RADIUS, SHADOW, SHADOW_SM } from '../theme';
import { categories, restaurants } from '../data/foodData';
import { offers } from '../data/appData';

export default function HomeScreen({ navigation }) {
  return (
    <Screen>
      {/* Location bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.navigate('Location')} style={{ flex: 1 }}>
          <Text style={styles.deliverTo}>Deliver to · Home ▾</Text>
          <Text style={styles.addr} numberOfLines={1}>12B, Lake Garden, Kolkata</Text>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Notification')} style={styles.iconBtn}>
          <Text style={styles.icon}>🔔</Text>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Profile')} style={styles.iconBtn}>
          <Image source={{ uri: 'https://i.pravatar.cc/100?img=12' }} style={styles.avatar} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Search */}
        <Pressable style={styles.search} onPress={() => navigation.navigate('Search')}>
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchText}>Search for restaurants, dishes…</Text>
        </Pressable>

        {/* Offer carousel */}
        <FlatList
          data={offers}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingHorizontal: SPACING.lg, gap: 12 }}
          style={{ marginTop: 8 }}
          renderItem={({ item }) => (
            <Pressable style={[styles.offer, { backgroundColor: item.color }]} onPress={() => navigation.navigate('Offers')}>
              <Text style={styles.offerTitle}>{item.title}</Text>
              <Text style={styles.offerSub}>{item.sub}</Text>
            </Pressable>
          )}
        />

        {/* Categories */}
        <SectionTitle title="What's on your mind?" />
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingHorizontal: SPACING.lg, gap: 18 }}
          renderItem={({ item }) => (
            <Pressable style={styles.cat} onPress={() => navigation.navigate('Category', { category: item })}>
              <View style={styles.catCircle}><Text style={styles.catEmoji}>{item.emoji}</Text></View>
              <Text style={styles.catName}>{item.name}</Text>
            </Pressable>
          )}
        />

        {/* Restaurants */}
        <SectionTitle title="Top restaurants near you" action="Filter" onAction={() => navigation.navigate('Filter')} />
        {restaurants.map((r) => (
          <Pressable key={r.id} style={styles.rCard} onPress={() => navigation.navigate('Restaurant', { restaurant: r })}>
            <View>
              <Image source={{ uri: r.image }} style={styles.rImage} />
              {r.promoted && <View style={styles.promoted}><Text style={styles.promotedText}>PROMOTED</Text></View>}
              <View style={styles.rOffer}><Text style={styles.rOfferText}>{r.offer}</Text></View>
            </View>
            <View style={styles.rInfo}>
              <View style={styles.rTitleRow}>
                <Text style={styles.rName}>{r.name}</Text>
                <RatingPill value={r.rating} />
              </View>
              <Text style={styles.rCuisine} numberOfLines={1}>{r.cuisines.join(', ')}</Text>
              <Text style={styles.rMeta}>🕒 {r.deliveryTime} min · {r.distance} km · ₹{r.priceForTwo} for two</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACING.lg, paddingBottom: 12, gap: 10 },
  deliverTo: { fontSize: 13, color: COLORS.primary, fontWeight: '800' },
  addr: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  iconBtn: { padding: 4 },
  icon: { fontSize: 20 },
  avatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.border },
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.surface, borderRadius: RADIUS.pill, paddingHorizontal: 18, paddingVertical: 15,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 8, ...SHADOW_SM,
  },
  searchIcon: { fontSize: 16 },
  searchText: { color: COLORS.textFaint, fontSize: 14, fontWeight: '500' },
  offer: { width: 230, borderRadius: RADIUS.xl, padding: 20, justifyContent: 'center' },
  offerTitle: { color: '#fff', fontSize: 22, fontWeight: '900' },
  offerSub: { color: '#fff', fontSize: 13, marginTop: 4, opacity: 0.95 },
  cat: { alignItems: 'center', width: 68 },
  catCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border },
  catEmoji: { fontSize: 30 },
  catName: { fontSize: 12, color: COLORS.text, marginTop: 6, fontWeight: '600' },
  rCard: { backgroundColor: COLORS.surface, marginHorizontal: SPACING.lg, marginTop: 16, borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  rImage: { width: '100%', height: 168, backgroundColor: COLORS.border },
  promoted: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  promotedText: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  rOffer: { position: 'absolute', bottom: 10, left: 10, backgroundColor: COLORS.primary, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  rOfferText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  rInfo: { padding: 14 },
  rTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rName: { fontSize: 17, fontWeight: '800', color: COLORS.text, flex: 1 },
  rCuisine: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  rMeta: { fontSize: 12, color: COLORS.textMuted, marginTop: 6 },
});
