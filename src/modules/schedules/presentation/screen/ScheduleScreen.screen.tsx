import { useSelectedScheduleGlobal } from '@/shared/global/selectedSchedule.global'
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect'
import { FlatList, Platform, StyleSheet, useWindowDimensions, View } from 'react-native'
import Animated from 'react-native-reanimated'
import PictoCard from '../../components/PictoCard'
import ToolsTab from '../../components/ToolsTab'

const AnimatedGlassView = Animated.createAnimatedComponent(GlassView)

const styles = StyleSheet.create({
    scheduleCard: {
        borderWidth: 2,
        borderColor: 'white',
        borderRadius: 12,
        padding: 6,
        elevation: 5,
    },
})

export const ScheduleScreen = () => {

    const schedule = useSelectedScheduleGlobal((state) => state.schedule)
    const { height } = useWindowDimensions()
    const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()

    if (!schedule) {
        return <View className='flex-1' />
    }

    return (
        <View className='flex-1 bg-primary items-center'>
            <ToolsTab />
            <FlatList
                data={schedule.scheduleItems}
                style={{ backgroundColor: 'transparent' }}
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
                    marginHorizontal: 20
                }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

