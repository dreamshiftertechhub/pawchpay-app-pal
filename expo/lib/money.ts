/** Naira with thousands groups and two decimals: 48250.5 becomes "₦48,250.50". */
export function naira(amount: number, decimals = true): string {
  const sign = amount < 0 ? "-" : "";
  const [whole = "0", cents = "00"] = Math.abs(amount).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}₦${grouped}${decimals ? `.${cents}` : ""}`;
}

/** What a typed amount means: "5,000", "₦5000" and "5000.50" all read as a number of naira; anything else is 0. */
export function parseNaira(text: string): number {
  const value = Number(text.replace(/[₦,\s]/g, ""));
  return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : 0;
}

/** A ten-digit PawchPay ID or account number in the groups people say it in: 2041 885 603. */
export function groupId(id: string): string {
  const digits = id.replace(/\D/g, "");
  return digits.length === 10 ? `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}` : id;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
