import { MY_SCHEDULES_MOCK_RESPONSE } from '@/constants/mock/mySchedules/mySchedules.mock'
import { ConfirmModal, CustomColorBg } from '@/shared/components/common'
import { BackButton } from '@/shared/components/ui'
import { globalStyle } from '@/styles/global.style'
import { BlurView } from 'expo-blur'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols'
import { useState } from 'react'
import { FlatList, Pressable, StatusBar, Text, useWindowDimensions, View } from 'react-native'
import Animated, { Easing, FadeIn, FadeInRight, FadeOut, FadeOutRight } from 'react-native-reanimated'
import { mapMySchedules } from '../../mappers/mySchedule.mapper'
import { MyScheduleItems } from '../components/MyScheduleItems'

interface Props {
    ButtonActions: {
        action: string,
        icon: {
            ios: SFSymbol
            android: AndroidSymbol

        }
    }
}


export const MySchedulesScreen = ({ ButtonActions }: Props) => {
    const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null)
    const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false)

    const MY_SCHEDULES = mapMySchedules(MY_SCHEDULES_MOCK_RESPONSE)
    const { height } = useWindowDimensions()

    const ACTIONS_CARD: typeof ButtonActions[] = [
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


    return (
        <View className='flex-1 justify-center'>

            <StatusBar barStyle="dark-content" />
            <CustomColorBg />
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
                renderItem={(schedule) => (
                    <GlassView
                        className='flex-col px-4 shadow-2xl shadow-gray-800'
                        glassEffectStyle={'regular'}
                        isInteractive
                        style={{
                            borderRadius: 30,
                            paddingHorizontal: 10,
                            paddingVertical: 5,
                            borderColor: globalStyle.color.gray[55],
                        }}
                    >
                        {
                            activeScheduleId === schedule.item.id ? (
                                <Animated.View
                                    className={'flex-row justify-end absolute right-4 top-3 z-50 gap-4 p-1 rounded-full border border-gray-200'}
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
                                        ACTIONS_CARD.map((item, index) => (

                                            <Animated.View
                                                key={item.action}
                                                style={{ zIndex: 20, elevation: 101 }}
                                                entering={FadeInRight.duration(400).easing(Easing.in(Easing.elastic())).delay(index * 100)}
                                                exiting={FadeOutRight.duration(400).easing(Easing.in(Easing.elastic())).delay(index * 100)}
                                                className={'p-2'}
                                            >
                                                <Pressable onPress={index === 2 ? () => setShowConfirmModal(true) : () => { }}>

                                                    <SymbolView name={{ ios: item.icon.ios, android: item.icon.android }} tintColor={index === 2 ? globalStyle.color.alert : globalStyle.color.text} weight={'ultraLight'} size={18} className='p-4' />
                                                </Pressable>

                                            </Animated.View>
                                        ))
                                    }


                                </Animated.View>

                            ) : (
                                <Pressable className={'flex-row justify-end absolute right-4 top-0 z-50 gap-4 p-2 rounded-full'}
                                    onPress={() => setActiveScheduleId(schedule.item.id)}
                                >


                                    <SymbolView name={{ ios: 'point.3.connected.trianglepath.dotted', android: 'aspect_ratio' }} tintColor={globalStyle.color.text} weight={'light'} size={20} className='p-4' />
                                </Pressable>

                            )
                        }

                        <Text className='px-4 py-2'>{schedule.item.title}</Text>
                        <MyScheduleItems schedulesItem={schedule.item.scheduleItems} />
                    </GlassView>
                )}
                style={{ paddingBottom: 12, backgroundColor: 'tranparent' }}
                contentContainerClassName='justify-start item-center px-2'
                contentContainerStyle={{ marginTop: height * 0.2, paddingBottom: height * 0.1, backdropFilter: 'blur' }}
                showsVerticalScrollIndicator={false}



            />
            {
                showConfirmModal && (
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
                )
            }
        </View>

    )
}
