import { GlassView } from "expo-glass-effect"
import { TextInput, useWindowDimensions } from "react-native"
import type { CustomInputProps } from "../ui/CustomInput"

export const CustomInput = ({
  placeholder,
  error,
  ref,
  colorText,
  positionText,
  className,
  style,
  ...rest
}: CustomInputProps) => {
  const { height, width } = useWindowDimensions()

  const baseClassName = [
    'bg-transparent border border-gray-300 rounded-2xl py-2 placeholder:text-gray-400',
    error && 'border border-alert',
    positionText === 'center' ? 'text-center' : positionText === 'left' ? 'text-left' : 'text-right',
    className,
  ]
    .filter(Boolean)
    .join(' ')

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
