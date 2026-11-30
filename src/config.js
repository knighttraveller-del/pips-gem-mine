// ===================================================================
//  Pip's Gem Mine – store configuration
//  1. Create a free RevenueCat account and a project for this app.
//  2. Paste the PUBLIC SDK keys below (Project settings › API keys).
//     They start with "appl_" (Apple) and "goog_" (Google).
//  3. Create the products below in App Store Connect and Google Play
//     Console with EXACTLY these IDs, then import them into RevenueCat.
// ===================================================================
export const RC_KEYS = {
  ios: 'appl_PASTE_YOUR_KEY_HERE',
  android: 'goog_FWceAAScwWJgqzwtVQwISIwlqzT',
};

// Product IDs (must match the stores exactly)
export const PRODUCTS = {
  supporter: 'pips_supporter_pack', // Non-consumable (one-time)
  s1: 'pips_shards_120',            // Consumable
  s2: 'pips_shards_700',            // Consumable
  s3: 'pips_shards_1600',           // Consumable
};

// RevenueCat entitlement attached to the Supporter Pack
export const ENTITLEMENT = 'supporter';

// ===================================================================
//  Developer details (shown in the in-app privacy policy).
//  Google Play requires a working, public privacy policy URL.
// ===================================================================
export const DEVELOPER = {
  name: 'JDGameConsole',
  email: 'knight.traveller@gmail.com',
  privacyUrl: 'https://claude.ai/artifact/TDocjP9GubUBXykSDuehSf',
};
