import React, { createContext, useContext, useMemo, useReducer } from 'react';

/**
 * Global cart state shared across all screens.
 *
 * A "line" is one unique combination of item + chosen add-ons:
 *   { uid, restaurantId, restaurantName, item, addons, unitPrice, qty }
 *
 * Adding the same item with the same add-ons increments qty instead of
 * creating a duplicate line. Adding from a different restaurant prompts a
 * reset (single-restaurant cart, like Swiggy/Zomato).
 */

const CartContext = createContext(null);

// Stable signature for an item + its selected add-ons.
const signatureOf = (itemId, addons) =>
  `${itemId}__${(addons || []).map((a) => a.id).sort().join('-')}`;

const initialState = { restaurantId: null, restaurantName: null, lines: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { item, addons = [], unitPrice, restaurant } = action.payload;

      // Different restaurant -> start a fresh cart.
      const switching = state.restaurantId && restaurant && state.restaurantId !== restaurant.id;
      const base = switching ? { ...initialState } : state;

      const sig = signatureOf(item.id, addons);
      const existing = base.lines.find((l) => l.sig === sig);

      let lines;
      if (existing) {
        lines = base.lines.map((l) => (l.sig === sig ? { ...l, qty: l.qty + 1 } : l));
      } else {
        lines = [
          ...base.lines,
          {
            uid: `${item.id}-${Date.now()}`,
            sig,
            item,
            addons,
            unitPrice: unitPrice ?? item.price,
            qty: 1,
          },
        ];
      }

      return {
        restaurantId: restaurant?.id ?? base.restaurantId,
        restaurantName: restaurant?.name ?? base.restaurantName,
        lines,
      };
    }

    case 'INC':
      return {
        ...state,
        lines: state.lines.map((l) => (l.uid === action.uid ? { ...l, qty: l.qty + 1 } : l)),
      };

    case 'DEC': {
      const lines = state.lines
        .map((l) => (l.uid === action.uid ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0);
      return lines.length === 0 ? { ...initialState } : { ...state, lines };
    }

    case 'REMOVE': {
      const lines = state.lines.filter((l) => l.uid !== action.uid);
      return lines.length === 0 ? { ...initialState } : { ...state, lines };
    }

    case 'CLEAR':
      return { ...initialState };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => {
    const itemCount = state.lines.reduce((n, l) => n + l.qty, 0);
    const itemTotal = state.lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
    const deliveryFee = itemTotal > 0 ? 30 : 0;
    const taxes = Math.round(itemTotal * 0.05);
    const grandTotal = itemTotal + deliveryFee + taxes;

    // qty of a given menu item across the cart (for ADD buttons).
    const qtyForItem = (itemId) =>
      state.lines.filter((l) => l.item.id === itemId).reduce((n, l) => n + l.qty, 0);

    return {
      ...state,
      itemCount,
      itemTotal,
      deliveryFee,
      taxes,
      grandTotal,
      qtyForItem,
      addItem: (payload) => dispatch({ type: 'ADD', payload }),
      inc: (uid) => dispatch({ type: 'INC', uid }),
      dec: (uid) => dispatch({ type: 'DEC', uid }),
      remove: (uid) => dispatch({ type: 'REMOVE', uid }),
      clear: () => dispatch({ type: 'CLEAR' }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
