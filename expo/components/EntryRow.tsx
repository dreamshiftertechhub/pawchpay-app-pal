import { SymbolView } from "expo-symbols";
import { View } from "react-native";

import { Money } from "@/components/Money";
import { Text } from "@/components/ui/Text";
import { initials, naira } from "@/lib/money";
import { type Entry, when } from "@/lib/sample";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

/** One passbook line: who or what, when, and the signed amount. */
export function EntryRow({ entry, last }: { entry: Entry; last: boolean }) {
  const colors = useThemeColors();
  const person = entry.kind === "in" || entry.kind === "out";
  const credit = entry.amount > 0;
  return (
    <View
      className="flex-row items-center gap-item px-margin"
      accessible
      accessibilityLabel={`${entry.title}, ${entry.detail}, ${when(entry.at)}, ${credit ? "plus " : "minus "}${naira(Math.abs(entry.amount))}`}
    >
      <View className="h-[44px] w-[44px] items-center justify-center rounded-full bg-secondary">
        {person && entry.title !== "Wallet top-up" ? (
          <Text className="font-displaymed text-[15px] text-foreground">{initials(entry.title)}</Text>
        ) : (
          <SymbolView
            {...symbolProps(entry.kind === "save" ? "target" : entry.kind === "bill" ? "bolt" : "plus", {
              android: entry.kind === "save" ? "savings" : undefined,
            })}
            size={20}
            tintColor={colors.foreground}
          />
        )}
      </View>
      <View className={`min-h-[64px] flex-1 flex-row items-center gap-item ${last ? "" : "border-b-hairline border-border"}`}>
        <View className="flex-1">
          <Text className="text-[17px] text-foreground">{entry.title}</Text>
          <Text className="text-[13px] text-muted-foreground">
            {entry.detail}, {when(entry.at)}
          </Text>
        </View>
        <Money className={`text-[17px] ${credit ? "text-primary" : "text-foreground"}`}>
          {`${credit ? "+" : "-"}${naira(Math.abs(entry.amount))}`}
        </Money>
      </View>
    </View>
  );
}
