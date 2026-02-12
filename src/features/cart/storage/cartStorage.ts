import { createMMKV } from 'react-native-mmkv';
import type { CartState } from '@/features/cart/types';
import { CART_CONSTANTS } from '@/features/cart/constants';

const storage = createMMKV();

export const CartStorage = {
  save(state: CartState): void {
    storage.set(CART_CONSTANTS.STORAGE_KEY, JSON.stringify(state));
  },
  load(): CartState {
    try {
      const raw = storage.getString(CART_CONSTANTS.STORAGE_KEY);
      if (!raw) {
        return {};
      }
      return JSON.parse(raw) as CartState;
    } catch {
      return {};
    }
  },
  clear(): void {
    storage.clearAll();
  },
};
