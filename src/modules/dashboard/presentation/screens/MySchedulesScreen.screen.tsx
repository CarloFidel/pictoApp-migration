import { MY_SCHEDULES_MOCK_RESPONSE } from '@/constants/mock/mySchedules/mySchedules.mock'
import { CustomColorBg } from '@/shared/components/common'
import { BackButton } from '@/shared/components/ui'
import { globalStyle } from '@/styles/global.style'
import { BlurTargetView, BlurView } from 'expo-blur'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols'
import { Animated, FlatList, StatusBar, Text, useWindowDimensions, View } from 'react-native'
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

            <BlurTargetView className='flex-1'>
                <StatusBar barStyle="dark-content" />
                <CustomColorBg />
                <BackButton onPress={() => router.back()} top={70} left={10} />
                <Text
                    className="absolute top-5 right-0 text-4xl mt-30 mb-5 font-hanken-light text-text text-center w-full"

                >Horarios Guardados
                </Text>

                <FlatList
                    data={MY_SCHEDULES}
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
                            <Animated.View className={'flex-row justify-end absolute right-4 top-2 z-50 gap-4 p-2 py-4 rounded-full border border-gray-300'}>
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
                                    ACTIONS_CARD.map((item) => (
                                        <View key={item.action} style={{ zIndex: 20, elevation: 101 }}>
                                            <SymbolView name={{ ios: item.icon.ios, android: item.icon.android }} tintColor={globalStyle.color.text} weight={'ultraLight'} size={18} className='p-4' />
                                        </View>
                                    ))
                                }


                            </Animated.View>
                            <Text className='px-4 py-2'>{schedule.item.title}</Text>
                            <MyScheduleItems schedulesItem={schedule.item.scheduleItems} />
                        </GlassView>
                    )}
                    style={{ paddingBottom: 12 }}
                    contentContainerClassName='justify-start item-center px-2'
                    contentContainerStyle={{ paddingTop: height * 0.22, paddingBottom: height * 0.1 }}
                    showsVerticalScrollIndicator={false}



                />
            </BlurTargetView>
        </View>

    )
}
