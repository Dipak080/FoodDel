import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Onboarding'), 1600);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.root}>
      <View style={styles.logoCircle}>
        <Text style={styles.logoEmoji}>🍔</Text>
      </View>
      <Text style={styles.brand}>FoodDel</Text>
      <Text style={styles.tag}>Delicious food, delivered fast</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  logoCircle: {
    width: 110, height: 110, borderRadius: 55, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', marginBottom: 22,
  },
  logoEmoji: { fontSize: 56 },
  brand: { fontSize: 38, fontWeight: '900', color: '#fff', letterSpacing: 1 },
  tag: { fontSize: 14, color: '#fff', opacity: 0.9, marginTop: 8 },
});
