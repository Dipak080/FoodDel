import React, { useMemo, useState, useEffect } from 'react';
import { Modal, View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../theme';
import { VegDot } from './ui';

/** Bottom-sheet add-on customiser. Returns chosen selection via onAdd. */
export default function AddonSheet({ visible, item, onClose, onAdd }) {
  const [selected, setSelected] = useState({});
  const groups = item?.addonGroups ?? [];

  useEffect(() => setSelected({}), [item?.id]);

  const toggle = (group, option) => {
    setSelected((prev) => {
      const current = prev[group.id] ?? [];
      if (group.type === 'single') return { ...prev, [group.id]: [option.id] };
      const exists = current.includes(option.id);
      if (exists) return { ...prev, [group.id]: current.filter((x) => x !== option.id) };
      if (group.maxSelect && current.length >= group.maxSelect) return prev;
      return { ...prev, [group.id]: [...current, option.id] };
    });
  };

  const { addonList, addonTotal, ready } = useMemo(() => {
    let total = 0;
    const list = [];
    let ok = true;
    groups.forEach((g) => {
      const chosen = selected[g.id] ?? [];
      if (g.required && chosen.length === 0) ok = false;
      g.options.forEach((o) => {
        if (chosen.includes(o.id)) {
          total += o.price;
          list.push({ ...o, groupTitle: g.title });
        }
      });
    });
    return { addonList: list, addonTotal: total, ready: ok };
  }, [selected, groups]);

  if (!item) return null;
  const totalPrice = item.price + addonTotal;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <Image source={{ uri: item.image }} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <View style={styles.row}>
                <VegDot isVeg={item.isVeg} />
                <Text style={styles.itemName}>{item.name}</Text>
              </View>
              <Text style={styles.itemDesc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.basePrice}>₹{item.price}</Text>
            </View>
          </View>

          {groups.map((group) => (
            <View key={group.id} style={styles.group}>
              <View style={styles.groupHeadRow}>
                <Text style={styles.groupTitle}>{group.title}</Text>
                <Text style={styles.groupHint}>
                  {group.required ? 'Required' : 'Optional'}
                  {group.type === 'multi' && group.maxSelect ? ` · up to ${group.maxSelect}` : ''}
                </Text>
              </View>
              {group.options.map((opt) => {
                const isOn = (selected[group.id] ?? []).includes(opt.id);
                return (
                  <Pressable key={opt.id} style={styles.optionRow} onPress={() => toggle(group, opt)}>
                    <Text style={styles.optionName}>{opt.name}</Text>
                    <View style={styles.optionRight}>
                      {opt.price > 0 && <Text style={styles.optionPrice}>+₹{opt.price}</Text>}
                      {group.type === 'single' ? (
                        <View style={[styles.radio, isOn && styles.radioOn]}>
                          {isOn && <View style={styles.radioDot} />}
                        </View>
                      ) : (
                        <View style={[styles.check, isOn && styles.checkOn]}>
                          {isOn && <Text style={styles.checkMark}>✓</Text>}
                        </View>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
          <View style={{ height: 90 }} />
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            disabled={!ready}
            onPress={() => onAdd({ item, addons: addonList, total: totalPrice })}
            style={[styles.cta, !ready && styles.ctaDisabled]}
          >
            <Text style={styles.ctaText}>
              {ready ? `Add item · ₹${totalPrice}` : 'Select required options'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: {
    position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '85%',
    backgroundColor: COLORS.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 18, paddingTop: 10,
  },
  grabber: { alignSelf: 'center', width: 42, height: 5, borderRadius: 3, backgroundColor: COLORS.border, marginBottom: 12 },
  headerRow: { flexDirection: 'row', gap: 12, marginBottom: 8 },
  thumb: { width: 72, height: 72, borderRadius: 14, backgroundColor: COLORS.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  itemName: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  itemDesc: { fontSize: 13, color: COLORS.textMuted, marginTop: 3 },
  basePrice: { fontSize: 14, fontWeight: '600', color: COLORS.text, marginTop: 6 },
  group: { borderTopWidth: 8, borderTopColor: COLORS.bg, marginTop: 14, paddingTop: 14 },
  groupHeadRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  groupTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  groupHint: { fontSize: 12, color: COLORS.textMuted, fontWeight: '500' },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 13 },
  optionName: { fontSize: 15, color: COLORS.text },
  optionRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  optionPrice: { fontSize: 14, color: COLORS.textMuted, fontWeight: '500' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: COLORS.primary },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: COLORS.primary },
  check: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkMark: { color: '#fff', fontSize: 13, fontWeight: '900' },
  footer: { paddingVertical: 14, borderTopWidth: 1, borderTopColor: COLORS.bg },
  cta: { backgroundColor: COLORS.primary, borderRadius: RADIUS.md, paddingVertical: 16, alignItems: 'center' },
  ctaDisabled: { backgroundColor: COLORS.border },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
