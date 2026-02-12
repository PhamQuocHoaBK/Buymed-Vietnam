import {
  calculateTotalItems,
  calculateTotalPrice,
} from '@/features/cart/logic/cartOperations';
import type { CartState } from '@/features/cart/types';

describe('cartOperations', () => {
  const mockCart: CartState = {
    101: {
      productId: 101,
      name: 'Item A',
      price: 100,
      quantity: 2,
      category: 'Test',
      isPrescription: false,
    },
    102: {
      productId: 102,
      name: 'Item B',
      price: 50,
      quantity: 3,
      category: 'Test',
      isPrescription: false,
    },
  };

  test('calculates total quantity correctly (2 + 3 = 5)', () => {
    const totalQty = calculateTotalItems(mockCart);
    expect(totalQty).toBe(5);
  });

  test('calculates total price correctly (100*2 + 50*3 = 350)', () => {
    const totalPrice = calculateTotalPrice(mockCart);
    expect(totalPrice).toBe(350);
  });
});
