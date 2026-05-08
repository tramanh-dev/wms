import { Product, Inventory, Order, Store, Staff } from '../types';

export const products: Product[] = [
  { id: 'p1', name: 'Bánh Gấu', sku: 'BG-001', location: 'A-01-1' },
  { id: 'p2', name: 'Kẹo Dẻo', sku: 'KD-002', location: 'A-01-2' },
  { id: 'p3', name: 'Bánh Quy', sku: 'BQ-003', location: 'A-02-1' },
  { id: 'p4', name: 'Kẹo Sữa', sku: 'KS-004', location: 'A-02-2' },
  { id: 'p5', name: 'Snack Khoai Tây', sku: 'SK-005', location: 'B-01-1' },
  { id: 'p6', name: 'Bánh Chocopie', sku: 'BC-006', location: 'B-01-2' },
  { id: 'p7', name: 'Kẹo Mút', sku: 'KM-007', location: 'B-02-1' },
  { id: 'p8', name: 'Bánh Wafer', sku: 'BW-008', location: 'B-02-2' },
];

export const initialInventory: Inventory[] = [
  { productId: 'p1', quantityAvailable: 100, warehouseId: 'wh1' },
  { productId: 'p2', quantityAvailable: 150, warehouseId: 'wh1' },
  { productId: 'p3', quantityAvailable: 80, warehouseId: 'wh1' },
  { productId: 'p4', quantityAvailable: 120, warehouseId: 'wh1' },
  { productId: 'p5', quantityAvailable: 200, warehouseId: 'wh1' },
  { productId: 'p6', quantityAvailable: 90, warehouseId: 'wh1' },
  { productId: 'p7', quantityAvailable: 60, warehouseId: 'wh1' },
  { productId: 'p8', quantityAvailable: 110, warehouseId: 'wh1' },
];

export const stores: Store[] = [
  { id: 's1', name: 'Cửa hàng Quận 1', address: '123 Nguyễn Huệ, Q1, TP.HCM' },
  { id: 's2', name: 'Cửa hàng Quận 3', address: '456 Võ Văn Tần, Q3, TP.HCM' },
  { id: 's3', name: 'Cửa hàng Bình Thạnh', address: '789 Xô Viết Nghệ Tĩnh, Bình Thạnh, TP.HCM' },
];

export const staff: Staff[] = [
  { id: 'staff1', name: 'Nguyễn Văn A', role: 'store_manager' },
  { id: 'staff2', name: 'Trần Thị B', role: 'store_manager' },
  { id: 'staff3', name: 'Lê Văn C', role: 'warehouse_staff' },
  { id: 'staff4', name: 'Huỳnh Thị D', role: 'warehouse_staff' },
];

export const initialOrders: Order[] = [];
