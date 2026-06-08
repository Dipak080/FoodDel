import React from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, Divider } from '../components/ui';
import { COLORS, SPACING, RADIUS } from '../theme';
import { trackingSteps } from '../data/appData';

export default function OrderTrackingScreen({ navigation, route }) {
  const order = route.params?.order || { id: '#4821', restaurant: 'Spice Junction' };

  return (
    <Screen>
      <AppHeader title="Track Order" subtitle={order.id} navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        {/* Map preview */}
        <Pressable style={styles.map} onPress={() => navigation.navigate('LiveMapTrack', { order })}>
          <Text style={styles.mapEmoji}>🗺️</Text>
          <Text style={styles.mapText}>View live location</Text>
        </Pressable>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.eta}>Arriving in 12 min</Text>
          <Text style={styles.etaSub}>Your order is on the way 🛵</Text>
        </Card>

        {/* Steps */}
        <Card style={{ marginTop: 14 }}>
          {trackingSteps.map((s, i) => (
            <View key={s.id} style={styles.step}>
              <View style={styles.stepLeft}>
                <View style={[styles.dot, s.done && styles.dotDone]}>
                  {s.done && <Text style={styles.check}>✓</Text>}
                </View>
                {i < trackingSteps.length - 1 && <View style={[styles.line, s.done && styles.lineDone]} />}
              </View>
              <View style={{ flex: 1, paddingBottom: 18 }}>
                <View style={styles.stepHead}>
                  <Text style={[styles.stepTitle, !s.done && styles.stepPending]}>{s.title}</Text>
                  <Text style={styles.stepTime}>{s.time}</Text>
                </View>
                <Text style={styles.stepSub}>{s.sub}</Text>
              </View>
            </View>
          ))}
        </Card>

        {/* Delivery partner */}
        <Card style={{ marginTop: 14 }}>
          <View style={styles.partner}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?img=15' }} style={styles.partnerImg} />
            <View style={{ flex: 1 }}>
              <Text style={styles.partnerName}>Rahul Kumar</Text>
              <Text style={styles.partnerRole}>Delivery Partner · ⭐ 4.8</Text>
            </View>
            <Pressable style={styles.callBtn}><Text style={styles.callIcon}>📞</Text></Pressable>
            <Pressable style={styles.callBtn} onPress={() => navigation.navigate('ChatSupport')}><Text style={styles.callIcon}>💬</Text></Pressable>
          </View>
        </Card>

        <Pressable style={styles.help} onPress={() => navigation.navigate('HelpSupport')}>
          <Text style={styles.helpText}>Need help with this order?</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  map: { height: 170, borderRadius: RADIUS.lg, backgroundColor: '#DCE7DD', alignItems: 'center', justifyContent: 'center' },
  mapEmoji: { fontSize: 44 },
  mapText: { color: COLORS.success, fontWeight: '700', marginTop: 6 },
  eta: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  etaSub: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  step: { flexDirection: 'row', gap: 14 },
  stepLeft: { alignItems: 'center', width: 24 },
  dot: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surface },
  dotDone: { backgroundColor: COLORS.success, borderColor: COLORS.success },
  check: { color: '#fff', fontSize: 12, fontWeight: '900' },
  line: { width: 2, flex: 1, backgroundColor: COLORS.border, marginVertical: 2 },
  lineDone: { backgroundColor: COLORS.success },
  stepHead: { flexDirection: 'row', justifyContent: 'space-between' },
  stepTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  stepPending: { color: COLORS.textMuted },
  stepTime: { fontSize: 12, color: COLORS.textFaint },
  stepSub: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  partner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  partnerImg: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.border },
  partnerName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  partnerRole: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  callBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  callIcon: { fontSize: 18 },
  help: { alignItems: 'center', paddingVertical: 18 },
  helpText: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
});
