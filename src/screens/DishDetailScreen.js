import React, { useState } from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Screen, VegDot, Divider } from '../components/ui';
import AddonSheet from '../components/AddonSheet';
import { COLORS, SPACING, RADIUS } from '../theme';
import { menus, restaurants } from '../data/foodData';
import { useCart } from '../context/CartContext';

const fallback = menus.r1[0].items[0];

export default function DishDetailScreen({ navigation, route }) {
  const item = route.params?.item || fallback;
  const restaurant = route.params?.restaurant || restaurants[0];
  const { addItem } = useCart();
  const [sheet, setSheet] = useState(false);

  const onAdd = () => {
    if ((item.addonGroups?.length ?? 0) > 0) {
      setSheet(true);
    } else {
      addItem({ item, addons: [], unitPrice: item.price, restaurant });
      navigation.navigate('Cart');
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View>
          <Image source={{ uri: item.image }} style={styles.hero} />
          <Pressable style={styles.back} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>‹</Text></Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.row}>
            <VegDot isVeg={item.isVeg} size={18} />
            <Text style={styles.rating}>★ {item.rating}</Text>
          </View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.desc}>{item.description}</Text>

          <Divider style={{ marginVertical: 18 }} />

          <Text style={styles.section}>Highlights</Text>
          <View style={styles.tags}>
            {['🔥 Bestseller', '🌶️ Spicy', '⚡ Fast prep'].map((t) => (
              <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>
            ))}
          </View>

          {(item.addonGroups?.length ?? 0) > 0 && (
            <>
              <Divider style={{ marginVertical: 18 }} />
              <Text style={styles.section}>Customisable</Text>
              <Text style={styles.customNote}>Tap "Add to Cart" to choose your options & add-ons.</Text>
            </>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.addBtn} onPress={onAdd}>
          <Text style={styles.addText}>Add to Cart · ₹{item.price}</Text>
        </Pressable>
      </View>

      <AddonSheet
        visible={sheet}
        item={item}
        onClose={() => setSheet(false)}
        onAdd={({ item: it, addons, total }) => {
          addItem({ item: it, addons, unitPrice: total, restaurant });
          setSheet(false);
          navigation.navigate('Cart');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 260, backgroundColor: COLORS.border },
  back: { position: 'absolute', top: 44, left: 16, width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { color: '#fff', fontSize: 28, marginTop: -3 },
  body: { padding: SPACING.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rating: { color: COLORS.rating, fontWeight: '700', fontSize: 14 },
  name: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginTop: 10 },
  price: { fontSize: 20, fontWeight: '800', color: COLORS.primary, marginTop: 6 },
  desc: { fontSize: 14, color: COLORS.textMuted, marginTop: 10, lineHeight: 21 },
  section: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tag: { backgroundColor: COLORS.bg, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  tagText: { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  customNote: { fontSize: 14, color: COLORS.textMuted, lineHeight: 20 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.surface, padding: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.divider },
  addBtn: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingVertical: 16, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
