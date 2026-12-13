import { globalStyle } from "@/styles/global.style";
import { GlassView, isGlassEffectAPIAvailable } from "expo-glass-effect";
import { ActivityIndicator, Platform, StyleSheet, useWindowDimensions } from "react-native";
import Animated, { FadeInDown, FadeOutDown, createAnimatedComponent } from "react-native-reanimated";

export const CustomLoading = () => {
  const { width } = useWindowDimensions();

  if (Platform.OS === "ios" && isGlassEffectAPIAvailable()) {
    const AnimatedGlassView = createAnimatedComponent(GlassView);

    return (
      <AnimatedGlassView
        entering={FadeInDown.springify().duration(400)}
        exiting={FadeOutDown.springify().duration(100)}
        glassEffectStyle={'clear'}
        tintColor="rgba(245, 245, 245, 0.4)"
        style={styles.loadingView}

      >
        <ActivityIndicator size={"small"} color={globalStyle.color.primary[600]} />

      </AnimatedGlassView>
    )

  }

  return (

    <Animated.View
      entering={FadeInDown.springify().duration(400)}
      exiting={FadeOutDown.springify().duration(100)}
      style={[
        styles.loadingView,
        {
          width: width * 0.25,
          left: width * 0.375,
          top: "40%",
          zIndex: 11,
        },
      ]}
    >
      <ActivityIndicator size={"small"} color={globalStyle.color.primary[400]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  loadingView: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    paddingVertical: 40,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: globalStyle.color.gray['04'],
  },
})