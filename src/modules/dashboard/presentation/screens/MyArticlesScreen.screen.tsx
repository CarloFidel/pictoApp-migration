
import { MY_ARTICLES } from '@/constants/mock/myArticles/myArticles.mock'
import { BlurComponent, ConfirmModal } from '@/shared/components/common'
import { BackButton } from '@/shared/components/ui'
import { CustomColorBgVariant } from '@/styles/components/CustomColorBgVariant'
import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { SymbolView } from 'expo-symbols'
import type { ComponentProps } from 'react'
import { useState } from 'react'
import { FlatList, Image, Pressable, StatusBar, Text, useWindowDimensions, View } from 'react-native'
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated'
import { ActionButton } from '../components/ActionButton'

export default function MyArticlesScreenScreen() {
    const [activeArticleId, setActiveArticleId] = useState<string | null>(null)
    const [showConfirmModal, setShowConfirmModal] = useState(false)
    const [articles, setArticles] = useState(MY_ARTICLES)
    const AnimatedGlassView = Animated.createAnimatedComponent(GlassView)
    const { height, width } = useWindowDimensions()

    const ACTIONS_ARTICLE_CARD: ComponentProps<typeof ActionButton>['renderItems'] = [
        {
            action: 'play',
            icon: { ios: 'play.fill', android: 'play_circle_filled' }
        },
        {
            action: 'remove',
            icon: { ios: 'trash.fill', android: 'remove_circle' }
        },
    ]

    const handleActionsPress = (action: string) => {
        if (action === 'remove') setShowConfirmModal(true)
    }

    const removeActiveArticle = () => {
        if (!activeArticleId) return
        setArticles((currentArticles) =>
            currentArticles.filter((article) => article.id !== activeArticleId)
        )
        setActiveArticleId(null)
        setShowConfirmModal(false)
    }

    return (
        <View className='flex-1 justify-center'>
            <StatusBar barStyle="dark-content" />
            <CustomColorBgVariant />
            <BackButton onPress={() => router.back()} top={70} left={10} />

            <Animated.Text
                className="absolute top-5 right-0 text-4xl mt-30 mb-5 font-hanken-light text-text text-center w-full"
                entering={FadeIn.duration(300).delay(200)}
                exiting={FadeOut.duration(100)}
            >
                Artículos Guardados
            </Animated.Text>

            <FlatList
                data={articles}
                keyExtractor={(item) => item.id}
                ItemSeparatorComponent={() => <View className='h-5' />}
                onScroll={() => setActiveArticleId(null)}
                renderItem={({ item, index }) => (
                    <AnimatedGlassView
                        className='w-full '
                        glassEffectStyle='regular'
                        isInteractive
                        style={{
                            borderRadius: 24,
                            borderColor: globalStyle.color.gray[55],
                            width: width * 0.94,
                            padding: 10
                        }}
                        entering={FadeInUp.duration(400).delay(index * 120)}
                    >
                        {activeArticleId === item.id ? (
                            <ActionButton
                                renderItems={ACTIONS_ARTICLE_CARD}
                                onPress={handleActionsPress}
                                position='bottom'
                            />
                        ) : (
                            <Pressable
                                className='flex-row justify-end absolute right-3 bottom-1 z-50 gap-4 p-2 rounded-full'
                                onPress={() => setActiveArticleId(item.id)}
                            >
                                <SymbolView
                                    name={{ ios: 'point.3.connected.trianglepath.dotted', android: 'aspect_ratio' }}
                                    tintColor={globalStyle.color.text}
                                    weight='light'
                                    size={20}
                                    className='p-4'
                                />
                            </Pressable>
                        )}

                        <View className='flex-row items-start pr-12'>
                            <Image
                                source={{ uri: item.imageUrl }}
                                accessibilityLabel={item.title}
                                className='w-24 h-24 rounded-2xl'
                            />
                            <View className='flex-1 pl-4'>
                                <Text className='text-lg font-hanken-medium text-text'>{item.title}</Text>
                                {item.subtitle ? (
                                    <Text
                                        className='mt-1 text-sm font-hanken-light text-text opacity-70'
                                        numberOfLines={3}
                                    >
                                        {item.subtitle}
                                    </Text>
                                ) : null}
                                <View className='mt-2 flex-row items-center'>
                                    <SymbolView
                                        name={{ ios: 'clock', android: 'schedule' }}
                                        tintColor={globalStyle.color.text}
                                        weight='light'
                                        size={16}
                                    />
                                    <Text className='ml-1 text-xs font-hanken-light text-text opacity-70'>
                                        {item.readingTime.toString()} min
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </AnimatedGlassView>
                )}
                contentContainerClassName='justify-start items-center px-4'
                contentContainerStyle={{ marginTop: height * 0.22, paddingBottom: height * 0.1 }}
                showsVerticalScrollIndicator={false}
            />

            {showConfirmModal && (
                <>
                    <BlurComponent />
                    <ConfirmModal
                        onPressOne={removeActiveArticle}
                        onPressTwo={() => setShowConfirmModal(false)}
                        text='Está seguro que desea eliminar este artículo?'
                        titleOne='Eliminar'
                        variantOne='alert'
                        titleTwo='Cancelar'
                        effect='regular'
                        visible
                    />
                </>
            )}
        </View>
    )
}
