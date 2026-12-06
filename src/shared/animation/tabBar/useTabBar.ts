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
  const leftValue = useSharedValue(width * 0.14);

  useEffect(() => {
    if (itemSelected === "schedule") {
      leftValue.value = withSpring(width * 0.397, { duration: 400 });
    } else if (itemSelected === "articles") {
      leftValue.value = withSpring(width * 0.67, { duration: 400 });
    } else {
      leftValue.value = withSpring(width * 0.142, { duration: 400 });
    }
  }, [itemSelected, width, leftValue]);

  const movementStyle = useAnimatedStyle(() => ({
    left: leftValue.value,
  }));

  return { movementStyle };
};
