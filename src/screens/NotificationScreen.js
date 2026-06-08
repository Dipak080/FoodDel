import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Screen, AppHeader, EmptyState } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { notifications } from '../data/appData';

export default function NotificationScreen({ navigation }) {
  if (notifications.length === 0) {
    return (
      <Screen>
        <AppHeader title="Notifications" navigation={navigation} />
        <EmptyState emoji="🔔" title="No notifications yet" subtitle="We'll let you know when something arrives." />
      </Screen>
    );
  }
  return (
    <Screen>
      <AppHeader title="Notifications" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, gap: 10 }}>
        {notifications.map((n) => (
          <View key={n.id} style={[styles.card, n.unread && styles.unread]}>
            <View style={styles.iconBox}><Text style={styles.icon}>{n.icon}</Text></View>
            <View style={{ flex: 1 }}>
              <View style={styles.head}>
                <Text style={styles.title}>{n.title}</Text>
                {n.unread && <View style={styles.dot} />}
              </View>
              <Text style={styles.body}>{n.body}</Text>
              <Text style={styles.time}>{n.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 12, backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  unread: { backgroundColor: COLORS.primaryLight, borderColor: COLORS.primary },
  iconBox: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 22 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  body: { fontSize: 13, color: COLORS.textMuted, marginTop: 3, lineHeight: 19 },
  time: { fontSize: 11, color: COLORS.textFaint, marginTop: 6 },
});
