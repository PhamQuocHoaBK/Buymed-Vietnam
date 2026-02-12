import React, { useCallback } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryFilter } from '@/components/CategoryFilter';
import { SearchBar } from '@/components/SearchBar';
import type { Product } from '@/features/product/types';
import { Colors } from '@/theme/colors';
import { useTranslation } from 'react-i18next';
import { useCart } from '@/features/cart/hooks/useCart';
import { ProductItem } from '@/features/product/components/ProductItem';
import { PRODUCT_CATEGORIES } from '@/features/product/data/mockProducts';
import { useProductSearch } from '@/features/product/hooks/useProductSearch';
import { formatCurrency } from '@/utils/formatCurrency';
import { useKeyboard } from '@/hooks/useKeyboard';

export const ProductListScreen = (): React.JSX.Element => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    isSearching,
  } = useProductSearch();
  const {
    addToCart,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
    totalSKUs,
    getItemQuantity,
  } = useCart();
  const isKeyboardVisible = useKeyboard();

  const handleAddToCart = useCallback(
    (product: Product, quantity?: number) => {
      addToCart(
        {
          productId: product.id,
          name: product.name,
          price: product.price,
        },
        quantity,
      );
    },
    [addToCart],
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductItem
        product={item}
        quantity={getItemQuantity(item.id)}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={updateQuantity}
        onRemoveFromCart={removeFromCart}
      />
    ),
    [getItemQuantity, handleAddToCart, updateQuantity, removeFromCart],
  );

  const keyExtractor = useCallback((item: Product) => String(item.id), []);

  const renderEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text style={styles.emptyTitle}>{t('product.emptyTitle')}</Text>
        <Text style={styles.emptySubtitle}>{t('product.emptySubtitle')}</Text>
      </View>
    ),
    [t],
  );

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.contentContainer, { paddingTop: insets.top }]}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={t('product.searchPlaceholder')}
          isSearching={isSearching}
        />
        <CategoryFilter
          categories={PRODUCT_CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <View style={styles.resultInfo}>
          <Text style={styles.resultCount}>
            {t('product.productCount', { count: filteredProducts.length })}
          </Text>
        </View>
        <FlatList
          data={filteredProducts}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          numColumns={2}
          columnWrapperStyle={styles.row}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      </View>
      {totalItems > 0 && (
        <View
          style={[
            styles.footerContainer,
            // eslint-disable-next-line react-native/no-inline-styles
            {
              paddingBottom: isKeyboardVisible ? 12 : insets.bottom,
            },
          ]}
        >
          <View style={styles.checkoutButton}>
            <View style={styles.checkoutInfo}>
              <Text style={styles.checkoutLabel}>
                SKU: {totalSKUs} • {t('cart.qty')}: {totalItems}
              </Text>
            </View>
            <Text style={styles.checkoutTotal}>
              {formatCurrency(totalPrice)}
            </Text>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    flex: 1,
  },

  resultInfo: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  resultCount: {
    fontSize: 12,
    color: Colors.textPlaceholder,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textPlaceholder,
    textAlign: 'center',
  },
  footerContainer: {
    backgroundColor: Colors.surface,
    paddingTop: 12,
    paddingHorizontal: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 20,
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  checkoutInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkoutLabel: {
    color: Colors.textOnPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  checkoutTotal: {
    color: Colors.textOnPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
});
