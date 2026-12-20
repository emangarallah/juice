export type Language = 'ar' | 'en';

export type CategoryId = 
  | 'fresh-juice'
  | 'cocktails'
  | 'smoothies'
  | 'milkshakes'
  | 'natural-pure'
  | 'custom-mix'
  | 'fruit-salads'
  | 'fruit-boxes'
  | 'special-offers'
  | 'coffee';

export interface Category {
  id: CategoryId;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  iconName: string;
  image?: string;
  order: number;
}

export interface ProductSize {
  id: 'S' | 'M' | 'L';
  nameAr: string;
  nameEn: string;
  volume: string;
  priceDiff: number;
}

export interface AddOnOption {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number;
  calories?: number;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categoryId: CategoryId;
  basePrice: number;
  image: string;
  rating: number;
  reviewsCount: number;
  calories: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  sizes: ProductSize[];
  availableAddOns: AddOnOption[];
  allowedSugarLevels?: ('0%' | '25%' | '50%' | '100%')[];
  allowedIceLevels?: ('none' | 'light' | 'normal')[];
}

export interface CustomMixIngredient {
  id: string;
  nameAr: string;
  nameEn: string;
  color: string; // Hex color for liquid simulation
  extraPrice: number;
  category: 'base' | 'fruit' | 'addon';
  icon: string;
}

export interface CustomMixConfiguration {
  id?: string;
  customName: string;
  baseIngredient: CustomMixIngredient;
  selectedFruits: CustomMixIngredient[];
  size: ProductSize;
  sugarLevel: '0%' | '25%' | '50%' | '100%';
  iceLevel: 'none' | 'light' | 'normal';
  addOns: AddOnOption[];
  calculatedPrice: number;
  notes?: string;
}

export interface CartItem {
  id: string; // Unique uuid in cart
  productId: string;
  productNameAr: string;
  productNameEn: string;
  productImage: string;
  size: ProductSize;
  sugarLevel: '0%' | '25%' | '50%' | '100%';
  iceLevel: 'none' | 'light' | 'normal';
  selectedAddOns: AddOnOption[];
  specialNotes?: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  isCustomMix?: boolean;
  customMixDetails?: CustomMixConfiguration;
}

export type OrderStatus = 
  | 'received'       // تم استلام الطلب
  | 'confirmed'      // تم تأكيد الطلب
  | 'preparing'      // قيد التحضير
  | 'ready'          // الطلب جاهز
  | 'out_for_delivery' // خرج للتوصيل
  | 'delivered'      // تم التسليم
  | 'cancelled';     // ملغي

export interface OrderStatusHistory {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. JT-4921
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryType: 'delivery' | 'pickup';
  city: string;
  district: string;
  addressDetails: string;
  deliveryNotes?: string;
  branchId?: string;
  paymentMethod: 'cash_on_delivery' | 'pay_at_branch';
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  status: OrderStatus;
  createdAt: string;
  estimatedPreparationMinutes: number;
  statusHistory: OrderStatusHistory[];
}

export interface Branch {
  id: string;
  nameAr: string;
  nameEn: string;
  cityAr: string;
  cityEn: string;
  addressAr: string;
  addressEn: string;
  phone: string;
  workingHoursAr: string;
  workingHoursEn: string;
  isOpen: boolean;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number; // e.g. 20 (for 20%) or 15 (for 15 SAR)
  minOrder: number;
  maxDiscount?: number;
  validUntil: string;
  usageCount: number;
  isActive: boolean;
}

export interface LoyaltyPointRecord {
  id: string;
  orderId?: string;
  points: number;
  type: 'earned' | 'redeemed';
  descriptionAr: string;
  descriptionEn: string;
  date: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  addressDetails: string;
  loyaltyPoints: number;
  pointsHistory: LoyaltyPointRecord[];
  favoriteProductIds: string[];
  isAdmin?: boolean;
}

export interface StoreSettings {
  storeNameAr: string;
  storeNameEn: string;
  taglineAr: string;
  taglineEn: string;
  currencyAr: string;
  currencyEn: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  minOrderAmount: number;
  whatsappPhone: string;
  contactPhone: string;
  email: string;
  instagram: string;
  tiktok: string;
  primaryColor: string;
  accentColor: string;
  defaultLanguage: Language;
}
