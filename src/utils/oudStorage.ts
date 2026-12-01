import { CartItem, OrderRecord, UserProfile } from '../types/oud';

const CART_KEY = 'maison_oud_cart_v1';
const FAVORITES_KEY = 'maison_oud_favorites_v1';
const COUPON_KEY = 'maison_oud_coupon_v1';
const ORDERS_KEY = 'maison_oud_orders_v1';
const PROFILE_KEY = 'maison_oud_profile_v1';

const DEFAULT_PROFILE: UserProfile = {
  name: 'زيد العراقي',
  phone: '0770 123 4567',
  address: 'المنصور، شارع الأميرات',
  city: 'بغداد',
};

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'MO-4821',
    dateLabel: '18 تشرين الثاني 2026',
    statusLabel: 'تم التسليم',
    customerName: 'زيد العراقي',
    customerPhone: '0770 123 4567',
    customerAddress: 'المنصور، شارع الأميرات',
    notes: '',
    couponCode: 'عود10',
    subtotal: 130000,
    discount: 13000,
    deliveryFee: 5000,
    total: 122000,
    items: [
      {
        productId: 'luxury-oud-oil',
        name: 'دهن عود فاخر',
        sizeLabel: '30 مل',
        quantity: 1,
        unitPrice: 85000,
      },
      {
        productId: 'oud-desert',
        name: 'عطر الصحراء',
        sizeLabel: '30 مل',
        quantity: 1,
        unitPrice: 45000,
      },
    ],
  },
  {
    id: 'MO-4719',
    dateLabel: '03 تشرين الثاني 2026',
    statusLabel: 'تم التسليم',
    customerName: 'زيد العراقي',
    customerPhone: '0770 123 4567',
    customerAddress: 'المنصور، شارع الأميرات',
    notes: 'تغليف هدية',
    subtotal: 95000,
    discount: 0,
    deliveryFee: 5000,
    total: 100000,
    items: [
      {
        productId: 'heritage-oud-set',
        name: 'مجموعة العود التراثية',
        sizeLabel: '30 مل',
        quantity: 1,
        unitPrice: 95000,
      },
    ],
  },
];

function safeParse<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSave<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota or privacy mode errors
  }
}

export function loadCart(): CartItem[] {
  return safeParse<CartItem[]>(CART_KEY, []);
}

export function saveCart(cart: CartItem[]): void {
  safeSave(CART_KEY, cart);
}

export function loadFavorites(): string[] {
  return safeParse<string[]>(FAVORITES_KEY, ['oud-desert', 'luxury-oud-oil']);
}

export function saveFavorites(ids: string[]): void {
  safeSave(FAVORITES_KEY, ids);
}

export function loadCoupon(): string {
  return safeParse<string>(COUPON_KEY, '');
}

export function saveCoupon(code: string): void {
  safeSave(COUPON_KEY, code);
}

export function loadOrders(): OrderRecord[] {
  return safeParse<OrderRecord[]>(ORDERS_KEY, DEFAULT_ORDERS);
}

export function saveOrders(orders: OrderRecord[]): void {
  safeSave(ORDERS_KEY, orders);
}

export function loadProfile(): UserProfile {
  return safeParse<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE);
}

export function saveProfile(profile: UserProfile): void {
  safeSave(PROFILE_KEY, profile);
}
