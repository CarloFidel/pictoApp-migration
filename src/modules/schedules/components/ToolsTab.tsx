import { CustomIcon } from "@/shared/components/ui/CustomIcon";
import { globalStyle } from "@/styles/global.style";
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect";
import { Platform, StyleSheet, useWindowDimensions } from "react-native";
import { createAnimatedComponent } from "react-native-reanimated";

const AnimatedGlassView = createAnimatedComponent(GlassView)
const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()


export default function ToolsTab() {

    const { width, height } = useWindowDimensions()

    return (

        glassEffectAvailable && (

            <AnimatedGlassView
                style={[{
                    marginTop: height * 0.1
                },
                globalStyle.shadow.medium,
                Style.glassTab
                ]}
            >
                <CustomIcon ios="play" android="play_arrow"/>
                <CustomIcon ios="play" android="play_arrow"/>
                <CustomIcon ios="play" android="play_arrow"/>

            </AnimatedGlassView>
        )
    )
}

const Style = StyleSheet.create({
    glassTab: {
        backgroundColor: globalStyle.color.primary[500],
        borderColor: globalStyle.color.primary[600],
        borderWidth: 1,
        flexDirection: 'row',
        gap: 20,
        padding: 8,
        borderRadius: 10

    }
})