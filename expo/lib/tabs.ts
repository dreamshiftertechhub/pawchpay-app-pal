import type { AndroidSymbol, SFSymbol } from "expo-symbols";

// The app's places, defined once: the phone tab bar and Quick view's bar both map over this list.
export const tabList: {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
}[] = [
  { name: "index", title: "Wallet", sf: { default: "creditcard", selected: "creditcard.fill" }, md: "account_balance_wallet" },
  { name: "save", title: "Save", sf: { default: "target", selected: "target" }, md: "savings" },
  { name: "bills", title: "Bills", sf: { default: "bolt", selected: "bolt.fill" }, md: "bolt" },
  { name: "you", title: "You", sf: { default: "person", selected: "person.fill" }, md: "person" },
];
