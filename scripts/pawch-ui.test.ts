import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync("public/pawchpay.html", "utf8");
function harness() {
  let active = "login";
  const ids = [...html.matchAll(/class="screen[^\"]*" id="([^\"]+)"/g)].map(m => m[1]).filter((id): id is string => !!id);
  const nodes = Object.fromEntries(ids.map(id => [id, { id, classList: { contains: (cls: string) => cls === "screen", add: () => { active = id; }, remove: () => {} } }]));
  const fields = Object.fromEntries(["suName", "suPhone", "suEmail", "suPass", "suConfirmPass", "signUpBtn", "suPasswordError"].map(id => [id, { value: "valid", disabled: false, hidden: true }]));
  const context = { window: { __pawchSignedIn: false }, document: {
    getElementById: (id: string) => nodes[id] || fields[id],
    querySelector: (selector: string) => selector === ".screen.active" ? nodes[active] : null,
    querySelectorAll: (selector: string) => selector === ".screen" ? Object.values(nodes) : [],
  }, closeModal: () => {} };
  const nav = html.slice(html.indexOf("let navStack = [];"), html.indexOf("// -------- Toast"));
  const signup = html.slice(html.indexOf("function checkSignUp(){"), html.indexOf("// -------- Spend limit"));
  runInNewContext(nav + signup, context);
  return { context, fields, active: () => active, run: (code: string) => runInNewContext(code, context) };
}
describe("registration password confirmation", () => {
  test("different passwords block registration", () => {
    const h = harness(); const field = h.fields["suConfirmPass"]; if (!field) throw new Error("Missing confirmation");
    field.value = "different"; h.run("checkSignUp()"); expect(h.fields["signUpBtn"]?.disabled).toBe(true);
  });
  test("matching passwords allow registration", () => {
    const h = harness(); h.run("checkSignUp()"); expect(h.fields["signUpBtn"]?.disabled).toBe(false);
  });
});
describe("Android screen Back", () => {
  test("nested bill screen returns to bills then Home without exit", () => {
    const h = harness(); h.context.window.__pawchSignedIn = true;
    h.run("switchTab('dashboard'); go('bills'); go('billCategory0')");
    expect(h.run("handleAndroidBack()")).toBe(false); expect(h.active()).toBe("bills");
    expect(h.run("handleAndroidBack()")).toBe(false); expect(h.active()).toBe("dashboard");
    expect(h.run("handleAndroidBack()")).toBe(true);
  });
  test("nested education PIN screen returns to Education then Bills", () => {
    const h = harness(); h.context.window.__pawchSignedIn = true;
    h.run("switchTab('dashboard'); go('bills'); go('billCategory4'); go('educationWaec')");
    expect(h.run("handleAndroidBack()")).toBe(false); expect(h.active()).toBe("billCategory4");
    expect(h.run("handleAndroidBack()")).toBe(false); expect(h.active()).toBe("bills");
  });
  test("root profile returns Home, not exit", () => {
    const h = harness(); h.context.window.__pawchSignedIn = true; h.run("switchTab('profile')");
    expect(h.run("handleAndroidBack()")).toBe(false); expect(h.active()).toBe("dashboard");
  });
  test("signed-out Back does not exit or enter dashboard", () => {
    const h = harness(); h.run("go('signUp')"); expect(h.run("handleAndroidBack()")).toBe(false);
    expect(h.active()).toBe("login"); expect(h.run("handleAndroidBack()")).toBe(false);
  });
});
test("account display uses account_number, never phone; clears missing data", () => {
  const source = readFileSync("public/pawch-backend.js", "utf8");
  const code = source.slice(source.indexOf("  const accountNumber = state.profile"), source.indexOf("  const today ="));
  const texts: Record<string, string> = {};
  const context = { state: { profile: { account_number: "8123456789", phone: "08012345678" } as { account_number?: string; phone: string } }, window: { __acctNumber: "" }, setText: (id: string, text: string) => { texts[id] = text; } };
  runInNewContext(code, context); expect(texts["acctNumber"]).toBe("8123456789");
  context.state.profile = { phone: "08012345678" };
  runInNewContext(code, { ...context }); expect(texts["acctNumber"]).toBe("Account unavailable"); expect(context.window.__acctNumber).toBe("");
});