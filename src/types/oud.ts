export type TabId = 'home' | 'store' | 'cart' | 'favorites' | 'account';

export type CategoryId =
  | 'all'
  | 'men'
  | 'women'
  | 'oud-oil'
  | 'bakhoor'
  | 'gifts';

export type PerfumeSizeId = '30ml' | '50ml' | '100ml';

export interface PerfumeSizeOption {
  id: PerfumeSizeId;
  label: string;
  volumeLabel: string;
  multiplier: number;
}

export interface PerfumeProduct {
  id: string;
  photoId: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  notes: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  basePrice30ml: number;
  bestseller?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  sizeId: PerfumeSizeId;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  sizeLabel: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  dateLabel: string;
  statusLabel: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes: string;
  couponCode?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  items: OrderItemSnapshot[];
}

export interface UserProfile {
  name: string;
  phone: string;
  address: string;
  city: string;
}
