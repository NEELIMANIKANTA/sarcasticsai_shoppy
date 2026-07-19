export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice: number;
  offerPercentage: number;
  category: string;
  subCategory: string;
  brand: string;
  ageGroup: string; // e.g., "0-2 years", "3-5 years", "6-8 years", "9+ years"
  gender: 'Boys' | 'Girls' | 'Unisex';
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  colors: string[];
  sizes: string[];
  isTrending: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isGift: boolean;
  tags: string[];
  createdDate: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Address {
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: Address;
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Cash on Delivery';
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  grandTotal: number;
  status: 'Placed' | 'Packed' | 'Shipped' | 'Out For Delivery' | 'Delivered';
  orderDate: string;
  expectedDeliveryDate: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minPurchase: number;
  description: string;
}
