// src/app/types/index.ts

export type OrderStatus = 'New' | 'Pending' | 'Processing' | 'Shipped' | 'Completed';

export interface Product {
  productId: number; // Đổi id -> productId (number) cho khớp BE
  name: string;
  barcode: string;   // Dùng barcode thay vì sku
  unit: string;      // Thêm đơn vị tính (Gói, Tuýp...)
  categoryId: number;
}

export interface OrderItem {
  productId: number;
  quantityOrdered: number; // Số lượng khách đặt
  quantityPicked: number;  // Số lượng thực tế đã nhặt
  product?: Product;
}

export interface Order {
  orderId?: number;
  storeId: number;
  staffId: number;
  status: OrderStatus | string;
  totalAmount: number;
  orderItems: OrderItem[]; // Đổi items -> orderItems
  batchId?: number | null;
}

export interface Store {
  storeId: number;   // Đổi id -> storeId
  storeName: string; // Đổi name -> storeName
  address: string;
}

export interface Staff {
  staffId: number;   // Đổi id -> staffId
  fullName: string;  // Đổi name -> fullName
  role: string;
}