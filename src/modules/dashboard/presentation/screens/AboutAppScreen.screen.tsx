import { BackButton } from '@/shared/components/ui'
import { CustomColorBgVariant } from '@/styles/components/CustomColorBgVariant'
import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { SymbolView } from 'expo-symbols'
import type { ComponentProps } from 'react'
import { ScrollView, StatusBar, Text, useWindowDimensions, View } from 'react-native'

type AppFeature = {
    id: string
    icon: ComponentProps<typeof SymbolView>['name']
    title: string
    description: string
}

const APP_FEATURES: AppFeature[] = [
    {
        id: 'communication',
        icon: { ios: 'text.bubble', android: 'chat_bubble_outline' },
        title: 'Apoyo visual',
        description: 'Representa objetos, acciones e ideas con imágenes sencillas.',
    },
    {
        id: 'routines',
        icon: { ios: 'calendar', android: 'calendar_month' },
        title: 'Rutinas más claras',
        description: 'Organiza las actividades del día con horarios visuales.',
    },
    {
        id: 'resources',
        icon: { ios: 'bookmark', android: 'bookmark_border' },
        title: 'Tus recursos guardados',
        description: 'Accede a tus fotos, horarios y artículos desde tu cuenta.',
    },
]

export default function AboutAppScreen() {
    const { height, width } = useWindowDimensions()

    return (
        <View className='flex-1'>
            <StatusBar barStyle='dark-content' />
            <CustomColorBgVariant />
            <BackButton onPress={() => router.back()} top={70} left={10} />

            <Text className='absolute top-5 mt-30 w-full text-center text-3xl font-hanken-light text-text'>
                Sobre esta app
            </Text>

            <ScrollView
                className='flex-1'
                contentContainerStyle={{
                    paddingTop: height * 0.22,
                    paddingHorizontal: width * 0.05,
                    paddingBottom: height * 0.1,
                    gap: 18,
                }}
                showsVerticalScrollIndicator={false}
            >
                <GlassView
                    glassEffectStyle='regular'
                    style={{
                        width: '100%',
                        borderRadius: 24,
                        borderColor: globalStyle.color.gray[55],
                        padding: 22,
                        alignItems: 'center',
                    }}
                >
                    <SymbolView
                        name={{ ios: 'heart.text.square', android: 'volunteer_activism' }}
                        tintColor={globalStyle.color.primary[600]}
                        size={42}
                    />
                    <Text className='mt-4 text-2xl font-hanken-medium text-text'>
                        PictoApp
                    </Text>
                    <Text className='mt-2 text-center text-base font-hanken-light leading-6 text-text'>
                        Una herramienta de apoyo visual para hacer más comprensibles la comunicación y las rutinas del día a día.
                    </Text>
                </GlassView>

                <Text className='px-1 text-xl font-hanken-medium text-text'>
                    ¿Qué puedes hacer?
                </Text>

                {APP_FEATURES.map((feature) => (
                    <GlassView
                        key={feature.id}
                        glassEffectStyle='regular'
                        style={{
                            width: '100%',
                            borderRadius: 20,
                            borderColor: globalStyle.color.gray[55],
                            padding: 18,
                        }}
                    >
                        <View className='flex-row items-start'>
                            <SymbolView
                                name={feature.icon}
                                tintColor={globalStyle.color.primary[600]}
                                size={24}
                            />
                            <View className='flex-1 pl-4'>
                                <Text className='text-lg font-hanken-medium text-text'>
                                    {feature.title}
                                </Text>
                                <Text className='mt-1 text-base font-hanken-light leading-6 text-text'>
                                    {feature.description}
                                </Text>
                            </View>
                        </View>
                    </GlassView>
                ))}
            </ScrollView>
        </View>
    )
}
