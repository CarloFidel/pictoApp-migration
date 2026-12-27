import { isGlassEffectAPIAvailable } from 'expo-glass-effect'
import { Platform } from 'react-native'
import { ScheduleCard as AndroidScheduleCard } from './android/ScheduleCard'
import { ScheduleCard as IosScheduleCard } from './ios/ScheduleCard'

interface Props {
    index: number
    children: React.ReactNode
}

export const ScheduleCard = (props: Props) => {
    if (Platform.OS === 'ios' && isGlassEffectAPIAvailable()) return <IosScheduleCard {...props} />

    return <AndroidScheduleCard {...props} />
}
