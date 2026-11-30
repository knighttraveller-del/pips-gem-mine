// Native bridge for Pip's Gem Mine.
// Bundled into www/native.js by `npm run build`. It exposes window.Native
// and works in a normal browser too (everything falls back gracefully).
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { Purchases, PRODUCT_CATEGORY, LOG_LEVEL } from '@revenuecat/purchases-capacitor';
import { RC_KEYS, PRODUCTS, ENTITLEMENT, DEVELOPER } from './config.js';

const isNative = Capacitor.isNativePlatform();
const platform = Capacitor.getPlatform(); // 'ios' | 'android' | 'web'
const SAVE_KEY = 'pips-gem-mine-save';

const iap = {
  enabled: false,         // true once RevenueCat is configured and products are loaded
  products: {},           // key (supporter/s1/s2/s3) -> PurchasesStoreProduct
  onCustomerInfo: null,   // set by the game: (customerInfo) => void

  async init() {
    if (!isNative) return false;
    const key = platform === 'ios' ? RC_KEYS.ios : RC_KEYS.android;
    if (!key || key.includes('PASTE_YOUR_KEY')) { console.warn('[IAP] RevenueCat key missing – shop purchases disabled'); return false; }
    try {
      await Purchases.setLogLevel({ level: LOG_LEVEL.WARN });
      await Purchases.configure({ apiKey: key });
      const ids = Object.values(PRODUCTS);
      const { products } = await Purchases.getProducts({ productIdentifiers: ids, type: PRODUCT_CATEGORY.NON_SUBSCRIPTION });
      for (const [k, id] of Object.entries(PRODUCTS)) {
        const p = products.find(x => x.identifier === id); if (p) this.products[k] = p;
      }
      this.enabled = Object.keys(this.products).length > 0;
      await Purchases.addCustomerInfoUpdateListener(info => this.onCustomerInfo && this.onCustomerInfo(info));
      const { customerInfo } = await Purchases.getCustomerInfo();
      this.onCustomerInfo && this.onCustomerInfo(customerInfo);
      return this.enabled;
    } catch (e) { console.warn('[IAP] init failed', e); return false; }
  },
  price(k) { return this.products[k] ? this.products[k].priceString : null; },
  async buy(k) {
    const product = this.products[k];
    if (!product) throw new Error('Product not available');
    try {
      const { customerInfo } = await Purchases.purchaseStoreProduct({ product });
      this.onCustomerInfo && this.onCustomerInfo(customerInfo);
      return { ok: true };
    } catch (e) {
      if (e && (e.userCancelled || e.code === '1' || e.code === 1)) return { ok: false, cancelled: true };
      return { ok: false, error: (e && e.message) || 'Purchase failed' };
    }
  },
  async restore() {
    if (!isNative) return { ok: false, error: 'Restore is only available in the app' };
    try { const { customerInfo } = await Purchases.restorePurchases(); this.onCustomerInfo && this.onCustomerInfo(customerInfo); return { ok: true }; }
    catch (e) { return { ok: false, error: (e && e.message) || 'Restore failed' }; }
  },
  hasSupporter(info) { return !!(info && info.entitlements && info.entitlements.active && info.entitlements.active[ENTITLEMENT]); },
  productKeyFor(productId) { return Object.keys(PRODUCTS).find(k => PRODUCTS[k] === productId) || null; },
};

window.Native = {
  isNative, platform, iap, developer: DEVELOPER,
  async saveSet(json) { if (isNative) { try { await Preferences.set({ key: SAVE_KEY, value: json }); } catch (e) {} } },
  async saveGet() { if (!isNative) return null; try { return (await Preferences.get({ key: SAVE_KEY })).value; } catch (e) { return null; } },
  haptic(kind = 'light') {
    if (!isNative) return false;
    const style = kind === 'heavy' ? ImpactStyle.Heavy : kind === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light;
    Haptics.impact({ style }).catch(() => {}); return true;
  },
  onPause(cb) { if (isNative) App.addListener('pause', cb); },
  onResume(cb) { if (isNative) App.addListener('resume', cb); },
  onBack(cb) { if (isNative) App.addListener('backButton', cb); },
  minimize() { if (platform === 'android') App.minimizeApp().catch(() => {}); },
  async ready() {
    if (!isNative) return;
    // Android 15+ draws edge-to-edge; the game pads itself with the safe-area insets Capacitor provides.
    try { await SystemBars.setStyle({ style: SystemBarsStyle.Dark }); } catch (e) {}
    try { await SplashScreen.hide(); } catch (e) {}
  },
};
