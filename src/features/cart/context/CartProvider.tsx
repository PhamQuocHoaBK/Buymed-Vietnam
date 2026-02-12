import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { CartItem, CartState } from '@/features/cart/types';
import { CartContext } from '@/features/cart/context/CartContext';
import {
  addItemToCart,
  calculateTotalItems,
  calculateTotalPrice,
  removeItemFromCart,
  updateItemQuantity,
} from '@/features/cart/logic/cartOperations';
import { CartStorage } from '@/features/cart/storage/cartStorage';

type CartProviderProps = {
  children: React.ReactNode;
};

export const CartProvider = ({
  children,
}: CartProviderProps): React.JSX.Element => {
  const [items, setItems] = useState<CartState>(() => CartStorage.load());

  useEffect(() => {
    CartStorage.save(items);
  }, [items]);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity?: number) => {
      setItems(prev => addItemToCart(prev, item, quantity));
    },
    [],
  );

  const removeFromCart = useCallback((productId: number) => {
    setItems(prev => removeItemFromCart(prev, productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setItems(prev => updateItemQuantity(prev, productId, quantity));
  }, []);

  const clearCart = useCallback(() => {
    setItems({});
    CartStorage.clear();
  }, []);

  const getItemQuantity = useCallback(
    (productId: number): number => {
      return items[productId]?.quantity ?? 0;
    },
    [items],
  );

  const totalPrice = useMemo(() => calculateTotalPrice(items), [items]);
  const totalItems = useMemo(() => calculateTotalItems(items), [items]);
  const totalSKUs = useMemo(() => Object.keys(items).length, [items]);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalPrice,
      totalItems,
      totalSKUs,
      getItemQuantity,
    }),
    [
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalPrice,
      totalItems,
      totalSKUs,
      getItemQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
