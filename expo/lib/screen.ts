import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";

/** Edge padding for a tab screen's scroll content: the iPhone tab bar insets content itself, Android and web do not. */
export function useTabPadding(): { top: number; bottom: number } {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  return { top: Platform.OS === "ios" ? 0 : insets.top, bottom: Platform.OS === "web" ? clearance : 0 };
}
