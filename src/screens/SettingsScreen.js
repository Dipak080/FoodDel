import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card } from '../components/ui';
import { COLORS, SPACING } from '../theme';

export default function SettingsScreen({ navigation }) {
  const [notif, setNotif] = useState(true);
  const [promo, setPromo] = useState(true);
  const [veg, setVeg] = useState(false);

  const Toggle = ({ label, value, onChange, last }) => (
    <View style={[styles.row, !last && styles.border]}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: COLORS.primary }} thumbColor="#fff" />
    </View>
  );

  const Link = ({ label, onPress, last }) => (
    <Pressable style={[styles.row, !last && styles.border]} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.chev}>›</Text>
    </Pressable>
  );

  return (
    <Screen>
      <AppHeader title="Settings" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <Text style={styles.section}>PREFERENCES</Text>
        <Card style={{ padding: 0 }}>
          <Toggle label="Push notifications" value={notif} onChange={setNotif} />
          <Toggle label="Promotional offers" value={promo} onChange={setPromo} />
          <Toggle label="Pure veg mode" value={veg} onChange={setVeg} last />
        </Card>

        <Text style={styles.section}>ACCOUNT</Text>
        <Card style={{ padding: 0 }}>
          <Link label="Edit profile" onPress={() => navigation.navigate('EditProfile')} />
          <Link label="Saved addresses" onPress={() => navigation.navigate('AddressList')} />
          <Link label="Diet preference" onPress={() => navigation.navigate('DietPreference')} last />
        </Card>

        <Text style={styles.section}>ABOUT</Text>
        <Card style={{ padding: 0 }}>
          <Link label="Terms of Service" onPress={() => {}} />
          <Link label="Privacy Policy" onPress={() => {}} />
          <Link label="Rate the app" onPress={() => {}} last />
        </Card>

        <Pressable style={styles.logout} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Login' }] })}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 20, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  border: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  label: { fontSize: 15, color: COLORS.text, fontWeight: '600' },
  chev: { fontSize: 22, color: COLORS.textFaint },
  logout: { marginTop: 24, borderWidth: 1.5, borderColor: COLORS.danger, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  logoutText: { color: COLORS.danger, fontWeight: '800', fontSize: 15 },
});
