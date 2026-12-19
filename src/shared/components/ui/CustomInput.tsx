import { GlassView, isGlassEffectAPIAvailable } from "expo-glass-effect"
import type { Ref } from "react"
import type { TextInputInstance, TextInputProps } from "react-native"
import { Platform, TextInput, useWindowDimensions } from "react-native"

interface Props extends TextInputProps {
  placeholder: string
  error?: boolean
  ref?: Ref<TextInputInstance>
  colorText?: string
  positionText?: 'left' | 'center' | 'right'
}

export const CustomInput = ({
  placeholder,
  error,
  ref,
  colorText,
  positionText,
  className,
  style,
  ...rest
}: Props) => {
  const { height, width } = useWindowDimensions()

  const baseClassName = [
    'bg-transparent border border-gray-300 rounded-2xl py-2 placeholder:text-gray-400',
    error && 'border border-alert',
    positionText === 'center' ? 'text-center' : positionText === 'left' ? 'text-left' : 'text-right',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const inputStyle = [
    { width: width * 0.9, height: height * 0.06, paddingHorizontal: 16, color: colorText },
    style,
  ]

  if (Platform.OS === 'ios' && isGlassEffectAPIAvailable()) {
    return (
      <GlassView
        glassEffectStyle='regular'
        isInteractive
        style={{
          width: width * 0.9,
          height: height * 0.06,
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        <TextInput
          ref={ref}
          {...rest}
          className={baseClassName}
          style={[{ flex: 1, paddingHorizontal: 16, color: colorText }, style]}
          placeholder={placeholder}
        />
      </GlassView>
    )
  }

  return (
    <TextInput
      ref={ref}
      {...rest}
      className={baseClassName}
      style={inputStyle}
      placeholder={placeholder}
    />
  )
}

