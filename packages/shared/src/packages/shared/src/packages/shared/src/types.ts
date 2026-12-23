
export type UUID = string;

export type UserRole =
  | "owner"
  | "admin"
  | "seller"
  | "customer";

export type UserStatus =
  | "active"
  | "blocked"
  | "pending";

export type SellerStatus =
  | "pending"
  | "active"
  | "suspended";

export type ProductStatus =
  | "draft"
  | "active"
  | "hidden"
  | "archived";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface User {
  id: UUID;
  telegramId: string | null;
  fullName: string;
  phone: string | null;
  status: UserStatus;
  roles: UserRole[];
}

export interface Seller {
  id: UUID;
  userId: UUID;
  storeName: string;
  description: string | null;
  logoUrl: string | null;
  status: SellerStatus;
}

export interface Category {
  id: UUID;
  parentId: UUID | null;
  nameRu: string;
  nameTj: string;
  slug: string;
  isActive: boolean;
}

export interface Product {
  id: UUID;
  sellerId: UUID | null;
  categoryId: UUID;
  brandId: UUID | null;
  name: string;
  description: string;
  priceDirams: number;
  isDemo: boolean;
  status: ProductStatus;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface ProductImage {
  id: UUID;
  imageUrl: string;
  sortOrder: number;
}

export interface ProductVariant {
  id: UUID;
  sku: string;
  attributes: Record<string, string>;
  priceDirams: number | null;
  stockQuantity: number;
  isActive: boolean;
}

export interface CartItem {
  productId: UUID;
  variantId: UUID | null;
  quantity: number;
  isDemo: boolean;
}

export interface OrderItem {
  id: UUID;
  sellerId: UUID | null;
  productId: UUID;
  variantId: UUID | null;
  productNameSnapshot: string;
  unitPriceDirams: number;
  quantity: number;
  lineTotalDirams: number;
}

export interface Order {
  id: UUID;
  orderNumber: string;
  customerId: UUID;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  subtotalDirams: number;
  deliveryFeeDirams: number;
  totalDirams: number;
  isDemo: boolean;
  items: OrderItem[];
  createdAt: string;
}

export interface Address {
  id: UUID;
  customerId: UUID;
  fullAddress: string;
  latitude: number | null;
  longitude: number | null;
  isDefault: boolean;
}
