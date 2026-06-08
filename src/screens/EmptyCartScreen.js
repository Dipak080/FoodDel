import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Screen, AppHeader, EmptyState, PrimaryButton } from '../components/ui';
import { SPACING } from '../theme';

export default function EmptyCartScreen({ navigation }) {
  return (
    <Screen>
      <AppHeader title="Cart" navigation={navigation} />
      <EmptyState
        emoji="🛒"
        title="Your cart is empty"
        subtitle="Looks like you haven't added anything yet. Explore restaurants and find something delicious!"
        action={
          <View style={styles.btn}>
            <PrimaryButton title="Browse Restaurants" onPress={() => navigation.navigate('Main')} />
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  btn: { width: 240 },
});
