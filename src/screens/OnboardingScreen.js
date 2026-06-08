import React, { useRef, useState } from 'react';
import { View, Text, FlatList, useWindowDimensions, StyleSheet, Pressable } from 'react-native';
import { Screen, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { onboarding } from '../data/appData';

export default function OnboardingScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const ref = useRef(null);

  const next = () => {
    if (index < onboarding.length - 1) {
      ref.current?.scrollToIndex({ index: index + 1 });
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <Screen bg={COLORS.surface}>
      <View style={styles.top}>
        <Pressable onPress={() => navigation.replace('Login')}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <FlatList
        ref={ref}
        data={onboarding}
        keyExtractor={(i) => i.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.emojiCircle}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.sub}>{item.sub}</Text>
          </View>
        )}
      />

      <View style={styles.dots}>
        {onboarding.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.footer}>
        <PrimaryButton title={index === onboarding.length - 1 ? 'Get Started' : 'Next'} onPress={next} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'flex-end', padding: SPACING.lg },
  skip: { fontSize: 15, fontWeight: '700', color: COLORS.textMuted },
  slide: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  emojiCircle: {
    width: 180, height: 180, borderRadius: 90, backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: 40,
  },
  emoji: { fontSize: 86 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  sub: { fontSize: 15, color: COLORS.textMuted, textAlign: 'center', marginTop: 14, lineHeight: 22 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginVertical: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border },
  dotActive: { width: 24, backgroundColor: COLORS.primary },
  footer: { padding: SPACING.xl },
});
