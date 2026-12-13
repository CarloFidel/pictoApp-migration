import { AndroidTabBar, IosTabBar } from "@/shared/components/common";
import { Platform } from "react-native";

export default function innerLayout() {

   if (Platform.OS === "ios") return <IosTabBar />

    return <AndroidTabBar />

}