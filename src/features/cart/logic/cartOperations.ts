import { CART_CONSTANTS } from '@/features/cart/constants';
import type { CartItem, CartState } from '@/features/cart/types';

export const clampQuantity = (quantity: number): number | null => {
  const clamped = Math.max(
    CART_CONSTANTS.MIN_QUANTITY,
    Math.min(CART_CONSTANTS.MAX_QUANTITY, Math.round(quantity)),
  );
  return clamped === CART_CONSTANTS.MIN_QUANTITY ? null : clamped;
};

export const addItemToCart = (
  state: CartState,
  item: Omit<CartItem, 'quantity'>,
  quantity?: number,
): CartState => {
  const existing = state[item.productId];
  const currentQty = existing?.quantity ?? 0;
  const targetQty = quantity !== undefined ? quantity : currentQty + 1;
  const newQty = clampQuantity(targetQty);
  if (newQty === null) {
    if (existing) {
      return removeItemFromCart(state, item.productId);
    }
    return state;
  }
  return {
    ...state,
    [item.productId]: {
      ...item,
      quantity: newQty,
    },
  };
};

export const removeItemFromCart = (
  state: CartState,
  productId: number,
): CartState => {
  const { [productId]: _, ...rest } = state;
  return rest;
};

export const updateItemQuantity = (
  state: CartState,
  productId: number,
  quantity: number,
): CartState => {
  const existing = state[productId];
  if (!existing) {
    return state;
  }
  const newQty = clampQuantity(quantity);
  if (newQty === null) {
    return removeItemFromCart(state, productId);
  }

  return {
    ...state,
    [productId]: {
      ...existing,
      quantity: newQty,
    },
  };
};

export const calculateTotalPrice = (state: CartState): number => {
  return Object.values(state).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
};

export const calculateTotalItems = (state: CartState): number => {
  return Object.values(state).reduce((sum, item) => sum + item.quantity, 0);
};
