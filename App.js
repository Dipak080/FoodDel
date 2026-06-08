/**
 * FoodDel — a Zomato/Swiggy-style food delivery app (UI only).
 * React Native CLI. Entry component.
 */
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { CartProvider } from './src/context/CartContext';
import { COLORS } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
        <RootNavigator />
      </CartProvider>
    </SafeAreaProvider>
  );
}
