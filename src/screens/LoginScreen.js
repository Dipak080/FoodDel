import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Screen, Field, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const valid = phone.replace(/\D/g, '').length === 10;

  return (
    <Screen bg={COLORS.surface}>
      <View style={styles.body}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>🍔</Text>
        </View>
        <Text style={styles.title}>Welcome to FoodDel</Text>
        <Text style={styles.sub}>Log in or sign up to start ordering</Text>

        <View style={{ marginTop: 32 }}>
          <Field
            label="Phone number"
            icon="📱"
            placeholder="Enter 10-digit number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
          <PrimaryButton
            title="Continue"
            disabled={!valid}
            onPress={() => navigation.navigate('Otp', { phone })}
          />
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.or}>or continue with</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.socialRow}>
          {['G', '', 'f'].map((s, i) => (
            <Pressable key={i} style={styles.social}>
              <Text style={styles.socialText}>{s || '🍎'}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Text style={styles.terms}>
        By continuing you agree to our Terms of Service & Privacy Policy
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, padding: SPACING.xl, justifyContent: 'center' },
  logoCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 20,
  },
  logoEmoji: { fontSize: 40 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  sub: { fontSize: 15, color: COLORS.textMuted, textAlign: 'center', marginTop: 8 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 28, gap: 12 },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  or: { color: COLORS.textMuted, fontSize: 13 },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
  social: {
    width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  socialText: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  terms: { fontSize: 12, color: COLORS.textFaint, textAlign: 'center', padding: SPACING.xl, lineHeight: 18 },
});
