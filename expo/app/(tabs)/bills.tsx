import { SymbolView } from "expo-symbols";
import type { AndroidSymbol, SFSymbol } from "expo-symbols";
import { ScrollView, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";
import { UNAVAILABLE } from "@/lib/sample";
import { useTabPadding } from "@/lib/screen";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

type Bill = { name: string; detail: string; icon: SFSymbol; android?: AndroidSymbol };

const groups: { title: string; bills: Bill[] }[] = [
  {
    title: "Everyday",
    bills: [
      { name: "Airtime", detail: "MTN, Airtel, Glo, 9mobile", icon: "phone" },
      { name: "Data", detail: "Daily, weekly and monthly plans", icon: "wifi" },
      { name: "Electricity", detail: "Prepaid and postpaid meters", icon: "bolt" },
      { name: "Cable TV", detail: "DStv, GOtv, StarTimes", icon: "tv" },
    ],
  },
  {
    title: "Education",
    bills: [
      { name: "School fees", detail: "Tuition and other school charges", icon: "graduationcap" },
      { name: "WAEC result PIN", detail: "Result checker", icon: "doc.text" },
      { name: "NECO result PIN", detail: "Result token", icon: "doc.text" },
      { name: "JAMB e-PIN", detail: "UTME and Direct Entry", icon: "doc.text" },
    ],
  },
];

export default function BillsScreen() {
  const pad = useTabPadding();
  const colors = useThemeColors();

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ ...readable, paddingTop: pad.top + 16, paddingBottom: pad.bottom + 32 }}
    >
      <View className="px-margin">
        <Text className="font-display text-[34px] text-foreground" style={{ lineHeight: 41 }}>
          Bills
        </Text>
        <Text className="mt-stack text-[15px] text-muted-foreground">
          Payments are temporarily unavailable. {UNAVAILABLE}
        </Text>
      </View>

      {groups.map((group) => (
        <View key={group.title} className="pt-group">
          <Text className="px-margin pb-item font-display text-[22px] text-foreground">{group.title}</Text>
          <View className="mx-inset rounded-card bg-card">
            {group.bills.map((bill, index) => (
              <View key={bill.name} className="flex-row items-center gap-item pl-inset" accessible>
                <SymbolView {...symbolProps(bill.icon)} size={22} tintColor={colors.primary} />
                <View
                  className={`min-h-[64px] flex-1 justify-center pr-inset ${
                    index === group.bills.length - 1 ? "" : "border-b-hairline border-border"
                  }`}
                >
                  <Text className="text-[17px] text-foreground">{bill.name}</Text>
                  <Text className="text-[13px] text-muted-foreground">{bill.detail}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
