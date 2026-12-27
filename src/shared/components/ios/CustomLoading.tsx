import { globalStyle } from "@/styles/global.style";
import { GlassView } from "expo-glass-effect";
import { ActivityIndicator, StyleSheet } from "react-native";
import { createAnimatedComponent, FadeInDown, FadeOutDown } from "react-native-reanimated";

const AnimatedGlassView = createAnimatedComponent(GlassView);

export const CustomLoading = () => {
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
});
