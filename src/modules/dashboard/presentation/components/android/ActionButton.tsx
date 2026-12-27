import { globalStyle } from '@/styles/global.style'
import { SymbolView } from 'expo-symbols'
import { Pressable } from 'react-native'
import Animated, { Easing, FadeInRight, FadeOutRight } from 'react-native-reanimated'
import type { ActionButtonProps } from '../ActionButton'

export const ActionButton = ({ renderItems, position, onPress }: ActionButtonProps) => {
    return (
        <Animated.View
            className={`flex-row justify-end absolute right-4 ${position === 'top' ? 'top-2' : 'bottom-2'} z-50 gap-2 px-2 py-1 rounded-full`}
            style={[
                {
                    backgroundColor: 'white',
                    borderWidth: 1,
                    borderColor: globalStyle.color.gray[16],
                },
                globalStyle.shadow.small,
            ]}
            entering={FadeInRight.duration(200)}
            exiting={FadeOutRight.duration(200)}
        >
            {renderItems.map((item, index) => (
                <Animated.View
                    key={item.action}
                    entering={FadeInRight.duration(400).easing(Easing.in(Easing.elastic())).delay(index * 100)}
                    exiting={FadeOutRight.duration(400).easing(Easing.in(Easing.elastic())).delay(index * 100)}
                >
                    <Pressable
                        onPress={() => onPress(item.action)}
                        className='items-center justify-center rounded-full active:bg-gray-100'
                        style={{ width: 40, height: 40 }}
                    >
                        <SymbolView
                            name={{ ios: item.icon.ios, android: item.icon.android }}
                            tintColor={index === renderItems.length - 1 ? globalStyle.color.alert : globalStyle.color.text}
                            size={20}
                        />
                    </Pressable>
                </Animated.View>
            ))}
        </Animated.View>
    )
}
