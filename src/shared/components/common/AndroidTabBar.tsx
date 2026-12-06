import { useTabBarAnimation } from "@/shared/animation/tabBar/useTabBar";
import { modeGlobal } from "@/shared/global/modes.global";
import { globalStyle } from "@/styles/global.style";
import { BlurView } from "expo-blur";
import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Text, useWindowDimensions, View } from "react-native";
import Animated from "react-native-reanimated";




export type ItemSelected = "profile" | "schedule" | "articles";

export const AndroidTabBar = () => {
    const [selectedItem, setSelectedItem] =useState<ItemSelected>("profile");

    const { width, height } = useWindowDimensions();
    const { mode } = modeGlobal();

    const { movementStyle } = useTabBarAnimation({
        itemSelected: selectedItem
    });


    const handleItemSelected = (item: ItemSelected) => {
        setSelectedItem(item);
    }

    return (
        <>
            <Tabs>
                <TabSlot />
                <TabList
                    style={[
                        {
                            opacity: mode === 'playMode' || mode === 'editMode' ? 0 : 0.75,
                            width: width * 0.8,
                            justifyContent: "space-evenly",
                            alignItems: "center",
                            gap: width * 0.04,
                            height: height * 0.09,
                            position: "absolute",
                            bottom: height * 0.053,
                            left: width * 0.105,
                            borderRadius: 20,
                            zIndex: 10,
                            backgroundColor: "rgba(255,255,255,0.45)",
                        },
                    ]}
                >
                    <TabTrigger
                        name="profile"
                        href="/dashboard"
                        style={globalStyle.shadow.xlarge}
                        onPress={() => handleItemSelected('profile')}
                    >
                        <View className="gap-2 p-2 px-4 items-center ">
                            <SymbolView name={{ ios: "person", android: "person" }} size={20} tintColor="black" />
                            <Text className="text-sm">Profile</Text>
                        </View>
                    </TabTrigger>
                    <TabTrigger
                        name="schedule"
                        href="/(innerapp)/(schedule)"
                        style={globalStyle.shadow.xlarge}
                        onPress={() => handleItemSelected('schedule')}
                    >
                        <View className="gap-2 p-2 px-4 items-center ">
                            <SymbolView name={{ ios: "calendar", android: "event" }} size={20} tintColor="black" />
                            <Text className="text-sm">Schedule</Text>
                        </View>
                    </TabTrigger>
                    <TabTrigger
                        name="articles"
                        href="/(innerapp)/(article)"
                        style={globalStyle.shadow.xlarge}
                        onPress={() => handleItemSelected('articles')}
                    >
                        <View className="gap-2 p-2 px-4 items-center ">
                            <SymbolView name={{ ios: "book", android: "book" }} size={20} tintColor="black" />
                            <Text className="text-sm">Articles</Text>
                        </View>
                    </TabTrigger>
                </TabList>
            </Tabs>
            <View
                style={[
                    {
                        position: "absolute",
                        bottom: height * 0.047,
                        left: width * 0.092,
                        width: width * 0.825,
                        height: height * 0.101,
                        borderWidth: 1,
                        borderColor: globalStyle.color.gray[16],
                        borderRadius: 25,
                        backgroundColor: "rgba(255,255,255,0.6)",
                        opacity: mode === "playMode" || mode === "editMode" ? 0 : 1,
                    },
                    globalStyle.shadow.xlarge,
                ]}
            ></View>
            <Animated.View
                style={[
                    {
                        position: "absolute",
                        bottom: height * 0.06,
                        width: width * 0.18,
                        height: height * 0.075,
                        opacity: mode === "playMode" || mode === "editMode" ? 0 : 0.2,
                    },
                    globalStyle.shadow.xlarge,
                    movementStyle,
                ]}
                className="bg-primary-500 z-20 rounded-3xl"
            />
            <View
                style={{
                    position: "absolute",
                    bottom: height * 0.053,
                    left: width * 0.105,
                    width: width * 0.8,
                    height: height * 0.09,
                    borderRadius: 20,
                    overflow: "hidden",
                    opacity: mode === "playMode" || mode === "editMode" ? 0 : 1,
                }}
            >
                <BlurView
                    intensity={20}
                    tint="light"
                    style={{
                        flex: 1,
                    }}
                />
            </View>
        </>
    )
}

