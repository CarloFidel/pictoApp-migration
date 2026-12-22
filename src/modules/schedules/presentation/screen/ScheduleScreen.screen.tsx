import { useSelectedScheduleGlobal } from '@/shared/global/selectedSchedule.global'
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect'
import { FlatList, Platform, useWindowDimensions, View } from 'react-native'
import Animated, { FadeInUp } from 'react-native-reanimated'
import PictoCard from '../../components/apple/PictoCard'
import { ToolsTab } from '../../components/apple/ToolsTab'

const AnimatedGlassView = Animated.createAnimatedComponent(GlassView)

export const ScheduleScreen = () => {

    const schedule = useSelectedScheduleGlobal((state) => state.schedule)
    const { height, width } = useWindowDimensions()
    const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()

    return (
        <View className='flex-1 bg-primary-gradient items-center'>
            <ToolsTab top={80} />

            {
                schedule ? (
                    <FlatList
                        data={schedule.scheduleItems}
                        style={{ width: width, backgroundColor: 'transparent' }}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item, index }) => {
                            return (
                                <PictoCard
                                    key={item.visualItem.id}
                                    url={item.visualItem.url}
                                    word={item.visualItem.word}
                                    index={index} />
                            )
                        }}
                        ItemSeparatorComponent={() => <View className='h-12' />
                        }
                        contentContainerStyle={{
                            marginTop: height * 0.1,
                            paddingHorizontal: 20,
                            width: width,
                            paddingTop: 80
                        }}
                        showsVerticalScrollIndicator={false}
                    />

                ) : (
                    <Animated.Text
                        entering={FadeInUp.springify().duration(800)}
                        className='font-hanken-light text-gray-04 justify-center text-center'
                        style={{
                            width: width * 0.5,
                            position: 'absolute',
                            top: height * 0.2

                        }}
                    >
                        Comienza agregando un pictograma

                    </Animated.Text>
                )
            }
        </View>
    )
}

