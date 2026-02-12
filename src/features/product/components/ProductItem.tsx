import React, { useCallback } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import type { Product } from '@/features/product/types';
import { formatCurrency } from '@/utils/formatCurrency';
import { QuantityStepper } from '@/components/QuantityStepper';
import { Colors } from '@/theme/colors';

type ProductItemProps = {
  product: Product;
  quantity: number;
  onAddToCart: (product: Product, quantity?: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveFromCart: (productId: number) => void;
};

function ProductItemComponent({
  product,
  quantity,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
}: ProductItemProps): React.JSX.Element {
  const handleIncrement = useCallback(() => {
    if (quantity === 0) {
      onAddToCart(product);
    } else {
      onUpdateQuantity(product.id, quantity + 1);
    }
  }, [onAddToCart, onUpdateQuantity, product, quantity]);

  const handleDecrement = useCallback(() => {
    if (quantity <= 1) {
      onRemoveFromCart(product.id);
    } else {
      onUpdateQuantity(product.id, quantity - 1);
    }
  }, [onUpdateQuantity, onRemoveFromCart, product.id, quantity]);

  const handleChange = useCallback(
    (val: number) => {
      if (val <= 0) {
        onRemoveFromCart(product.id);
      } else {
        if (quantity === 0) {
          onAddToCart(product, val);
        } else {
          onUpdateQuantity(product.id, val);
        }
      }
    },
    [onRemoveFromCart, onUpdateQuantity, quantity, onAddToCart, product],
  );

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={require('@/assets/images/medicine_placeholder.png')}
          style={styles.image}
          resizeMode="cover"
        />
        {product.isPrescription && (
          <View style={styles.rxBadge}>
            <Text style={styles.rxText}>Rx</Text>
          </View>
        )}
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
      </View>
      <View style={styles.actionContainer}>
        <QuantityStepper
          quantity={quantity}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onChange={handleChange}
        />
      </View>
    </View>
  );
}

export const ProductItem = React.memo(ProductItemComponent);

const styles = StyleSheet.create({
  card: {
    width: '47%',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    marginHorizontal: 6,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: 130,
    backgroundColor: Colors.imageBg,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  rxBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.rxBadgeBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  rxText: {
    color: Colors.rxBadgeText,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  infoContainer: {
    padding: 10,
    flex: 1,
  },
  category: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.categoryText,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 19,
    marginBottom: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  actionContainer: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});
