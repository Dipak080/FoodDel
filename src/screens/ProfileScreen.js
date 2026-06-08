import React from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Screen, Card } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { user } from '../data/appData';

const menu = [
  { icon: '🧾', label: 'My Orders', route: 'Orders' },
  { icon: '📍', label: 'Saved Addresses', route: 'AddressList' },
  { icon: '❤️', label: 'Favorites', route: 'Favorites' },
  { icon: '💳', label: 'Payment Methods', route: 'PaymentMethod' },
  { icon: '👛', label: 'Wallet', route: 'Wallet' },
  { icon: '🏷️', label: 'Offers & Coupons', route: 'Offers' },
  { icon: '🥗', label: 'Diet Preference', route: 'DietPreference' },
  { icon: '🎁', label: 'Refer & Earn', route: 'ReferEarn' },
  { icon: '🔔', label: 'Notifications', route: 'Notification' },
  { icon: '❓', label: 'Help & Support', route: 'HelpSupport' },
  { icon: '⚙️', label: 'Settings', route: 'Settings' },
];

export default function ProfileScreen({ navigation }) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 32 }}>
        <Card style={styles.head}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.contact}>{user.phone}</Text>
            <Text style={styles.contact}>{user.email}</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('EditProfile')}>
            <Text style={styles.edit}>Edit</Text>
          </Pressable>
        </Card>

        <Card style={{ marginTop: 14, padding: 0 }}>
          {menu.map((m, i) => (
            <Pressable
              key={m.label}
              style={[styles.row, i < menu.length - 1 && styles.rowBorder]}
              onPress={() => navigation.navigate(m.route)}
            >
              <Text style={styles.rowIcon}>{m.icon}</Text>
              <Text style={styles.rowLabel}>{m.label}</Text>
              <Text style={styles.chev}>›</Text>
            </Pressable>
          ))}
        </Card>

        <Pressable style={styles.logout} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
        <Text style={styles.version}>FoodDel v1.0.0 · Member since {user.memberSince}</Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.border },
  name: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  contact: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  edit: { color: COLORS.primary, fontWeight: '800', fontSize: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 16 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  rowIcon: { fontSize: 18, width: 30 },
  rowLabel: { flex: 1, fontSize: 15, color: COLORS.text, fontWeight: '600' },
  chev: { fontSize: 22, color: COLORS.textFaint },
  logout: { marginTop: 18, borderWidth: 1.5, borderColor: COLORS.danger, borderRadius: RADIUS.md, paddingVertical: 14, alignItems: 'center' },
  logoutText: { color: COLORS.danger, fontWeight: '800', fontSize: 15 },
  version: { textAlign: 'center', color: COLORS.textFaint, fontSize: 12, marginTop: 16 },
});
