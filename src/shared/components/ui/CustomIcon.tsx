
import { SymbolView, type AndroidSymbol, type SFSymbol, type SymbolViewProps } from 'expo-symbols'

interface Props extends Omit<SymbolViewProps, 'name'> {
    ios: SFSymbol
    android: AndroidSymbol
}

export const CustomIcon = ({ ios, android, ...props }: Props) => {
    return <SymbolView name={{ ios, android }} {...props} />
}
