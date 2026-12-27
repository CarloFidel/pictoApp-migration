import { isGlassEffectAPIAvailable } from "expo-glass-effect";
import { Platform } from "react-native";
import { CustomLoading as AndroidLoading } from "../android/CustomLoading";
import { CustomLoading as IosLoading } from "../ios/CustomLoading";

export const CustomLoading = () => {
  if (Platform.OS === "ios" && isGlassEffectAPIAvailable()) return <IosLoading />;

  return <AndroidLoading />;
};
