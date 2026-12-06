import { AndroidTabBar, IosTabBar } from "@/shared/components/common";
import { Platform } from "expo";

export default function innerLayout() {

    if (Platform.OS === "ios") return <IosTabBar />

    return <AndroidTabBar />

}