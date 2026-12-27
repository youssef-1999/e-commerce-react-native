import { StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import React from 'react'
import { AppColors } from '@core/AppColors'

type Props = {
  count: number
  onIncrease: () => void
  onDecrease: () => void
  /** Diameter of the round − / + buttons. Default 26. */
  size?: number
  /** Disable + when count reaches this (e.g. the stock quantity). */
  max?: number
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

export function QuantityControl({
  count,
  onIncrease,
  onDecrease,
  size = 26,
  max,
  disabled = false,
  style,
}: Props) {
  const buttonStyle = { width: size, height: size, borderRadius: size / 2 }
  const canIncrease = !disabled && (max === undefined || count < max)

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={[styles.button, buttonStyle, disabled && styles.buttonDisabled]}
        activeOpacity={0.7}
        onPress={onDecrease}
        disabled={disabled}
        hitSlop={6}
      >
        <Text style={styles.buttonText}>−</Text>
      </TouchableOpacity>

      <Text style={styles.count}>{count}</Text>

      <TouchableOpacity
        style={[styles.button, buttonStyle, !canIncrease && styles.buttonDisabled]}
        activeOpacity={0.7}
        onPress={onIncrease}
        disabled={!canIncrease}
        hitSlop={6}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  button: {
    backgroundColor: AppColors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: {
    color: AppColors.white,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 18,
  },
  count: {
    minWidth: 14,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
    color: AppColors.darkBlue,
  },
})

export default QuantityControl
