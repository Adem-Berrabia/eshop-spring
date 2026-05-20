// src/app/models/order.ts
import { Product } from './product';
import { User } from './user';

export interface OrderItem {
  id: number;
  product: Product;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: number;
  user: User;
  orderDate: string;
  totalAmount: number;
  status: string;
  shippingAddress: string;
  items: OrderItem[];
}

export interface OrderRequest {
  shippingAddress: string;
  items: { productId: number; quantity: number }[];
}
