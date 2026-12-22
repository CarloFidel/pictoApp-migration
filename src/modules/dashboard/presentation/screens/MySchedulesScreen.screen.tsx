import { MY_SCHEDULES_MOCK_RESPONSE } from '@/constants/mock/mySchedules/mySchedules.mock'
import { BlurComponent, ConfirmModal } from '@/shared/components/common'
import { BackButton } from '@/shared/components/ui'
import { useSelectedScheduleGlobal } from '@/shared/global/selectedSchedule.global'
import { Schedule } from '@/shared/interfaces/schedule.interface'
import { CustomColorBgVariant } from '@/styles/components/CustomColorBgVariant'
import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols'
import { useState } from 'react'
import { FlatList, Pressable, StatusBar, Text, useWindowDimensions, View } from 'react-native'
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated'
import { mapMySchedules } from '../../mappers/mySchedule.mapper'
import { ActionButton } from '../components/ActionButton'
import { MyScheduleItems } from '../components/MyScheduleItems'


const AnimatedGlassView = Animated.createAnimatedComponent(GlassView)

interface ActionButton {
    action: string
    icon: {
        ios: SFSymbol,
        android: AndroidSymbol
    }
}


export const MySchedulesScreen = () => {
    const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null)
    const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false)

    const MY_SCHEDULES = mapMySchedules(MY_SCHEDULES_MOCK_RESPONSE)
    const { height, width } = useWindowDimensions()

    const ACTIONS_SCHEDULE_CARD: ActionButton[] = [
        {
            action: 'play',
            icon: { ios: 'play.fill', android: 'play_circle_filled' }
        },
        {
            action: 'info',
            icon: { ios: 'info.circle.fill', android: 'info_i' }
        },
        {
            action: 'remove',
            icon: { ios: 'trash.fill', android: 'remove_circle' }
        },
    ]

    const handleActionsPress = (action: string, item: Schedule) => {
        if (action === 'remove') setShowConfirmModal(true)
        if (action === 'play') {
            useSelectedScheduleGlobal.getState().clearSelectedSchedule()
            useSelectedScheduleGlobal.getState().setSelectedSchedule(item)
            router.replace('/(innerapp)/(schedule)')
        }
    }


    return (
        <View className='flex-1 justify-center'>

            <StatusBar barStyle="dark-content" />
            <CustomColorBgVariant />
            <BackButton onPress={() => router.back()} top={70} left={10} />

            {
                <Animated.Text
                    className="absolute top-5 right-0 text-4xl mt-30 mb-5 font-hanken-light text-text text-center w-full"
                    entering={FadeIn.duration(300).delay(200)}
                    exiting={FadeOut.duration(100)}

                >Horarios Guardados
                </Animated.Text>

            }

            <FlatList
                data={MY_SCHEDULES}
                keyExtractor={(item) => item.id}
                ItemSeparatorComponent={() => (<View className='h-10'></View>)}
                onScroll={() => setActiveScheduleId(null)}
                renderItem={({ item, index }) => (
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
                        {
                            activeScheduleId === item.id ? (
                                <ActionButton renderItems={ACTIONS_SCHEDULE_CARD} onPress={(action) => handleActionsPress(action, item)} position='top' />

                            ) : (
                                <Pressable className={'flex-row justify-end absolute right-4 top-0 z-50 gap-4 p-2 rounded-full'}
                                    onPress={() => setActiveScheduleId(item.id)}
                                >
                                    <SymbolView name={{ ios: 'point.3.connected.trianglepath.dotted', android: 'aspect_ratio' }} tintColor={globalStyle.color.text} weight={'light'} size={20} className='p-4' />
                                </Pressable>

                            )
                        }

                        <Text className='text-lg font-hanken-medium text-text pt-1'>{item.title}</Text>
                        <MyScheduleItems schedulesItem={item.scheduleItems} />
                    </AnimatedGlassView>
                )}
                style={{ paddingBottom: 12, backgroundColor: 'tranparent' }}
                contentContainerClassName='justify-start items-center px-2 w-full'
                contentContainerStyle={{ marginTop: height * 0.22, paddingBottom: height * 0.1, backdropFilter: 'blur' }}
                showsVerticalScrollIndicator={false}



            />
            {
                showConfirmModal && (
                    <>
                        <BlurComponent />
                        <ConfirmModal
                            onPressOne={() => { }}
                            onPressTwo={() => setShowConfirmModal(false)}
                            text='Está seguro que desea eliminar este horario?'
                            titleOne='Continuar'
                            variantOne='alert'
                            titleTwo='Cancelar'
                            effect='regular'
                            visible

                        />
                    </>
                )
            }
        </View>

    )
}
