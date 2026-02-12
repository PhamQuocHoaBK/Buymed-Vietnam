import { createContext } from 'react';
import type { CartContextValue } from '@/features/cart/types';

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);
