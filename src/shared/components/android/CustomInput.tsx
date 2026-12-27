import { globalStyle } from "@/styles/global.style"
import { useState } from "react"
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
  onFocus,
  onBlur,
  ...rest
}: CustomInputProps) => {
  const { height, width } = useWindowDimensions()
  const [focused, setFocused] = useState(false)

  const baseClassName = [
    'rounded-2xl placeholder:text-gray-400',
    positionText === 'center' ? 'text-center' : positionText === 'left' ? 'text-left' : 'text-right',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const borderColor = error
    ? globalStyle.color.alert
    : focused ? globalStyle.color.primary[500] : globalStyle.color.gray[16]

  return (
    <TextInput
      ref={ref}
      {...rest}
      onFocus={(event) => {
        setFocused(true)
        onFocus?.(event)
      }}
      onBlur={(event) => {
        setFocused(false)
        onBlur?.(event)
      }}
      className={baseClassName}
      style={[
        {
          width: width * 0.9,
          height: height * 0.06,
          paddingHorizontal: 16,
          paddingVertical: 0,
          textAlignVertical: 'center',
          backgroundColor: 'white',
          borderWidth: focused ? 2 : 1,
          borderColor,
          color: colorText ?? globalStyle.color.text,
        },
        style,
      ]}
      cursorColor={globalStyle.color.primary[500]}
      selectionColor={globalStyle.color.primary[200]}
      underlineColorAndroid="transparent"
      placeholder={placeholder}
    />
  )
}
