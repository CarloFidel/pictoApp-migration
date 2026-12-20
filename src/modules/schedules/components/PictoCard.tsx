import { BlurView } from 'expo-blur'
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect'
import { Image, Platform, StyleSheet, Text, View } from 'react-native'
import Animated, { createAnimatedComponent, FadeInDown, ZoomIn } from 'react-native-reanimated'

const AnimatedGlassView = createAnimatedComponent(GlassView)
const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()

interface Props {
    index?: number
    url: string
    word: string
}

export default function PictoCard({ index = 1, url, word }: Props) {
    const entering = ZoomIn.delay(index * 80).springify().damping(12).stiffness(120).mass(0.8)
    const image = (
        <Image
            source={{ uri: url }}
            accessibilityLabel={word}
            className="aspect-square w-45 rounded-3xl shadow-black/35 shadow-md will-change-variable"
        />
    )
    return (

        <View className='items-center'>
            {glassEffectAvailable ? (
                <AnimatedGlassView
                    glassEffectStyle='regular'
                    isInteractive
                    style={styles.scheduleCard}
                    entering={entering}
                >
                    {image}
                </AnimatedGlassView>
            ) : (
                <Animated.View
                    style={styles.scheduleCard}
                    entering={entering}
                >
                    {image}
                </Animated.View>
            )}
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
        </View>
    )
}

const styles = StyleSheet.create({
    scheduleCard: {
        borderColor: 'white',
        borderRadius: 30,
        padding: 6,
        elevation: 5,
        backgroundColor: 'white'
    },
})

