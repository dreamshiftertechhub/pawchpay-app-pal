import { Text as RNText, type TextProps } from "react-native";

import { cn } from "@/lib/utils";

/**
 * A naira amount with its sign and unit set in the system face and its digits in the brand face, which has no ₦.
 * Pass the text from `naira()`; the size and colour classes apply to the whole amount.
 */
export function Money({ children, className, style, ...rest }: Omit<TextProps, "children"> & { children: string }) {
  const at = children.indexOf("₦");
  const lead = at < 0 ? "" : children.slice(0, at + 1);
  const digits = at < 0 ? children : children.slice(at + 1);
  return (
    <RNText className={cn("text-foreground", className)} style={[{ fontVariant: ["tabular-nums"] }, style]} {...rest}>
      {lead}
      <RNText style={{ fontFamily: "Outfit_600SemiBold" }}>{digits}</RNText>
    </RNText>
  );
}
