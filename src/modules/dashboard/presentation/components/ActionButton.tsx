import { globalStyle } from '@/styles/global.style'
import { BlurView } from 'expo-blur'
import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols'
import { Pressable } from 'react-native'
import Animated, { Easing, FadeInRight, FadeOutRight } from 'react-native-reanimated'

interface Items {
    action: string
    icon: {
        ios: SFSymbol,
        android: AndroidSymbol
    }
}

interface Props {
    renderItems: Items[]
    position: 'top' | 'bottom'

    onPress: (term: string) => void
}

export const ActionButton =({ renderItems, position, onPress  }: Props) => {

    const handlePress = (action: string) => {
        onPress(action)
    }

    return (
        <Animated.View
            className={`flex-row justify-end absolute right-4 ${position === 'top' ? 'top-2' : 'bottom-2'}  z-50 gap-4 p-1 rounded-full border border-gray-200`}
            entering={FadeInRight.duration(200)}
            exiting={FadeOutRight.duration(200)}
        >
            <BlurView
                intensity={25}
                tint="extraLight"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: 30,
                }}
            />

            {
                renderItems.map((item, index) => (

                    <Animated.View
                        key={item.action}
                        style={{ zIndex: 20, elevation: 101 }}
                        entering={FadeInRight.duration(400).easing(Easing.in(Easing.elastic())).delay(index * 100)}
                        exiting={FadeOutRight.duration(400).easing(Easing.in(Easing.elastic())).delay(index * 100)}
                        className={'p-2'}
                    >
                        <Pressable onPress={() => handlePress(item.action)}>
                            <SymbolView name={{ ios: item.icon.ios, android: item.icon.android }} tintColor={index === renderItems.length - 1 ? globalStyle.color.alert : globalStyle.color.text} weight={'ultraLight'} size={18} className='p-4' />
                        </Pressable>

                    </Animated.View>
                ))
            }


        </Animated.View>

    )
}
