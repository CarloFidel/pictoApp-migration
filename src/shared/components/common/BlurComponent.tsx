import { BlurView } from "expo-blur";
import { Pressable, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

interface Props {
  onTap?: () => void;
  outDelay?: number;
  children?: React.ReactNode;
  blurTarget?: React.RefObject<React.ComponentRef<typeof View> | null>;
}
export const BlurComponent = ({ onTap, children, blurTarget, outDelay }: Props) => {
  return (
    <Pressable
      onPress={onTap}
      style={{
        flex: 1,
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10,
        elevation: 100,
      }}
    >
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
        entering={FadeIn.springify().duration(400)}
        exiting={FadeOut.springify().duration(outDelay ?? 400)}
      >
        {children}
        <BlurView
          intensity={35}
          tint="systemMaterialDark"
          blurTarget={blurTarget}
          blurMethod={blurTarget ? "dimezisBlurView" : "none"}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
        {children}
      </Animated.View>
    </Pressable>
  );
};

