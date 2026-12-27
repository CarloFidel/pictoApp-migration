import { isGlassEffectAPIAvailable } from "expo-glass-effect"
import type { Ref } from "react"
import type { TextInputInstance, TextInputProps } from "react-native"
import { Platform } from "react-native"
import { CustomInput as AndroidInput } from "../android/CustomInput"
import { CustomInput as IosInput } from "../ios/CustomInput"

export interface CustomInputProps extends TextInputProps {
  placeholder: string
  error?: boolean
  ref?: Ref<TextInputInstance>
  colorText?: string
  positionText?: 'left' | 'center' | 'right'
}

export const CustomInput = (props: CustomInputProps) => {
  if (Platform.OS === 'ios' && isGlassEffectAPIAvailable()) return <IosInput {...props} />

  return <AndroidInput {...props} />
}
