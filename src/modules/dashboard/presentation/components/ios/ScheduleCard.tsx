import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { useWindowDimensions } from 'react-native'
import Animated, { FadeInUp } from 'react-native-reanimated'

const AnimatedGlassView = Animated.createAnimatedComponent(GlassView)

interface Props {
    index: number
    children: React.ReactNode
}

export const ScheduleCard = ({ index, children }: Props) => {
    const { width } = useWindowDimensions()

    return (
        <AnimatedGlassView
            className='flex-col shadow-2xl shadow-gray-800'
            glassEffectStyle={'regular'}
            isInteractive
            style={{
                borderRadius: 20,
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderColor: globalStyle.color.gray[55],
                width: width * 0.94
            }}
            entering={FadeInUp.duration(200).delay(index * 100)}
        >
            {children}
        </AnimatedGlassView>
    )
}
