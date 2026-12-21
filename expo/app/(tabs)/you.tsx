import { ScrollView, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";
import { groupId, initials } from "@/lib/money";
import { sampleAccount } from "@/lib/sample";
import { useTabPadding } from "@/lib/screen";

const details = [
  { label: "PawchPay ID", value: groupId(sampleAccount.pawchId) },
  { label: "Phone", value: sampleAccount.phone },
  { label: "Transaction PIN", value: "Needed for every payment" },
];

export default function YouScreen() {
  const pad = useTabPadding();

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ ...readable, paddingTop: pad.top + 16, paddingBottom: pad.bottom + 32 }}
    >
      <View className="px-margin">
        <Text className="font-display text-[34px] text-foreground" style={{ lineHeight: 41 }}>
          You
        </Text>
      </View>

      <View className="flex-row items-center gap-inset px-margin pt-group">
        <View className="h-[64px] w-[64px] items-center justify-center rounded-full bg-primary">
          <Text className="font-display text-[22px] text-primary-foreground">{initials(sampleAccount.name)}</Text>
        </View>
        <View className="flex-1">
          <Text className="font-displaymed text-[22px] text-foreground">{sampleAccount.name}</Text>
          <Text className="text-[15px] text-muted-foreground">Example account</Text>
        </View>
      </View>

      <View className="mx-inset mt-group rounded-card bg-card pl-inset">
        {details.map((row, index) => (
          <View
            key={row.label}
            className={`min-h-[52px] flex-row items-center justify-between gap-item pr-inset ${
              index === details.length - 1 ? "" : "border-b-hairline border-border"
            }`}
          >
            <Text className="text-[17px] text-foreground">{row.label}</Text>
            <Text className="flex-1 text-right text-[15px] text-muted-foreground">{row.value}</Text>
          </View>
        ))}
      </View>

      <Text className="px-margin pt-group text-[15px] text-muted-foreground">
        Signing in with your PawchPay account is not available in this app yet. The figures shown are examples, not your
        money.
      </Text>

      <Text className="pt-pause text-center font-display text-[22px] text-foreground">PawchPay</Text>
      <Text className="text-center text-[13px] text-muted-foreground">Simple. Secure. Empowering.</Text>
    </ScrollView>
  );
}
