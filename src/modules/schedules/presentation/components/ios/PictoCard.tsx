import { useModeGlobal } from '@/shared/global/modes.global';
import { Button, Host } from '@expo/ui/swift-ui';
import { buttonBorderShape, buttonStyle, controlSize, font, labelStyle, tint } from '@expo/ui/swift-ui/modifiers';
import { BlurView } from 'expo-blur';
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';
import { Image, Platform, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { createAnimatedComponent, FadeInDown, FadeInLeft, ZoomIn } from 'react-native-reanimated';

const AnimatedGlassView = createAnimatedComponent(GlassView)
const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()


interface Props {
    index?: number
    url: string
    word: string
}

export default function PictoCard({ index = 1, url, word }: Props) {

    const { width, height } = useWindowDimensions()
    const mode = useModeGlobal((state) => state.mode)


    const image = (
        <Image
            source={{ uri: url }}
            accessibilityLabel={word}
            className="aspect-square w-45 rounded-3xl shadow-black/35 shadow-md will-change-variable"
        />
    )
    return (

        <View
            className='flex-row w-full justify-center items-center px-8 bg-red-500'
            style={{
            }}

        >
            {
                mode === 'editMode' && (
                    <Animated.View
                        entering={FadeInLeft.springify().duration(1200)}
                        exiting={FadeInLeft.springify().duration(400)}
                    >
                        <Host matchContents style={{}}>
                            <Button
                                label="Favorite"
                                systemImage="line.3.horizontal.decrease"
                                modifiers={[
                                    buttonStyle('glass'),
                                    controlSize('extraLarge'),
                                    labelStyle('iconOnly'),
                                    buttonBorderShape('circle'),
                                    font({ weight: 'light', size: 22 }),

                                    tint('black')
                                ]}
                                onPress={() => alert('Favorited')}

                            />
                        </Host>
                    </Animated.View>


                )
            }

            <AnimatedGlassView
                glassEffectStyle='regular'
                isInteractive
                style={styles.scheduleCard}
                entering={ZoomIn.delay(index * 80).springify().damping(12).stiffness(120).mass(0.8)}
            >
                {image}
                <Animated.View
                    className='absolute top-44 text-sm font-hanken-light bg-white/40 rounded-2xl text-text py-2.5 px-2'
                    entering={FadeInDown.springify().delay(400).duration(1700)}
                >
                    <BlurView
                        intensity={50}
                        tint="extraLight"
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            borderRadius: 10,
                        }}
                    />

                    <Text>{word}</Text>
                </Animated.View>
            </AnimatedGlassView>

            {
                mode === 'editMode' && (
                    <Animated.View
                        entering={FadeInLeft.springify().duration(1200)}
                        exiting={FadeInLeft.springify().duration(400)}

                    >

                        <Host matchContents style={{}}>
                            <Button
                                label="Favorite"
                                systemImage="trash"
                                modifiers={[
                                    buttonStyle('glass'),
                                    controlSize('large'),
                                    labelStyle('iconOnly'),
                                    font({ weight: 'light' }),
                                    buttonBorderShape('circle'),
                                ]}
                                onPress={() => alert('Favorited')}
                            />
                        </Host>
                    </Animated.View>



                )
            }
        </View>
    )
}

const styles = StyleSheet.create({
    scheduleCard: {
        borderColor: 'white',
        borderRadius: 30,
        padding: 6,
        elevation: 5,
        backgroundColor: 'white',
        alignItems: 'center'
    },
})

