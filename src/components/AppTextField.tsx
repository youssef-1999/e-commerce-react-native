import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native'
import React, { useState } from 'react'
import Svg, { Circle, Path } from 'react-native-svg';
import { AppTextStyles } from '../core/AppTextStyles';
import { AppColors } from '../core/AppColors';
import SizeBox from './SizeBox';

type TextFieldProps = {
  label: string;
  error?: string;
} & TextInputProps;

function EyeIcon({ hidden, color }: { hidden: boolean; color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <Circle cx={12} cy={12} r={3} />
      {hidden && <Path d="M3 3l18 18" />}
    </Svg>
  );
}

export function AppTextField({ label, error, style, secureTextEntry, ...inputProps }: TextFieldProps) {
  const [isHidden, setIsHidden] = useState(true);
  const isPassword = !!secureTextEntry;

  return (
    <View style={styles.container}>
      <Text style={AppTextStyles.medium18s500w}>{label}</Text>
      <SizeBox height={12} />
      <View style={[styles.inputWrapper, error ? styles.textInputError : null]}>
        <TextInput
          style={[styles.textInput, style]}
          placeholderTextColor={AppColors.blueOpacity}
          secureTextEntry={isPassword && isHidden}
          {...inputProps}
        />
        {isPassword && (
          <Pressable onPress={() => setIsHidden(prev => !prev)} hitSlop={10} style={styles.icon}>
            <EyeIcon hidden={isHidden} color={AppColors.blueOpacity} />
          </Pressable>
        )}
      </View>
      {error && (
        <>
          <SizeBox height={4} />
          <Text style={AppTextStyles.red12s400w}>{error}</Text>
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: AppColors.white,
    backgroundColor: AppColors.white,
  },
  textInput: {
    flex: 1,
    height: '100%',
    color: AppColors.darkBlue,
    fontSize: 18,
    fontWeight: '400',
  },
  icon: {
    marginLeft: 8,
  },
  textInputError: {
    borderColor: AppColors.red,
  },
})

export default AppTextField
