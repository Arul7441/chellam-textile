export interface Product {
  id: string;
  name: string;
  description: string;
  shortDescription?: string;
  category: ProductCategory;
  subCategory?: string;
  price: number;
  salePrice?: number;
  images: string[];
  sizes: Size[];
  colors: Color[];
  pattern?: string;
  material: string;
  stock: number;
  sku: string;
  barcode?: string;
  tags: string[];
  featured: boolean;
  rating?: number;
  reviewCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory =
  | "bridal"
  | "casual"
  | "festive"
  | "contemporary"
  | "menswear"
  | "accessories"
  | "kids";

export interface Size {
  id: string;
  label: string;
  inStock: boolean;
  stockCount: number;
}

export interface Color {
  id: string;
  name: string;
  hex: string;
  imageUrl?: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded"
  | "partially_refunded";

export type PaymentMethod =
  | "cod"
  | "card"
  | "upi"
  | "bank_transfer"
  | "wallet";

export interface Address {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface User {
  id: string;
  email: string;
  displayName?: string;
  phone?: string;
  role: UserRole;
  addresses: Address[];
  wishlist: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = "customer" | "salesman" | "owner" | "admin";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  subCategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
}

export interface InventoryItem {
  id: string;
  productId: string;
  sku: string;
  size: string;
  color: string;
  quantity: number;
  minStockLevel: number;
  maxStockLevel: number;
  location?: string;
  lastRestocked?: Date;
  costPrice: number;
  sellingPrice: number;
}

export interface SalesReport {
  date: string;
  totalOrders: number;
  totalRevenue: number;
  totalItemsSold: number;
  averageOrderValue: number;
  topProducts: TopProduct[];
}

export interface TopProduct {
  productId: string;
  productName: string;
  quantitySold: number;
  revenue: number;
}

export interface LowStockAlert {
  productId: string;
  productName: string;
  sku: string;
  currentStock: number;
  minStockLevel: number;
  category: string;
}