import { FlatList, View } from "react-native";

import { Money } from "@/components/Money";
import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";
import { naira } from "@/lib/money";
import { UNAVAILABLE, sampleGoals } from "@/lib/sample";
import { useTabPadding } from "@/lib/screen";

export default function SaveScreen() {
  const pad = useTabPadding();
  const total = sampleGoals.reduce((sum, goal) => sum + goal.saved, 0);

  return (
    <FlatList
      className="flex-1 bg-background"
      data={sampleGoals}
      keyExtractor={(goal) => goal.id}
      contentContainerStyle={{ ...readable, paddingTop: pad.top + 16, paddingBottom: pad.bottom + 32, paddingHorizontal: 20, gap: 12 }}
      ListHeaderComponent={
        <View className="pb-item">
          <Text className="font-display text-[34px] text-foreground" style={{ lineHeight: 41 }}>
            Save
          </Text>
          <Text className="mt-stack text-[15px] text-muted-foreground">Example goals</Text>
          <Money className="text-[28px]" style={{ lineHeight: 34 }}>
            {naira(total)}
          </Money>
        </View>
      }
      renderItem={({ item }) => {
        const share = Math.min(1, item.saved / item.target);
        const left = Math.max(0, item.target - item.saved);
        return (
          <View
            className="rounded-card bg-card p-inset"
            accessible
            accessibilityLabel={`${item.name}, ${naira(item.saved)} saved of ${naira(item.target)}, ${naira(left)} to go`}
          >
            <View className="flex-row items-baseline justify-between gap-item">
              <View className="flex-1">
                <Text className="font-displaymed text-[22px] text-foreground">{item.name}</Text>
                <Text className="text-[13px] text-muted-foreground">{item.category}</Text>
              </View>
              <Text className="font-display text-[22px] text-primary" style={{ fontVariant: ["tabular-nums"] }}>
                {Math.round(share * 100)}%
              </Text>
            </View>
            <View className="mt-item h-[8px] overflow-hidden rounded-full bg-secondary">
              <View className="h-[8px] rounded-full bg-primary" style={{ width: `${share * 100}%` }} />
            </View>
            <View className="mt-stack flex-row justify-between">
              <Text className="text-[15px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {naira(item.saved, false)} saved
              </Text>
              <Text className="text-[15px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {naira(left, false)} to go
              </Text>
            </View>
          </View>
        );
      }}
      ListFooterComponent={
        <Text className="pt-item text-[13px] text-muted-foreground">
          New goals, deposits and withdrawals are temporarily unavailable here. {UNAVAILABLE}
        </Text>
      }
    />
  );
}
