import { BackButton } from '@/shared/components/ui'
import { CustomColorBgVariant } from '@/styles/components/CustomColorBgVariant'
import { globalStyle } from '@/styles/global.style'
import { GlassView } from 'expo-glass-effect'
import { router } from 'expo-router'
import { SymbolView } from 'expo-symbols'
import { useState } from 'react'
import { FlatList, Pressable, StatusBar, Text, useWindowDimensions, View } from 'react-native'

const FAQ_ITEMS = [
    {
        id: 'pictogram',
        question: '¿Qué es un pictograma?',
        answer: 'Es una imagen sencilla que representa visualmente un objeto, una acción o una idea.',
    },
    {
        id: 'visual-schedule',
        question: '¿Qué es un horario visual?',
        answer: 'Es una herramienta que organiza las actividades del día utilizando pictogramas para mostrar qué toca hacer.',
    },
    {
        id: 'benefits',
        question: '¿Para qué sirven los horarios visuales?',
        answer: 'Ayudan a comprender y anticipar las rutinas diarias de una forma clara y visual.',
    },
    {
        id: 'saved-content',
        question: '¿Dónde encuentro mis elementos guardados?',
        answer: 'Desde el panel de cuenta puedes abrir Mis fotos, Horarios guardados y Mis artículos.',
    },
    {
        id: 'profile',
        question: '¿Cómo cambio mi información personal?',
        answer: 'Abre Información personal desde el panel de cuenta. Desde allí puedes actualizar tu nombre y apellido.',
    },
]

export default function FaqsScreen() {
    const [expandedItemId, setExpandedItemId] = useState<string | null>(null)
    const { height, width } = useWindowDimensions()

    return (
        <View className='flex-1'>
            <StatusBar barStyle='dark-content' />
            <CustomColorBgVariant />
            <BackButton onPress={() => router.back()} top={70} left={10} />

            <Text className='absolute top-5 mt-30 w-full text-center text-3xl font-hanken-light text-text'>
                Preguntas frecuentes
            </Text>

            <FlatList
                className='flex-1'
                data={FAQ_ITEMS}
                keyExtractor={(item) => item.id}
                ItemSeparatorComponent={() => <View className='h-4' />}
                contentContainerStyle={{
                    paddingTop: height * 0.22,
                    paddingHorizontal: width * 0.05,
                    paddingBottom: height * 0.1,
                }}
                renderItem={({ item }) => {
                    const isExpanded = expandedItemId === item.id

                    return (
                        <GlassView
                            glassEffectStyle='regular'
                            style={{
                                width: '100%',
                                borderRadius: 20,
                                borderColor: globalStyle.color.gray[55],
                                overflow: 'hidden',
                            }}
                        >
                            <Pressable
                                accessibilityRole='button'
                                accessibilityState={{ expanded: isExpanded }}
                                onPress={() => setExpandedItemId(isExpanded ? null : item.id)}
                                className='flex-row items-center justify-between px-5 py-4'
                            >
                                <Text className='flex-1 pr-4 text-lg font-hanken-medium text-text'>
                                    {item.question}
                                </Text>
                                <SymbolView
                                    name={{
                                        ios: isExpanded ? 'chevron.up' : 'chevron.down',
                                        android: isExpanded ? 'expand_less' : 'expand_more',
                                    }}
                                    tintColor={globalStyle.color.text}
                                    size={18}
                                />
                            </Pressable>
                            {isExpanded && (
                                <Text className='px-5 pb-5 text-base font-hanken-light leading-6 text-text'>
                                    {item.answer}
                                </Text>
                            )}
                        </GlassView>
                    )
                }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}
