import { useSelectedScheduleGlobal } from '@/shared/global/selectedSchedule.global'
import { FlatList, Image, Text, useWindowDimensions, View } from 'react-native'
import Animated, { Easing, ZoomIn } from 'react-native-reanimated'


export const ScheduleScreen = () => {

    const schedule = useSelectedScheduleGlobal((state) => state.schedule)
    const { height } = useWindowDimensions()

    if (!schedule) {
        return <View className='flex-1' />
    }

    return (
        <View className='flex-1 bg-primary items-center'>
            <FlatList
                data={schedule.scheduleItems}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <View className='items-center'>
                        <Animated.View
                            className='border-2 border-white rounded-sm shadow-md'
                            entering={ZoomIn.duration(500).easing(Easing.in(Easing.elastic(1.5))).delay(index * 100)}
                        >
                            <Image
                                source={{ uri: item.visualItem.url }}
                                accessibilityLabel={item.visualItem.word}
                                className="aspect-square w-50 rounded-sm shadow-black/35 shadow-md will-change-variable"
                            />
                        </Animated.View>
                        <Animated.View
                            className='absolute top-44 text-sm font-hanken-light text-text bg-white border border-gray-400 py-2.5 px-2'

                            entering={ZoomIn.duration(500).easing(Easing.in(Easing.elastic(1.5))).delay(index * 100)}
                        >
                            <Text>{item.visualItem.word}</Text>
                        </Animated.View>
                    </View>
                )}
                ItemSeparatorComponent={() => <View className='h-8' />
                }
                contentContainerStyle={{
                    marginTop: height * 0.1
                }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

