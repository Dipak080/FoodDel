import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { reviews } from '../data/foodData';

export default function ReviewsScreen({ navigation, route }) {
  const r = route.params?.restaurant || { name: 'Spice Junction', rating: 4.3 };
  const dist = [
    { star: 5, pct: 62 },
    { star: 4, pct: 24 },
    { star: 3, pct: 9 },
    { star: 2, pct: 3 },
    { star: 1, pct: 2 },
  ];

  return (
    <Screen>
      <AppHeader title="Reviews & Ratings" subtitle={r.name} navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Card style={styles.summary}>
          <View style={styles.summaryLeft}>
            <Text style={styles.bigRating}>{r.rating}</Text>
            <Text style={styles.stars}>★★★★☆</Text>
            <Text style={styles.count}>1,240 ratings</Text>
          </View>
          <View style={{ flex: 1 }}>
            {dist.map((d) => (
              <View key={d.star} style={styles.barRow}>
                <Text style={styles.barLabel}>{d.star}★</Text>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: `${d.pct}%` }]} />
                </View>
                <Text style={styles.barPct}>{d.pct}%</Text>
              </View>
            ))}
          </View>
        </Card>

        <Text style={styles.section}>RECENT REVIEWS</Text>
        {reviews.map((rv) => (
          <Card key={rv.id} style={{ marginBottom: 12 }}>
            <View style={styles.head}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{rv.name[0]}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.revName}>{rv.name}</Text>
                <Text style={styles.revDate}>{rv.date}</Text>
              </View>
              <View style={styles.pill}><Text style={styles.pillText}>★ {rv.rating}</Text></View>
            </View>
            <Text style={styles.revText}>{rv.text}</Text>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', gap: 20, alignItems: 'center' },
  summaryLeft: { alignItems: 'center' },
  bigRating: { fontSize: 44, fontWeight: '900', color: COLORS.text },
  stars: { color: COLORS.star, fontSize: 14, marginTop: 2 },
  count: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 2 },
  barLabel: { fontSize: 12, color: COLORS.textMuted, width: 22 },
  barTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: COLORS.bg, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3, backgroundColor: COLORS.success },
  barPct: { fontSize: 11, color: COLORS.textMuted, width: 30, textAlign: 'right' },
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 22, marginBottom: 12 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 16, fontWeight: '800', color: COLORS.primaryDark },
  revName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  revDate: { fontSize: 12, color: COLORS.textFaint, marginTop: 2 },
  pill: { backgroundColor: COLORS.success, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  pillText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  revText: { fontSize: 14, color: COLORS.textMuted, lineHeight: 20 },
});
