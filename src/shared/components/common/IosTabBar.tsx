import { globalStyle } from "@/styles/global.style";
import { NativeTabs } from "expo-router/native-tabs";

export const IosTabBar = () => {
  return (
            <NativeTabs iconColor={globalStyle.color.primary[600]}>
                <NativeTabs.Trigger name="(article)">
                    <NativeTabs.Trigger.Icon sf="book" md="article" />
                    <NativeTabs.Trigger.Label>Article</NativeTabs.Trigger.Label>
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="(schedule)">
                    <NativeTabs.Trigger.Icon sf="square.grid.2x2.fill" md="schedule" />
                    <NativeTabs.Trigger.Label>Schedule</NativeTabs.Trigger.Label>
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="(dashboard)">
                    <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="person.fill" md="home" />
                </NativeTabs.Trigger>
            </NativeTabs>
  )
}

