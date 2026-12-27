import { Platform } from "react-native";
import { ToolsTab as AndroidToolsTab } from "./android/ToolsTab";
import { ToolsTab as IosToolsTab } from "./ios/ToolsTab";

interface Props {
    top: number
}

export const ToolsTab = (props: Props) => {
    if (Platform.OS === 'android') return <AndroidToolsTab {...props} />

    return <IosToolsTab {...props} />
}
