import { AndroidSymbol, SFSymbol } from 'expo-symbols'
import { Platform } from 'react-native'
import { ActionButton as AndroidActionButton } from './android/ActionButton'
import { ActionButton as IosActionButton } from './ios/ActionButton'

interface Items {
    action: string
    icon: {
        ios: SFSymbol,
        android: AndroidSymbol
    }
}

export interface ActionButtonProps {
    renderItems: Items[]
    position: 'top' | 'bottom'

    onPress: (term: string) => void
}

export const ActionButton = (props: ActionButtonProps) => {
    if (Platform.OS === 'ios') return <IosActionButton {...props} />

    return <AndroidActionButton {...props} />
}
