import { expect, test } from "bun:test";

import { groupId, initials, naira, parseNaira } from "./money";

test("naira groups thousands and keeps two decimals", () => {
  expect(naira(48250.5)).toBe("₦48,250.50");
  expect(naira(0)).toBe("₦0.00");
  expect(naira(-2500)).toBe("-₦2,500.00");
  expect(naira(1000000, false)).toBe("₦1,000,000");
});

test("parseNaira accepts amounts the way people type them", () => {
  expect(parseNaira("₦5,000")).toBe(5000);
  expect(parseNaira(" 1500.50 ")).toBe(1500.5);
  expect(parseNaira("abc")).toBe(0);
  expect(parseNaira("-20")).toBe(0);
});

test("groupId and initials", () => {
  expect(groupId("2041885603")).toBe("2041 885 603");
  expect(initials("adaeze okonkwo")).toBe("AO");
});
