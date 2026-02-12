import { useMemo, useState } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import type { Product } from '@/features/product/types';
import { MOCK_PRODUCTS } from '@/features/product/data/mockProducts';
import { PRODUCT_CONSTANTS } from '@/features/product/constants';

type UseProductSearch = {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  filteredProducts: Product[];
  isSearching: boolean;
};

export function useProductSearch(): UseProductSearch {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    PRODUCT_CONSTANTS.ALL_CATEGORY,
  );
  const debouncedQuery = useDebounce(
    searchQuery,
    PRODUCT_CONSTANTS.DEBOUNCE_DELAY,
  );

  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS;
    if (selectedCategory !== PRODUCT_CONSTANTS.ALL_CATEGORY) {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (debouncedQuery.trim()) {
      const query = debouncedQuery.toLowerCase().trim();
      result = result.filter(p => p.name.toLowerCase().includes(query));
    }

    return result;
  }, [debouncedQuery, selectedCategory]);

  const isSearching = searchQuery !== debouncedQuery;

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    isSearching,
  };
}
