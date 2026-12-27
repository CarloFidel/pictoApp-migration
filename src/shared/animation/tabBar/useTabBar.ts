import { ItemSelected } from "@/shared/components/common/AndroidTabBar";
import { useEffect } from "react";
import { useWindowDimensions } from "react-native";
import {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface Props {
  itemSelected: ItemSelected;
}


export const useTabBarAnimation = ({ itemSelected }: Props ) => {
  const { width } = useWindowDimensions();
  const leftValue = useSharedValue(width * 0.205);

  useEffect(() => {
    if (itemSelected === "schedule") {
      leftValue.value = withSpring(width * 0.425, { duration: 400 });
    } else if (itemSelected === "profile") {
      leftValue.value = withSpring(width * 0.645, { duration: 400 });
    } else {
      leftValue.value = withSpring(width * 0.205, { duration: 400 });
    }
  }, [itemSelected, width, leftValue]);

  const movementStyle = useAnimatedStyle(() => ({
    left: leftValue.value,
  }));

  return { movementStyle };
};
