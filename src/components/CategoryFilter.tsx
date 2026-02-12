import React, { memo, useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors } from '@/theme/colors';

type CategoryFilterProps = {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

const CategoryFilterComponent = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps): React.JSX.Element => {
  const renderChip = useCallback(
    (category: string) => {
      const isSelected = category === selectedCategory;
      return (
        <TouchableOpacity
          key={category}
          style={[styles.chip, isSelected && styles.chipSelected]}
          onPress={() => onSelectCategory(category)}
        >
          <Text
            style={[styles.chipText, isSelected && styles.chipTextSelected]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      );
    },
    [selectedCategory, onSelectCategory],
  );

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map(renderChip)}
      </ScrollView>
    </View>
  );
};

export const CategoryFilter = memo(CategoryFilterComponent);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 4,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: Colors.chipBg,
    borderWidth: 1,
    borderColor: Colors.chipBorder,
  },
  chipSelected: {
    backgroundColor: Colors.chipBgSelected,
    borderColor: Colors.chipBorderSelected,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.chipText,
  },
  chipTextSelected: {
    color: Colors.chipTextSelected,
    fontWeight: '600',
  },
});
