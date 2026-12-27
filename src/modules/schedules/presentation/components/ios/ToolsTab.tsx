import { CustomIcon } from "@/shared/components/ui/CustomIcon";
import { useModeGlobal } from "@/shared/global/modes.global";
import { useSelectedScheduleGlobal } from "@/shared/global/selectedSchedule.global";
import { globalStyle } from "@/styles/global.style";
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect";
import { SymbolView } from "expo-symbols";
import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";
import { createAnimatedComponent, useAnimatedStyle, withSpring } from "react-native-reanimated";

const AnimatedGlassView = createAnimatedComponent(GlassView)
const glassEffectAvailable = Platform.OS === 'ios' && isLiquidGlassAvailable() && isGlassEffectAPIAvailable()

const TAB_HEIGHT = 66
const EDGE_MARGIN = 20


interface Props {
    top: number
}

export const ToolsTab = ({ top }: Props) => {

    const { width, height } = useWindowDimensions()
    
    const WIDTH_TOOL_BAR = width * 0.5
    const WIDTH_TOOL_BAR_ONE_ICON = width * 0.17

    const { schedule } = useSelectedScheduleGlobal()
    const tabWidth = schedule ? WIDTH_TOOL_BAR : WIDTH_TOOL_BAR_ONE_ICON
    const { mode, setModeState } = useModeGlobal()

    const isEditMode = mode === 'editMode'
    // Desplazamiento desde el centro hasta el borde izquierdo en modo edición
    const offsetX = isEditMode ? EDGE_MARGIN - (width - TAB_HEIGHT) / 2 : 0

    // En modo edición la barra se encoge hasta ser un círculo
    const tabStyle = useAnimatedStyle(() => ({
        width: withSpring(isEditMode ? TAB_HEIGHT : tabWidth),
        borderRadius: withSpring(isEditMode ? TAB_HEIGHT / 2 : 28),
        paddingHorizontal: withSpring(isEditMode ? 0 : 24),
        transform: [{ translateX: withSpring(offsetX) }],
    }), [isEditMode, tabWidth, offsetX])



    return (

        glassEffectAvailable && (

            <View
                pointerEvents="box-none"
                style={[Style.container, { top, width }]}
            >
                <AnimatedGlassView
                    glassEffectStyle={'clear'}
                    tintColor={globalStyle.color.primary[500]}
                    isInteractive

                    style={[
                        globalStyle.shadow.small,
                        Style.glassTab,
                        { justifyContent: schedule && !isEditMode ? 'space-between' : 'center' },
                        tabStyle
                    ]}
                >
                    {isEditMode ? (
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="Salir del modo edición"
                            style={Style.closeButton}
                            onPress={() => setModeState('startMode')}
                        >
                            <SymbolView
                                name={{ ios: 'xmark', android: 'close' }}
                                weight={'medium'}
                                tintColor={globalStyle.color.gray['04']}
                            />
                        </Pressable>
                    ) : (
                        <>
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
                        </>
                    )}
                </AnimatedGlassView>
            </View>
        )
    )
}

const Style = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 0,
        zIndex: 99,
        alignItems: 'center',
    },
    glassTab: {
        //backgroundColor: globalStyle.color.primary[700],
        borderColor: globalStyle.color.primary[600],
        borderWidth: 1,
        flexDirection: 'row',
        gap: 30,
        height: TAB_HEIGHT,
        alignItems: 'center',
    },
    closeButton: {
        width: TAB_HEIGHT,
        height: TAB_HEIGHT,
        alignItems: 'center',
        justifyContent: 'center',
    },
})