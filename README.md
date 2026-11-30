# Pip's Gem Mine

Capacitor app project for Android (Google Play) and iPhone (App Store).

## Quick start (on your Mac)

```bash
npm install          # once
npm run sync         # build the game and copy it into both apps
npm run android      # open in Android Studio
npm run ios          # open in Xcode
```

## Where things are

| Path | What it is |
| --- | --- |
| `src/index.html` | The game. Edit, then `npm run sync`. |
| `src/config.js` | RevenueCat API keys and product IDs. Paste your keys here. |
| `src/native.js` | Saving, haptics, back button, purchases (bundled to `www/native.js`). |
| `src/privacy.html` | Privacy policy. Fill in the [placeholders] and host it online. |
| `assets/` | Source icon and splash. Change them, then `npm run assets`. |
| `store/` | Store screenshots, Google Play icon and feature graphic. |
| `android/`, `ios/` | Native projects (portrait-only; iOS is iPhone-only). |

## Before your first upload

1. Change the app ID `com.pipsgemmine.app` to your own (it is permanent once uploaded):
   `capacitor.config.json`, `android/app/build.gradle`, and the Bundle Identifier in Xcode.
2. Create the 4 in-app products in both stores with the IDs in `src/config.js`.
3. Set up RevenueCat with a `supporter` entitlement and paste the public keys into `src/config.js`.
   In RevenueCat, mark `pips_supporter_pack` as **non-consumable** (the shard packs stay consumable).
4. Fill in `DEVELOPER` (name, support email, privacy policy URL) in `src/config.js`
   and the same details in `src/privacy.html`, then host `privacy.html` at a public URL.
5. Run `npm run sync`.

## Google Play compliance (checked November 2026)

- Targets Android 16 (API 36), required for new apps since 31 Aug 2026.
- RevenueCat SDK 14.2 uses Play Billing Library 8 (required since 31 Aug 2026).
- Edge-to-edge (forced on Android 15+): the game pads itself using Capacitor's
  `SystemBars` safe-area insets, so nothing hides under the status or navigation bar.
- Advertising ID permission is removed in the manifest: no ads, no tracking.
- Prices in the app always come from Google Play (local currency); each real-money
  purchase shows a clear confirmation first. No loot boxes or random paid rewards.
- Restore purchases and privacy policy are in the Shop tab; Android back button closes
  dialogs, then returns to the Crew tab, then leaves the game.
- Build the upload file in Android Studio with **Build › Generate Signed App Bundle (.aab)**.

The full step-by-step launch guide is in your Claude docs: "Pip's Gem Mine – App Store & Google Play Launch Guide".

## Notes

- Opening `www/index.html` in a browser runs the game with a preview shop (no real payments).
- Purchases are granted once per store transaction (tracked in the save), and the Supporter Pack is also
  restored from the RevenueCat entitlement, so "Restore purchases" works after reinstalling.
- Keep your Android keystore and its passwords safe: every future update must be signed with it.
