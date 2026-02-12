export type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
};

export type CartState = Record<string, CartItem>;

export type CartContextValue = {
  items: CartState;
  addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
  totalSKUs: number;
  getItemQuantity: (productId: number) => number;
};
