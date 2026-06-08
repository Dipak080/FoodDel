import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Screen } from '../components/ui';
import { COLORS, SPACING, RADIUS, SHADOW } from '../theme';

export default function LiveMapTrackScreen({ navigation }) {
  return (
    <Screen bg="#DCE7DD">
      {/* Fake map background */}
      <View style={styles.map}>
        <Text style={styles.route}>- - - - - - - -</Text>
        <View style={[styles.marker, { top: '25%', left: '20%' }]}><Text style={styles.markerIcon}>🛵</Text></View>
        <View style={[styles.marker, { bottom: '22%', right: '24%' }]}><Text style={styles.markerIcon}>🏠</Text></View>
        <View style={[styles.marker, { top: '15%', right: '30%' }]}><Text style={styles.markerIcon}>🍴</Text></View>
      </View>

      <Pressable style={styles.back} onPress={() => navigation.goBack()}><Text style={styles.backIcon}>‹</Text></Pressable>

      {/* Bottom info card */}
      <View style={styles.sheet}>
        <View style={styles.etaBar}>
          <Text style={styles.eta}>🛵 Arriving in 12 min</Text>
          <View style={styles.dot} />
          <Text style={styles.dist}>1.2 km away</Text>
        </View>

        <View style={styles.partner}>
          <Image source={{ uri: 'https://i.pravatar.cc/100?img=15' }} style={styles.pImg} />
          <View style={{ flex: 1 }}>
            <Text style={styles.pName}>Rahul Kumar</Text>
            <Text style={styles.pRole}>Your delivery partner · ⭐ 4.8</Text>
          </View>
          <Pressable style={styles.action}><Text style={styles.aIcon}>📞</Text></Pressable>
          <Pressable style={styles.action} onPress={() => navigation.navigate('ChatSupport')}><Text style={styles.aIcon}>💬</Text></Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  route: { fontSize: 30, color: COLORS.primary, transform: [{ rotate: '35deg' }] },
  marker: { position: 'absolute', backgroundColor: '#fff', width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', ...SHADOW },
  markerIcon: { fontSize: 22 },
  back: { position: 'absolute', top: 48, left: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...SHADOW },
  backIcon: { fontSize: 28, color: COLORS.text, marginTop: -3 },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: COLORS.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: SPACING.lg, paddingBottom: 32 },
  etaBar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  eta: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.textFaint },
  dist: { fontSize: 14, color: COLORS.textMuted },
  partner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pImg: { width: 50, height: 50, borderRadius: 25, backgroundColor: COLORS.border },
  pName: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  pRole: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  action: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  aIcon: { fontSize: 18 },
});
