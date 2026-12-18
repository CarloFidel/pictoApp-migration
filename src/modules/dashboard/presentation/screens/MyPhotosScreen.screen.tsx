import { MY_PHOTOS } from '@/constants/mock/myPhotos/myphoto.mock'
import { BlurComponent, ConfirmModal } from '@/shared/components/common'
import { BackButton } from '@/shared/components/ui'
import { CustomColorBgVariant } from '@/styles/components/CustomColorBgVariant'
import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { SymbolView } from 'expo-symbols'
import { ComponentProps, useState } from 'react'
import { FlatList, Image, Pressable, StatusBar, Text, useWindowDimensions, View } from 'react-native'
import Animated, { createAnimatedComponent, FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated'
import { ActionButton } from '../components/ActionButton'

export default function MyPhotosScreen() {
    const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null)
    const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false)


    const AnimatedGlassView = createAnimatedComponent(GlassView)
    const { height, width } = useWindowDimensions()

    const ACTIONS_PHOTO_CARD: ComponentProps<typeof ActionButton>['renderItems'] = [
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
    const handleActionsPress = (action: string) => {
        if (action === 'remove') setShowConfirmModal(true)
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

                >Fotos Guardados
                </Animated.Text>

            }

            <FlatList
                data={MY_PHOTOS}
                numColumns={2}
                keyExtractor={(item) => item.id}
                ItemSeparatorComponent={() => (<View className='h-6'></View>)}
                onScroll={() => setActiveScheduleId(null)}
                renderItem={({ item, index }) => (
                    <AnimatedGlassView
                        glassEffectStyle={'regular'}
                        isInteractive
                        style={{
                            borderRadius: 10,
                            paddingHorizontal: 10,
                            paddingVertical: 10,
                            borderColor: globalStyle.color.gray[55],
                            marginHorizontal: 10
                        
                            
                        }}

                        entering={FadeInUp.duration(400).delay(index * 150)}
                    >
                        {
                            activeScheduleId === item.id ? (
                                <ActionButton renderItems={ACTIONS_PHOTO_CARD} onPress={(action) => handleActionsPress(action)} position={'bottom'} />

                            ) : (
                                <Pressable className={'flex-row justify-end absolute right-2 bottom-0 z-50 gap-4 p-2 rounded-full'}
                                    onPress={() => setActiveScheduleId(item.id)}
                                >
                                    <SymbolView name={{ ios: 'point.3.connected.trianglepath.dotted', android: 'aspect_ratio' }} tintColor={globalStyle.color.text} weight={'light'} size={20} className='p-4' />
                                </Pressable>

                            )
                        }

                        <Image
                            source={{ uri: item.url }}
                            accessibilityLabel={item.word}
                            className="aspect-square w-40 rounded-l-lg shadow-black/35"
                        />
                        <Text className='pt-2 pl-2 '>{item.word}</Text>
                    </AnimatedGlassView>
                )}
                style={{ paddingBottom: 12, backgroundColor: 'tranparent' }}
                contentContainerClassName='justify-start items-center px-2'

                contentContainerStyle={{ marginTop: height * 0.22, paddingBottom: height * 0.1, backdropFilter: 'blur'}}
                showsVerticalScrollIndicator={false}



            />
            {
                showConfirmModal && (
                    <>
                        <BlurComponent />
                        <ConfirmModal
                            onPressOne={() => { }}
                            onPressTwo={() => setShowConfirmModal(false)}
                            text='Está seguro que desea eliminar esta photo?'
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
