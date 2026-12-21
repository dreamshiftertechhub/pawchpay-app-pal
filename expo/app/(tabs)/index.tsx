import { router, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import type { SFSymbol } from "expo-symbols";

import { EntryRow } from "@/components/EntryRow";
import { DisplayText } from "@/components/ui/DisplayText";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { groupId, naira } from "@/lib/money";
import { UNAVAILABLE, sampleAccount, sampleEntries, sampleGoals } from "@/lib/sample";
import { useTabPadding } from "@/lib/screen";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

export default function WalletScreen() {
  const colors = useThemeColors();
  const pad = useTabPadding();
  const focused = useIsFocused();
  const toast = useToast();
  const [hidden, setHidden] = useState(false);

  const actions: { label: string; icon: SFSymbol; onPress: () => void }[] = [
    { label: "Send", icon: "paperplane.fill", onPress: () => router.push("/send") },
    {
      label: "Add money",
      icon: "plus",
      onPress: () => toast.show({ message: `Adding money is temporarily unavailable. ${UNAVAILABLE}` }),
    },
    { label: "Bills", icon: "bolt.fill", onPress: () => router.navigate("/bills") },
    { label: "Save", icon: "target", onPress: () => router.navigate("/save") },
  ];

  const header = (
    <View>
      <View style={{ backgroundColor: colors.band, paddingTop: pad.top }}>
        {/* Carries the cover colour up behind the status bar and an over-scroll pull. */}
        <View style={{ position: "absolute", top: -600, left: 0, right: 0, height: 600, backgroundColor: colors.band }} />
        <View className="px-margin pb-group pt-inset" style={readable}>
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-[13px]" style={{ color: colors.bandMuted }}>
                Example wallet
              </Text>
              <Text className="font-displaymed text-[17px]" style={{ color: colors.bandForeground }}>
                {sampleAccount.name}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={hidden ? "Show balance" : "Hide balance"}
              onPress={() => {
                tick();
                setHidden((value) => !value);
              }}
              className="h-[44px] w-[44px] items-center justify-center rounded-full active:opacity-70"
              style={{ backgroundColor: colors.bandFill }}
            >
              <SymbolView {...symbolProps(hidden ? "eye.slash" : "eye")} size={20} tintColor={colors.bandForeground} />
            </Pressable>
          </View>

          <View className="mt-group">
            <View
              className="flex-row items-baseline gap-inline"
              accessible
              accessibilityLabel={hidden ? "Balance hidden" : `Balance ${naira(sampleAccount.balance)}`}
            >
              <Text className="text-[28px] font-medium" style={{ color: colors.bandMuted, lineHeight: 34 }}>
                ₦
              </Text>
              <View className="flex-1">
                <DisplayText
                  size={60}
                  family="Outfit_700Bold"
                  letterSpacing={-1.5}
                  fit
                  style={{ color: colors.bandForeground, lineHeight: 70, fontVariant: ["tabular-nums"] }}
                >
                  {hidden ? "• • • • • •" : naira(sampleAccount.balance).slice(1)}
                </DisplayText>
              </View>
            </View>
            <Text className="text-[15px]" style={{ color: colors.bandMuted }}>
              PawchPay ID {groupId(sampleAccount.pawchId)}
            </Text>
          </View>

          <View className="mt-group flex-row justify-between">
            {actions.map((action) => (
              <Pressable
                key={action.label}
                accessibilityRole="button"
                accessibilityLabel={action.label}
                onPress={action.onPress}
                className="min-h-[44px] min-w-[64px] items-center gap-stack active:opacity-70"
              >
                <View
                  className="h-[56px] w-[56px] items-center justify-center rounded-full"
                  style={{ backgroundColor: action.label === "Send" ? colors.bandForeground : colors.bandFill }}
                >
                  <SymbolView
                    {...symbolProps(action.icon, action.icon === "target" ? { android: "savings" } : {})}
                    size={24}
                    tintColor={action.label === "Send" ? colors.band : colors.bandForeground}
                  />
                </View>
                <Text className="text-[13px]" style={{ color: colors.bandForeground }}>
                  {action.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>

      <View style={readable}>
        <Text className="px-margin pb-item pt-group font-display text-[22px] text-foreground">Savings</Text>
        <FlatList
          horizontal
          data={sampleGoals}
          keyExtractor={(goal) => goal.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
          renderItem={({ item }) => {
            const share = Math.min(1, item.saved / item.target);
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${item.name} goal, ${Math.round(share * 100)} percent saved`}
                onPress={() => router.navigate("/save")}
                className="w-[168px] rounded-card bg-card p-inset active:opacity-80"
                style={{ borderWidth: 1, borderColor: colors.border }}
              >
                <Text className="text-[13px] text-muted-foreground">{item.category}</Text>
                <Text className="font-displaymed text-[17px] text-foreground">{item.name}</Text>
                <View className="mt-item h-[6px] overflow-hidden rounded-full bg-secondary">
                  <View className="h-[6px] rounded-full bg-primary" style={{ width: `${share * 100}%` }} />
                </View>
                <Text className="mt-stack text-[13px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                  {Math.round(share * 100)}% of {naira(item.target, false)}
                </Text>
              </Pressable>
            );
          }}
        />
        <Text className="px-margin pb-stack pt-group font-display text-[22px] text-foreground">Recent</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-background">
      {focused ? <StatusBar style="light" /> : null}
      <FlatList
        data={sampleEntries}
        keyExtractor={(entry) => entry.id}
        ListHeaderComponent={header}
        renderItem={({ item, index }) => (
          <View style={readable}>
            <EntryRow entry={item} last={index === sampleEntries.length - 1} />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: pad.bottom + 32 }}
      />
    </View>
  );
}
