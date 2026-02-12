import React, { memo, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors } from '@/theme/colors';
import { CART_CONSTANTS } from '@/features/cart/constants';

type QuantityStepperProps = {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onChange: (value: number) => void;
  maxQuantity?: number;
};

const QuantityStepperComponent = ({
  quantity,
  onIncrement,
  onDecrement,
  onChange,
  maxQuantity = CART_CONSTANTS.MAX_QUANTITY,
}: QuantityStepperProps): React.JSX.Element => {
  const isMin = quantity <= CART_CONSTANTS.MIN_QUANTITY;
  const isMax = quantity >= maxQuantity;

  const handleChangeText = useCallback(
    (text: string) => {
      if (text === '') {
        onChange(0);
        return;
      }
      const val = parseInt(text, 10);
      if (!isNaN(val)) {
        onChange(Math.min(val, maxQuantity));
      }
    },
    [maxQuantity, onChange],
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button]}
        onPress={onDecrement}
        disabled={isMin}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={[styles.buttonText, isMin && styles.buttonTextDisabled]}>
          -
        </Text>
      </TouchableOpacity>
      <View style={styles.inputContainer}>
        <Text style={styles.cartIcon}>🛒</Text>
        <TextInput
          style={styles.input}
          value={quantity > 0 ? String(quantity) : '0'}
          onChangeText={handleChangeText}
          keyboardType="number-pad"
          selectTextOnFocus
          textAlign="center"
        />
      </View>
      <TouchableOpacity
        style={[styles.button]}
        onPress={onIncrement}
        disabled={isMax}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={[styles.buttonText, isMax && styles.buttonTextDisabled]}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const QuantityStepper = memo(QuantityStepperComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 36,
    flex: 1,
  },
  button: {
    width: 30,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
  },
  buttonTextDisabled: {
    color: Colors.textDisabled,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    paddingHorizontal: 4,
  },
  cartIcon: {
    fontSize: 12,
    marginRight: 2,
    color: Colors.textSecondary,
  },
  input: {
    minWidth: 24,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    padding: 0,
  },
});
