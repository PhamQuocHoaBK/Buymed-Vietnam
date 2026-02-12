import { useContext } from 'react';
import type { CartContextValue } from '@/features/cart/types';
import { CartContext } from '@/features/cart/context/CartContext';

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error(
      'useCart must be used within a <CartProvider>. ' +
        'Wrap your component tree with <CartProvider> in App.tsx.',
    );
  }

  return context;
};
