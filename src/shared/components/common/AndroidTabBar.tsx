import { useTabBarAnimation } from "@/shared/animation/tabBar/useTabBar";
import { useModeGlobal } from "@/shared/global/modes.global";
import { globalStyle } from "@/styles/global.style";
import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";
import { BlurTargetView, BlurView } from "expo-blur";
import { SymbolView } from "expo-symbols";
import { ComponentRef, useRef, useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated from "react-native-reanimated";




export type ItemSelected = "profile" | "schedule" | "articles";

export const AndroidTabBar = () => {
    const [selectedItem, setSelectedItem] = useState<ItemSelected>("profile");

    const { width, height } = useWindowDimensions();
    const blurTargetRef = useRef<ComponentRef<typeof View>>(null);
    const { mode } = useModeGlobal();

    const { movementStyle } = useTabBarAnimation({
        itemSelected: selectedItem
    });


    const handleItemSelected = (item: ItemSelected) => {
        setSelectedItem(item);
    }

    return (
        <>
            <Tabs>
                <BlurTargetView ref={blurTargetRef} style={{ flex: 1 }}>
                    <TabSlot />
                </BlurTargetView>

                <View
                    style={[
                        {
                            position: "absolute",
                            bottom: height * 0.048,
                            left: width * 0.1575,
                            width: width * 0.685,
                            height: height * 0.08,
                            borderWidth: 1,
                            borderColor: globalStyle.color.gray[16],
                            borderRadius: 25,
                            overflow: "hidden",
                            backgroundColor: "rgba(255,255,255,0.3)",
                            opacity: mode === "playMode" || mode === "editMode" ? 0 : 1,
                        },
                        globalStyle.shadow.medium,
                    ]}
                >
                    <BlurView
                        intensity={40}
                        tint="light"
                        blurTarget={blurTargetRef}
                        blurMethod="dimezisBlurViewSdk31Plus"
                        style={StyleSheet.absoluteFill}
                    />
                </View>
                <TabList
                    style={[
                        {
                            opacity: mode === 'playMode' || mode === 'editMode' ? 0 : 0.75,
                            width: width * 0.66,
                            justifyContent: "center",
                            alignItems: "center",
                            height: height * 0.07,
                            position: "absolute",
                            bottom: height * 0.053,
                            left: width * 0.17,
                            borderRadius: 20,
                            zIndex: 10,
                            backgroundColor: "transparent",
                        },
                    ]}
                >
                    <TabTrigger
                        name="articles"
                        href="/(innerapp)/(article)"
                        style={{ width: width * 0.22, alignItems: "center" }}
                        onPress={() => handleItemSelected('articles')}
                    >
                        <View className="gap-0.5 items-center">
                            <SymbolView name={{ ios: "book", android: "book" }} size={23} tintColor="black" />
                            <Text className="text-xs">Articles</Text>
                        </View>
                    </TabTrigger>

                    <TabTrigger
                        name="schedule"
                        href="/(innerapp)/(schedule)"
                        style={{ width: width * 0.22, alignItems: "center" }}
                        onPress={() => handleItemSelected('schedule')}
                    >
                        <View className="gap-0.5 items-center">
                            <SymbolView name={{ ios: "calendar", android: "event" }} size={23} tintColor="black" />
                            <Text className="text-xs">Schedule</Text>
                        </View>
                    </TabTrigger>

                    <TabTrigger
                        name="profile"
                        href="/dashboard"
                        style={{ width: width * 0.22, alignItems: "center" }}
                        onPress={() => handleItemSelected('profile')}
                    >
                        <View className="gap-0.5 items-center">
                            <SymbolView name={{ ios: "person", android: "person" }} size={23} tintColor="black" />
                            <Text className="text-xs">Profile</Text>
                        </View>
                    </TabTrigger>
                </TabList>
            </Tabs>

            <Animated.View
                style={[
                    {
                        position: "absolute",
                        bottom: height * 0.059,
                        width: width * 0.15,
                        height: height * 0.058,
                        opacity: mode === "playMode" || mode === "editMode" ? 0 : 0.2,
                        zIndex: 20,
                    },
                    globalStyle.shadow.large,
                    movementStyle,
                ]}
                className="bg-primary-500 z-20 rounded-3xl"
            />
        </>
    )
}

