import { useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { groupId, initials, naira, parseNaira } from "@/lib/money";
import { UNAVAILABLE, sampleAccount, sampleRecipients } from "@/lib/sample";

const quick = [1000, 2000, 5000, 10000];

export default function SendScreen() {
  const insets = useSafeAreaInsets();
  const [recipientId, setRecipientId] = useState(sampleRecipients[0]?.id ?? "");
  const [amountText, setAmountText] = useState("");
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");

  const amount = parseNaira(amountText);
  const recipient = sampleRecipients.find((item) => item.id === recipientId);
  const tooMuch = amount > sampleAccount.balance;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <FlatList
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        data={sampleRecipients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ ...readable, paddingBottom: insets.bottom + 32 }}
        ListHeaderComponent={
          <Text className="px-margin pb-item pt-inset font-display text-[22px] text-foreground">To</Text>
        }
        renderItem={({ item, index }) => {
          const selected = item.id === recipientId;
          return (
            <Pressable
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={`${item.name}, ${item.bank}, ${groupId(item.account)}`}
              onPress={() => {
                tick();
                setRecipientId(item.id);
                setNotice("");
              }}
              className="flex-row items-center gap-item px-margin active:bg-secondary"
            >
              <View
                className={`h-[44px] w-[44px] items-center justify-center rounded-full ${selected ? "bg-primary" : "bg-secondary"}`}
              >
                <Text className={`font-displaymed text-[15px] ${selected ? "text-primary-foreground" : "text-foreground"}`}>
                  {initials(item.name)}
                </Text>
              </View>
              <View
                className={`min-h-[64px] flex-1 justify-center ${
                  index === sampleRecipients.length - 1 ? "" : "border-b-hairline border-border"
                }`}
              >
                <Text className={`text-[17px] text-foreground ${selected ? "font-semibold" : ""}`}>{item.name}</Text>
                <Text className="text-[13px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                  {item.bank}, {groupId(item.account)}
                </Text>
              </View>
            </Pressable>
          );
        }}
        ListFooterComponent={
          <View className="px-margin pt-group">
            <Text className="pb-item font-display text-[22px] text-foreground">Amount</Text>
            <Input
              value={amountText}
              onChangeText={(text) => {
                setAmountText(text);
                setNotice("");
              }}
              placeholder="₦0.00"
              keyboardType="decimal-pad"
              inputMode="decimal"
              accessibilityLabel="Amount in naira"
              className="min-h-[64px] font-display text-[28px]"
            />
            <Text className={`pt-stack text-[13px] ${tooMuch ? "text-destructive" : "text-muted-foreground"}`}>
              {tooMuch
                ? `That is more than the ${naira(sampleAccount.balance)} in this wallet.`
                : `Available ${naira(sampleAccount.balance)}`}
            </Text>
            <View className="flex-row flex-wrap gap-stack pt-item">
              {quick.map((value) => (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  accessibilityLabel={`Set amount to ${naira(value, false)}`}
                  onPress={() => {
                    tick();
                    setAmountText(String(value));
                    setNotice("");
                  }}
                  className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-secondary px-4 active:opacity-70"
                >
                  <Text className="text-[15px] text-foreground">{naira(value, false)}</Text>
                </Pressable>
              ))}
            </View>

            <Text className="pb-item pt-group font-display text-[22px] text-foreground">Note</Text>
            <Input value={note} onChangeText={setNote} placeholder="What is it for?" maxLength={80} accessibilityLabel="Note" />

            <View className="pt-group">
              <Button
                disabled={!recipient || amount <= 0 || tooMuch}
                className={`min-h-[52px] ${!recipient || amount <= 0 || tooMuch ? "opacity-40" : ""}`}
                onPress={() =>
                  setNotice(
                    `Transfers are temporarily unavailable, so ${naira(amount)} was not sent to ${recipient?.name ?? "this recipient"}. ${UNAVAILABLE}`,
                  )
                }
              >
                {amount > 0 ? `Send ${naira(amount)}` : "Send"}
              </Button>
              {notice ? (
                <Text className="pt-item text-[15px] text-foreground" accessibilityLiveRegion="polite">
                  {notice}
                </Text>
              ) : null}
            </View>
          </View>
        }
      />
    </KeyboardAvoidingView>
  );
}
