<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture decisions

- Mobile (Capacitor) requests go through the native CapacitorHttp stack (`plugins.CapacitorHttp.enabled` in `capacitor.config.ts`) because the WebView's CORS preflights get answered without `access-control-allow-origin`; wallet routes additionally send CORS headers for capacitor origins via `src/lib/wallet-auth.server.ts`.
- The Android app ships its screens from `mobile/` (built by `scripts/build-mobile.mjs`, synced with `cap sync android`) and sends all money requests to the published site (`API_BASE` in `public/pawch-backend.js`); a new mobile bundle must be built and synced before any Android build.
- Android icon and native splash are regenerated from the `assets/` brand images with `bunx @capacitor/assets generate --android` — never hand-edit generated `android/app/src/main/res` mipmap/splash files.
- The Android debug APK is built by `.github/workflows/build-android.yml` (this workspace has no Java/Android toolchain); never claim an APK exists until a real build succeeds.
- Android hardware Back delegates to the packaged client's screen stack; native exit confirmation is allowed only when the client reports Home, because WebView history does not track these screens.
- Database changes go only through new Drizzle migrations (`drizzle/migrations`); `supabase/migrations` files are historical and were folded into Drizzle 0006, so never re-apply them separately.
- Clients get SELECT-only table access (plus `profiles.full_name` UPDATE); all money and identity writes go through service-role server routes, because direct client writes bypassed ledger and PIN checks.
- The native iPhone/Android app lives in `expo/` (Expo Router) and is the mobile app going forward; the Capacitor `android/` + `mobile/` wrapper stays untouched until the user retires it, because installed test builds still use it.
- The `expo/` app shows example data from `expo/lib/sample.ts` until PawchPay sign-in is connected; its data must then come only from typed operations under `src/routes/api/public/`, never direct table access, so installed builds survive schema changes.
