export type Locale = 'tr' | 'en';

/** Çevrilebilir değer: Türkçe zorunlu (varsayılan dil), İngilizce yoksa Türkçe'ye düşer. */
export type Localized<T> = { tr: T; en?: T };

/** Düz string ya da { tr, en } nesnesi. */
export type Text = string | Localized<string>;
