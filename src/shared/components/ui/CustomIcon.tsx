
import { SymbolView, type AndroidSymbol, type SFSymbol, type SymbolViewProps } from 'expo-symbols'
import { Pressable } from 'react-native'

interface Props extends Omit<SymbolViewProps, 'name'> {
    ios: SFSymbol
    android: AndroidSymbol
    onPress?: () => void
}

export const CustomIcon = ({ ios, android, onPress, ...props }: Props) => {
    return (
        <Pressable onPress={onPress ?? (() => { })}>
            <SymbolView name={{ ios, android }} {...props} />
        </Pressable>
    )
}
