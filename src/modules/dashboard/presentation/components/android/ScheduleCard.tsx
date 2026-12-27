import { globalStyle } from '@/styles/global.style'
import { useWindowDimensions } from 'react-native'
import Animated, { FadeInUp } from 'react-native-reanimated'

interface Props {
    index: number
    children: React.ReactNode
}

export const ScheduleCard = ({ index, children }: Props) => {
    const { width } = useWindowDimensions()

    return (
        <Animated.View
            style={[
                {
                    backgroundColor: 'white',
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: globalStyle.color.gray[16],
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    width: width * 0.94,
                },
                globalStyle.shadow.small,
            ]}
            entering={FadeInUp.duration(200).delay(index * 100)}
        >
            {children}
        </Animated.View>
    )
}
