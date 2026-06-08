import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet } from 'react-native';
import { Screen, RatingPill, VegDot, Stepper } from '../components/ui';
import AddonSheet from '../components/AddonSheet';
import { COLORS, SPACING, RADIUS, SHADOW } from '../theme';
import { restaurants, getMenu } from '../data/foodData';
import { useCart } from '../context/CartContext';

export default function RestaurantScreen({ navigation, route }) {
  const restaurant = route.params?.restaurant || restaurants[0];
  const sections = getMenu(restaurant.id);

  const { addItem, inc, dec, lines, itemCount, itemTotal, qtyForItem } = useCart();
  const [sheetItem, setSheetItem] = useState(null);

  const handleAdd = (item) => {
    if ((item.addonGroups?.length ?? 0) > 0) setSheetItem(item);
    else addItem({ item, addons: [], unitPrice: item.price, restaurant });
  };

  // Stepper +: customizable items re-open the add-on sheet (new variant),
  // otherwise just bump the existing line.
  const handleInc = (item) => {
    const customizable = (item.addonGroups?.length ?? 0) > 0;
    if (customizable) {
      setSheetItem(item);
      return;
    }
    const line = lines.find((l) => l.item.id === item.id);
    if (line) inc(line.uid);
    else handleAdd(item);
  };

  // Stepper –: decrement the most recently added line of this item.
  const handleDec = (item) => {
    const line = [...lines].reverse().find((l) => l.item.id === item.id);
    if (line) dec(line.uid);
  };
  const addToCart = ({ item, addons, total }) => {
    addItem({ item, addons, unitPrice: total, restaurant });
    setSheetItem(null);
  };

  const count = itemCount;
  const totalPrice = itemTotal;

  const rows = useMemo(() => {
    const r = [];
    sections.forEach((s) => {
      r.push({ type: 'header', id: `h-${s.category}`, title: s.category });
      s.items.forEach((it) => r.push({ type: 'item', id: it.id, item: it }));
    });
    return r;
  }, [sections]);

  return (
    <Screen>
      {/* Top floating buttons */}
      <View style={styles.topNav}>
        <Pressable style={styles.circleBtn} onPress={() => navigation.goBack()}><Text style={styles.circleIcon}>‹</Text></Pressable>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable style={styles.circleBtn} onPress={() => navigation.navigate('RestaurantInfo', { restaurant })}><Text style={styles.smallIcon}>ℹ️</Text></Pressable>
          <Pressable style={styles.circleBtn}><Text style={styles.smallIcon}>❤️</Text></Pressable>
        </View>
      </View>

      <FlatList
        data={rows}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListHeaderComponent={
          <View>
            <Image source={{ uri: restaurant.image }} style={styles.hero} />
            <View style={styles.infoCard}>
              <Text style={styles.name}>{restaurant.name}</Text>
              <Text style={styles.cuisines}>{restaurant.cuisines.join(', ')}</Text>
              <View style={styles.metaRow}>
                <RatingPill value={restaurant.rating} />
                <Text style={styles.meta}>{restaurant.deliveryTime} min · ₹{restaurant.priceForTwo} for two</Text>
              </View>
              <Pressable style={styles.offer} onPress={() => navigation.navigate('Offers')}>
                <Text style={styles.offerText}>🎉 {restaurant.offer}</Text>
              </Pressable>
              <View style={styles.quickRow}>
                <Pressable style={styles.quick} onPress={() => navigation.navigate('Reviews', { restaurant })}><Text style={styles.quickText}>⭐ Reviews</Text></Pressable>
                <Pressable style={styles.quick} onPress={() => navigation.navigate('TableBooking', { restaurant })}><Text style={styles.quickText}>🍽️ Book table</Text></Pressable>
                <Pressable style={styles.quick} onPress={() => navigation.navigate('ScheduleOrder')}><Text style={styles.quickText}>⏰ Schedule</Text></Pressable>
              </View>
            </View>
            <Text style={styles.menuLabel}>— MENU —</Text>
          </View>
        }
        renderItem={({ item: row }) =>
          row.type === 'header' ? (
            <Text style={styles.catHeader}>{row.title}</Text>
          ) : (
            <Pressable style={styles.itemCard} onPress={() => navigation.navigate('DishDetail', { item: row.item, restaurant })}>
              <View style={styles.itemLeft}>
                <VegDot isVeg={row.item.isVeg} />
                <Text style={styles.itemName}>{row.item.name}</Text>
                <Text style={styles.itemRating}>★ {row.item.rating}</Text>
                <Text style={styles.itemPrice}>₹{row.item.price}</Text>
                <Text style={styles.itemDesc} numberOfLines={2}>{row.item.description}</Text>
              </View>
              <View style={styles.itemRight}>
                <Image source={{ uri: row.item.image }} style={styles.itemImg} />
                {qtyForItem(row.item.id) > 0 ? (
                  <Stepper
                    qty={qtyForItem(row.item.id)}
                    onInc={() => handleInc(row.item)}
                    onDec={() => handleDec(row.item)}
                    style={styles.stepperPos}
                  />
                ) : (
                  <Pressable style={styles.addBtn} onPress={() => handleAdd(row.item)}>
                    <Text style={styles.addText}>ADD</Text>
                  </Pressable>
                )}
                {(row.item.addonGroups?.length ?? 0) > 0 && <Text style={styles.custom}>Customisable</Text>}
              </View>
            </Pressable>
          )
        }
      />

      {count > 0 && (
        <Pressable style={styles.cartBar} onPress={() => navigation.navigate('Cart')}>
          <View>
            <Text style={styles.cartCount}>{count} item{count > 1 ? 's' : ''}</Text>
            <Text style={styles.cartPrice}>₹{totalPrice}</Text>
          </View>
          <Text style={styles.cartBtnText}>View Cart →</Text>
        </Pressable>
      )}

      <AddonSheet visible={!!sheetItem} item={sheetItem} onClose={() => setSheetItem(null)} onAdd={addToCart} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topNav: { position: 'absolute', top: 44, left: 0, right: 0, zIndex: 10, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: SPACING.lg },
  circleBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  circleIcon: { color: '#fff', fontSize: 28, marginTop: -3 },
  smallIcon: { fontSize: 15 },
  hero: { width: '100%', height: 200, backgroundColor: COLORS.border },
  infoCard: { backgroundColor: COLORS.surface, marginHorizontal: SPACING.lg, marginTop: -36, borderRadius: RADIUS.lg, padding: 18, ...SHADOW },
  name: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  cuisines: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  meta: { fontSize: 13, color: COLORS.text, fontWeight: '600' },
  offer: { marginTop: 14, borderWidth: 1, borderStyle: 'dashed', borderColor: COLORS.primary, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: COLORS.primaryLight },
  offerText: { color: COLORS.primaryDark, fontWeight: '700', fontSize: 13 },
  quickRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  quick: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingVertical: 9, alignItems: 'center' },
  quickText: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  menuLabel: { textAlign: 'center', color: COLORS.textMuted, fontWeight: '800', letterSpacing: 2, marginVertical: 18, fontSize: 12 },
  catHeader: { fontSize: 16, fontWeight: '800', color: COLORS.text, paddingHorizontal: SPACING.lg, paddingTop: 8, paddingBottom: 4 },
  itemCard: { flexDirection: 'row', backgroundColor: COLORS.surface, paddingVertical: 18, paddingHorizontal: SPACING.lg, borderBottomWidth: 1, borderBottomColor: COLORS.bg },
  itemLeft: { flex: 1, paddingRight: 12 },
  itemRight: { width: 130, alignItems: 'center' },
  itemName: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginTop: 6 },
  itemRating: { color: COLORS.rating, fontSize: 13, fontWeight: '600', marginTop: 4 },
  itemPrice: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginTop: 6 },
  itemDesc: { fontSize: 13, color: COLORS.textMuted, marginTop: 6, lineHeight: 18 },
  itemImg: { width: 130, height: 110, borderRadius: 16, backgroundColor: COLORS.border },
  addBtn: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 30, marginTop: -20, ...SHADOW },
  addText: { color: COLORS.veg, fontWeight: '800', fontSize: 15, letterSpacing: 0.5 },
  stepperPos: { marginTop: -20, ...SHADOW },
  custom: { fontSize: 11, color: COLORS.textMuted, marginTop: 6 },
  cartBar: { position: 'absolute', left: 16, right: 16, bottom: 20, backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, paddingVertical: 14, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', ...SHADOW },
  cartCount: { color: '#fff', fontSize: 12, fontWeight: '600', opacity: 0.9 },
  cartPrice: { color: '#fff', fontSize: 18, fontWeight: '800', marginTop: 2 },
  cartBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
