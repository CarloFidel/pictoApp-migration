import { CustomIcon } from "@/shared/components/ui/CustomIcon";
import { useModeGlobal } from "@/shared/global/modes.global";
import { useSelectedScheduleGlobal } from "@/shared/global/selectedSchedule.global";
import { globalStyle } from "@/styles/global.style";
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect";
import { Platform, StyleSheet, useWindowDimensions } from "react-native";
import { createAnimatedComponent } from "react-native-reanimated";

const AnimatedGlassView = createAnimatedComponent(GlassView)
const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()


interface Props {
    top: number
}

export const ToolsTab = ({ top }: Props) => {

    const { width, height } = useWindowDimensions()
    
    const WIDTH_TOOL_BAR = width * 0.5
    const WIDTH_TOOL_BAR_ONE_ICON = width * 0.17

    const { schedule } = useSelectedScheduleGlobal()
    const { mode, setModeState } = useModeGlobal()


    return (

        glassEffectAvailable && (

            <AnimatedGlassView
                glassEffectStyle={'clear'}
                tintColor={globalStyle.color.primary[500]}
                isInteractive

                style={[{
                    top: top,
                    //left: width * LEFT_TOOL_BAR,
                    width: schedule ? WIDTH_TOOL_BAR : WIDTH_TOOL_BAR_ONE_ICON,
                    justifyContent: schedule ? 'space-between' : 'center'

                },
                globalStyle.shadow.small,
                Style.glassTab
                ]}
            >
                {
                    schedule && mode === 'startMode' && (
                        <CustomIcon
                            ios="play.fill"
                            android="play_arrow"
                            weight={'thin'}
                            tintColor={globalStyle.color.gray['04']}
                        />

                    )
                }
                <CustomIcon
                    ios="plus"
                    android="play_arrow"
                    weight={'medium'}
                    tintColor={globalStyle.color.gray['04']}
                    

                />
                {
                    schedule && mode === 'startMode' && (
                        <CustomIcon
                            ios="pencil"
                            android="play_arrow"
                            weight={'thin'}
                            tintColor={globalStyle.color.gray['04']}
                            onPress={() => setModeState('editMode')}
                        />
                    )
                }
            </AnimatedGlassView>
        )
    )
}

const Style = StyleSheet.create({
    glassTab: {
        //backgroundColor: globalStyle.color.primary[700],
        borderColor: globalStyle.color.primary[600],
        borderWidth: 1,
        flexDirection: 'row',
        gap: 30,
        paddingVertical: 20,
        paddingHorizontal: 24,
        borderRadius: 28,
        position: 'absolute',
        zIndex: 99,


    }
})