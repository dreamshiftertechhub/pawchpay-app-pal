// Example wallet shown until PawchPay accounts are connected to the phone app. Dates are relative to today.
const DAY = 86_400_000;
const ago = (days: number, hour: number) => {
  const d = new Date(Date.now() - days * DAY);
  d.setHours(hour, 12, 0, 0);
  return d;
};

export const sampleAccount = {
  name: "Adaeze Okonkwo",
  pawchId: "2041885603",
  phone: "0803 555 0142",
  balance: 48250.5,
};

export type Entry = { id: string; title: string; detail: string; amount: number; at: Date; kind: "in" | "out" | "save" | "bill" };

export const sampleEntries: Entry[] = [
  { id: "e1", title: "Chidi Nwosu", detail: "Received", amount: 15000, at: ago(0, 9), kind: "in" },
  { id: "e2", title: "MTN airtime", detail: "0803 555 0142", amount: -1000, at: ago(1, 18), kind: "bill" },
  { id: "e3", title: "Rent goal", detail: "Saved", amount: -10000, at: ago(2, 8), kind: "save" },
  { id: "e4", title: "Funmi Adebayo", detail: "Sent", amount: -7500, at: ago(4, 13), kind: "out" },
  { id: "e5", title: "Ikeja Electric", detail: "Prepaid meter", amount: -5000, at: ago(6, 20), kind: "bill" },
  { id: "e6", title: "Wallet top-up", detail: "Card", amount: 40000, at: ago(7, 10), kind: "in" },
  { id: "e7", title: "Tunde Bakare", detail: "Sent", amount: -3200, at: ago(11, 16), kind: "out" },
  { id: "e8", title: "School fees goal", detail: "Saved", amount: -20000, at: ago(14, 7), kind: "save" },
  { id: "e9", title: "DStv Compact", detail: "Cable TV", amount: -15700, at: ago(19, 19), kind: "bill" },
  { id: "e10", title: "Ngozi Eze", detail: "Received", amount: 25000, at: ago(23, 11), kind: "in" },
];

export type Goal = { id: string; name: string; category: string; saved: number; target: number };

export const sampleGoals: Goal[] = [
  { id: "g1", name: "Rent", category: "Home", saved: 310000, target: 600000 },
  { id: "g2", name: "School fees", category: "Education", saved: 85000, target: 120000 },
  { id: "g3", name: "Abuja trip", category: "Travel", saved: 22500, target: 150000 },
];

export type Recipient = { id: string; name: string; bank: string; account: string };

export const sampleRecipients: Recipient[] = [
  { id: "r1", name: "Funmi Adebayo", bank: "GTBank", account: "0123456789" },
  { id: "r2", name: "Chidi Nwosu", bank: "PawchPay", account: "2099114570" },
  { id: "r3", name: "Tunde Bakare", bank: "Access Bank", account: "0698231145" },
];

export function when(date: Date): string {
  const days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / DAY);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export const UNAVAILABLE = "Your wallet will not be charged.";
