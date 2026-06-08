import React, { useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Screen, AppHeader, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';

export default function OtpScreen({ navigation, route }) {
  const phone = route.params?.phone || '••••••••••';
  const [otp, setOtp] = useState(['', '', '', '']);
  const refs = [useRef(), useRef(), useRef(), useRef()];

  const setDigit = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[i] = d;
    setOtp(next);
    if (d && i < 3) refs[i + 1].current?.focus();
  };

  const valid = otp.every((d) => d !== '');

  return (
    <Screen bg={COLORS.surface}>
      <AppHeader title="Verify phone" navigation={navigation} />
      <View style={styles.body}>
        <Text style={styles.title}>Enter the 4-digit code</Text>
        <Text style={styles.sub}>Sent to {phone}</Text>

        <View style={styles.otpRow}>
          {otp.map((d, i) => (
            <TextInput
              key={i}
              ref={refs[i]}
              style={[styles.box, d && styles.boxFilled]}
              keyboardType="number-pad"
              maxLength={1}
              value={d}
              onChangeText={(v) => setDigit(i, v)}
            />
          ))}
        </View>

        <Pressable>
          <Text style={styles.resend}>Didn't get the code? <Text style={styles.resendLink}>Resend</Text></Text>
        </Pressable>

        <View style={{ marginTop: 32 }}>
          <PrimaryButton title="Verify & Continue" disabled={!valid} onPress={() => navigation.replace('Location')} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { padding: SPACING.xl },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginTop: 12 },
  sub: { fontSize: 14, color: COLORS.textMuted, marginTop: 6 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 32, paddingHorizontal: 12 },
  box: {
    width: 60, height: 64, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.border,
    textAlign: 'center', fontSize: 26, fontWeight: '800', color: COLORS.text, backgroundColor: COLORS.bg,
  },
  boxFilled: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryLight },
  resend: { textAlign: 'center', marginTop: 24, color: COLORS.textMuted, fontSize: 14 },
  resendLink: { color: COLORS.primary, fontWeight: '700' },
});
