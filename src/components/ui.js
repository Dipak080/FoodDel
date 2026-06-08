import React from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SHADOW, SHADOW_SM, SPACING } from '../theme';

/* ---------------- Screen wrapper ---------------- */
export function Screen({ children, style, bg = COLORS.bg }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[{ flex: 1, backgroundColor: bg, paddingTop: insets.top }, style]}>
      {children}
    </View>
  );
}

/* ---------------- Top app bar ---------------- */
export function AppHeader({ title, subtitle, onBack, right, navigation }) {
  const back = onBack || (navigation ? () => navigation.goBack() : null);
  return (
    <View style={s.header}>
      {back ? (
        <Pressable hitSlop={10} onPress={back} style={s.backBtn}>
          <Text style={s.backIcon}>‹</Text>
        </Pressable>
      ) : (
        <View style={s.backBtn} />
      )}
      <View style={{ flex: 1 }}>
        <Text style={s.headerTitle} numberOfLines={1}>
          {title}
        </Text>
        {!!subtitle && (
          <Text style={s.headerSub} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      <View style={s.headerRight}>{right}</View>
    </View>
  );
}

/* ---------------- Buttons ---------------- */
export function PrimaryButton({ title, onPress, disabled, loading, style, variant = 'solid' }) {
  const isOutline = variant === 'outline';
  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        isOutline ? s.btnOutline : s.btnSolid,
        !isOutline && !disabled && SHADOW_SM,
        disabled && s.btnDisabled,
        pressed && !disabled && s.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? COLORS.primary : '#fff'} />
      ) : (
        <Text style={[s.btnText, isOutline && { color: COLORS.primary }]}>{title}</Text>
      )}
    </Pressable>
  );
}

/* ---------------- Inputs ---------------- */
export function Field({ label, icon, ...props }) {
  return (
    <View style={{ marginBottom: SPACING.lg }}>
      {!!label && <Text style={s.fieldLabel}>{label}</Text>}
      <View style={s.fieldBox}>
        {!!icon && <Text style={s.fieldIcon}>{icon}</Text>}
        <TextInput
          placeholderTextColor={COLORS.textFaint}
          style={s.fieldInput}
          {...props}
        />
      </View>
    </View>
  );
}

/* ---------------- Card ---------------- */
export function Card({ children, style, onPress }) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [s.card, pressed && s.pressed, style]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[s.card, style]}>{children}</View>;
}

/* ---------------- Chip ---------------- */
export function Chip({ label, active, onPress, icon }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [s.chip, active && s.chipActive, pressed && s.pressed]}
    >
      {!!icon && <Text style={[s.chipText, active && s.chipTextActive]}>{icon} </Text>}
      <Text style={[s.chipText, active && s.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

/* ---------------- Quantity stepper (– qty +) ---------------- */
export function Stepper({ qty, onInc, onDec, style }) {
  return (
    <View style={[s.stepper, style]}>
      <Pressable hitSlop={8} onPress={onDec} style={s.stepBtn}>
        <Text style={s.stepSign}>–</Text>
      </Pressable>
      <Text style={s.stepQty}>{qty}</Text>
      <Pressable hitSlop={8} onPress={onInc} style={s.stepBtn}>
        <Text style={s.stepSign}>+</Text>
      </Pressable>
    </View>
  );
}

/* ---------------- Veg / Non-veg dot ---------------- */
export function VegDot({ isVeg, size = 16 }) {
  const color = isVeg ? COLORS.veg : COLORS.nonVeg;
  return (
    <View style={[s.vegBox, { width: size, height: size, borderColor: color }]}>
      <View style={[s.vegInner, { backgroundColor: color, width: size / 2, height: size / 2 }]} />
    </View>
  );
}

/* ---------------- Rating pill ---------------- */
export function RatingPill({ value, style }) {
  return (
    <View style={[s.ratingPill, style]}>
      <Text style={s.ratingText}>★ {value}</Text>
    </View>
  );
}

/* ---------------- Divider ---------------- */
export function Divider({ style }) {
  return <View style={[s.divider, style]} />;
}

/* ---------------- Empty state ---------------- */
export function EmptyState({ emoji = '🍽️', title, subtitle, action }) {
  return (
    <View style={s.empty}>
      <Text style={s.emptyEmoji}>{emoji}</Text>
      <Text style={s.emptyTitle}>{title}</Text>
      {!!subtitle && <Text style={s.emptySub}>{subtitle}</Text>}
      {action}
    </View>
  );
}

/* ---------------- Section title ---------------- */
export function SectionTitle({ title, action, onAction }) {
  return (
    <View style={s.sectionRow}>
      <Text style={s.sectionTitle}>{title}</Text>
      {!!action && (
        <Pressable onPress={onAction}>
          <Text style={s.sectionAction}>{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 34, color: COLORS.text, marginTop: -4 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  headerSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 1 },
  headerRight: { minWidth: 36, alignItems: 'flex-end' },

  btn: { borderRadius: RADIUS.md, paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  btnSolid: { backgroundColor: COLORS.primary },
  btnOutline: { borderWidth: 1.5, borderColor: COLORS.primary, backgroundColor: 'transparent' },
  btnDisabled: { backgroundColor: COLORS.border, borderColor: COLORS.border },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.3 },

  fieldLabel: { fontSize: 13, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
  fieldBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
  },
  fieldIcon: { fontSize: 16, marginRight: 8, color: COLORS.textMuted },
  fieldInput: { flex: 1, paddingVertical: 14, fontSize: 15, color: COLORS.text },

  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },

  // Universal tactile press feedback.
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    marginRight: 8,
  },
  chipActive: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  chipText: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  chipTextActive: { color: COLORS.primaryDark },

  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.veg,
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 8,
    minWidth: 100,
  },
  stepBtn: { width: 30, alignItems: 'center', justifyContent: 'center' },
  stepSign: { color: COLORS.veg, fontSize: 20, fontWeight: '800', lineHeight: 22 },
  stepQty: { color: COLORS.veg, fontSize: 16, fontWeight: '800', minWidth: 22, textAlign: 'center' },

  vegBox: { borderWidth: 1.5, borderRadius: 3, alignItems: 'center', justifyContent: 'center' },
  vegInner: { borderRadius: 6 },

  ratingPill: { backgroundColor: COLORS.rating, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  ratingText: { color: '#fff', fontWeight: '800', fontSize: 12 },

  divider: { height: 1, backgroundColor: COLORS.divider, marginVertical: SPACING.md },

  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyEmoji: { fontSize: 56, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  emptySub: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginTop: 8, marginBottom: 18, lineHeight: 20 },

  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, marginTop: SPACING.lg, marginBottom: SPACING.sm },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  sectionAction: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
});
