export type UserRole = 
  | 'Super Admin' 
  | 'Store Owner' 
  | 'Store Manager' 
  | 'Inventory Manager' 
  | 'Marketing Manager' 
  | 'Customer Support' 
  | 'Finance Staff' 
  | 'Customer';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  permissions: string[];
}

export interface Review {
  id: string;
  productId?: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
  verified: boolean;
}

export interface ProductVariant {
  id: string;
  name: string; // e.g., "Medium / Sage Green"
  priceModifier: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  brand: string;
  price: number;
  salePrice?: number;
  stock: number;
  images: string[];
  description: string;
  specifications: Record<string, string>;
  reviews: Review[];
  rating: number;
  tags: string[];
  badge?: 'New' | 'Promotion' | 'Customer favorite' | 'Low Stock' | 'Bestseller' | '';
  colors: string[]; // hex codes or friendly names
  variants?: ProductVariant[];
  seoTitle?: string;
  seoDescription?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export type OrderStatus = 
  | 'Pending' 
  | 'Processing' 
  | 'Paid' 
  | 'Packed' 
  | 'Shipped' 
  | 'Delivered' 
  | 'Cancelled' 
  | 'Returned' 
  | 'Refunded';

export interface OrderLog {
  status: OrderStatus;
  timestamp: string;
  note: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: 'Credit Card' | 'Bank Transfer' | 'E-Wallet' | 'Cash on Delivery';
  paymentStatus: 'Pending' | 'Paid' | 'Failed' | 'Refunded';
  trackingNumber?: string;
  history: OrderLog[];
  customerNotes?: string;
}

export interface InventoryWarehouse {
  id: string;
  name: string;
  location: string;
  stockAssigned: number;
}

export interface InventoryAdjustment {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  adjustmentType: 'Restock' | 'Damage' | 'Theft' | 'Correction' | 'Promo Use';
  quantityChange: number; // positive or negative
  warehouse: string;
  reason: string;
  date: string;
  operator: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  totalOrders: number;
  totalSpent: number;
  joinedDate: string;
  segment: 'Eco-Activists' | 'VIP Customers' | 'Brand New Buyers' | 'Dormant Accounts' | 'Budget Seekers';
  avatar?: string;
  internalNotes?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'Percentage' | 'Fixed Amount';
  discountValue: number;
  minSubtotalRequired: number;
  usageLimit: number;
  usageCount: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  description: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  channel: 'Email' | 'Social' | 'Web Banner' | 'Influencer collab';
  status: 'Draft' | 'Active' | 'Completed' | 'Paused';
  startDate: string;
  endDate: string;
  budget: number;
  revenueGenerated: number;
  ctr: number; // click through rate in %
  leadsCount: number;
  description: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  description: string;
  type: 'order' | 'inventory' | 'customer' | 'system';
  isRead: boolean;
  timestamp: string;
}
