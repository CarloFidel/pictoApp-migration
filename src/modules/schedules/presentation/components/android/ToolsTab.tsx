import { CustomIcon } from "@/shared/components/ui/CustomIcon";
import { useModeGlobal } from "@/shared/global/modes.global";
import { useSelectedScheduleGlobal } from "@/shared/global/selectedSchedule.global";
import { globalStyle } from "@/styles/global.style";
import { StyleSheet, useWindowDimensions, View } from "react-native";

interface Props {
    top: number
}

export const ToolsTab = ({ top }: Props) => {

    const { width } = useWindowDimensions()
    const WIDTH_TOOL_BAR = width * 0.5
    const WIDTH_TOOL_BAR_ONE_ICON = width * 0.17

    const { schedule } = useSelectedScheduleGlobal()
    const { mode, setModeState } = useModeGlobal()

    return (
        <View
            style={[
                {
                    top: top,
                    width: schedule ? WIDTH_TOOL_BAR : WIDTH_TOOL_BAR_ONE_ICON,
                    justifyContent: schedule ? 'space-between' : 'center'
                },
                globalStyle.shadow.small,
                Style.toolBar
            ]}
        >
            {
                schedule && mode === 'startMode' && (
                    <CustomIcon
                        ios="play.fill"
                        android="play_arrow"
                        tintColor="white"
                    />
                )
            }
            <CustomIcon
                ios="plus"
                android="add"
                tintColor="white"
            />
            {
                schedule && mode === 'startMode' && (
                    <CustomIcon
                        ios="pencil"
                        android="edit"
                        tintColor="white"
                        onPress={() => setModeState('editMode')}
                    />
                )
            }
        </View>
    )
}

const Style = StyleSheet.create({
    toolBar: {
        backgroundColor: globalStyle.color.primary[500],
        borderColor: globalStyle.color.primary[600],
        borderWidth: 1,
        flexDirection: 'row',
        gap: 30,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 28,
        position: 'absolute',
        zIndex: 99,
    }
})
