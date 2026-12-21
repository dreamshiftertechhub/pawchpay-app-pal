import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f7f9f8",
    foreground: "#07110f",
    card: "#ffffff",
    cardForeground: "#07110f",
    primary: "#007a52",
    primaryForeground: "#ffffff",
    secondary: "#e8eeeb",
    secondaryForeground: "#07110f",
    muted: "#e8eeeb",
    mutedForeground: "#52615b",
    destructive: "#c81e28",
    destructiveForeground: "#ffffff",
    border: "#e0e7e4",
    input: "#e8eeeb",
    // The passbook cover: the full-bleed band that holds the balance.
    band: "#0b2e23",
    bandForeground: "#ffffff",
    bandMuted: "#a9c7bc",
    bandFill: "#ffffff1f",
  },
  dark: {
    background: "#07110f",
    foreground: "#f0f6f3",
    card: "#0f1d19",
    cardForeground: "#f0f6f3",
    primary: "#34d399",
    primaryForeground: "#04130d",
    secondary: "#162620",
    secondaryForeground: "#f0f6f3",
    muted: "#162620",
    mutedForeground: "#9db0a9",
    destructive: "#ff6961",
    destructiveForeground: "#140404",
    border: "#1e3029",
    input: "#162620",
    band: "#0e3327",
    bandForeground: "#ffffff",
    bandMuted: "#a9c7bc",
    bandFill: "#ffffff1f",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
