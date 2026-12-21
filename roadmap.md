# PawchPay completion roadmap

## Physical Android testing fixes (current batch)
- [x] Display the database account number without phone fallback or stale account details.
- [x] Require matching registration passwords.
- [x] Open existing bill categories without offering unconnected payments.
- [x] Use white labels on contrast-safe green CTAs.
- [x] Navigate Android Back through screens and confirm exit only from Home.
- [x] Verify the signed-in dashboard, all bill categories, password confirmation and Back decisions in preview; six focused tests pass and the automatic preview reports build OK.
- [ ] Verify native Back on a physical device after the user authorizes a later APK (blocked: no APK requested in this batch).

- [x] Finish the dark splash with the transparent uploaded logo and no simulated phone indicators.
- [x] Make the app installable from the home screen with its own icon.
- [x] Connect Send Money, transaction PIN, bank search, and saved recipients to the secure server backend.
- [x] Add target savings with categories, progress, milestones, and PIN-checked wallet funding.
- [x] Android milestone (Capacitor): packaged mobile client, native Android project, brand icon + single native splash, CORS on wallet routes, CapacitorHttp for native requests, GitHub Actions debug-APK workflow.
- [ ] Build the first Android APK (run the "Build Android APK" workflow on GitHub, or build locally with Android Studio — this sandbox has no Android toolchain).
- [ ] Complete secure Paystack wallet funding (checkout + verify) — currently "coming soon".
- [ ] Complete airtime/bills via a real provider (VTpass/Flutterwave) — currently "coming soon".
- [ ] Verify the main flows in the installed Android app on a real phone.

## Native iPhone and Android app (expo/)
- [x] Wallet, Save, Bills, You and Send money screens in PawchPay's look, on clearly marked example data.
- [ ] Connect sign-in with existing PawchPay accounts (waits on the account connection files that appear at the start of the next request).
- [ ] Show the signed-in customer's real balance, history, goals and recipients (needs new server routes; the user must approve them and a publish).
- [ ] Check the app on a real iPhone and Android phone.
