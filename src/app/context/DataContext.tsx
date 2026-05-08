import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, Inventory, OrderItem, OrderStatus } from '../types';
import { initialInventory, initialOrders, products } from '../data/mockData';

interface DataContextType {
  orders: Order[];
  inventory: Inventory[];
  createOrder: (storeId: string, staffId: string) => string;
  addOrderItem: (orderId: string, productId: string, quantity: number) => { success: boolean; error?: string };
  updateOrderStatus: (orderId: string, status: OrderStatus, pickingStaffId?: string) => void;
  getAvailableQuantity: (productId: string) => number;
  getOrderById: (orderId: string) => Order | undefined;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [inventory, setInventory] = useState<Inventory[]>(initialInventory);

  const createOrder = (storeId: string, staffId: string): string => {
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      storeId,
      staffId,
      orderDate: new Date().toISOString(),
      status: 'New',
      items: [],
    };
    setOrders((prev) => [...prev, newOrder]);
    return newOrder.id;
  };

  const addOrderItem = (orderId: string, productId: string, quantity: number): { success: boolean; error?: string } => {
    // Bước 2: Kiểm tra tồn kho
    const inventoryItem = inventory.find((inv) => inv.productId === productId);
    
    if (!inventoryItem) {
      return { success: false, error: 'Không tìm thấy sản phẩm trong kho!' };
    }

    if (quantity > inventoryItem.quantityAvailable) {
      return { 
        success: false, 
        error: `Hết hàng rồi! Chỉ còn ${inventoryItem.quantityAvailable} sản phẩm trong kho.` 
      };
    }

    // Bước 3: Trừ tồn kho và thêm OrderItem
    setInventory((prev) =>
      prev.map((inv) =>
        inv.productId === productId
          ? { ...inv, quantityAvailable: inv.quantityAvailable - quantity }
          : inv
      )
    );

    const newOrderItem: OrderItem = {
      id: `item-${Date.now()}-${Math.random()}`,
      orderId,
      productId,
      quantity,
      product: products.find((p) => p.id === productId),
    };

    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, items: [...order.items, newOrderItem], status: 'Pending' }
          : order
      )
    );

    return { success: true };
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, pickingStaffId?: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
              pickingStaffId: pickingStaffId || order.pickingStaffId,
              completedDate: status === 'Completed' || status === 'Shipped' ? new Date().toISOString() : order.completedDate,
            }
          : order
      )
    );
  };

  const getAvailableQuantity = (productId: string): number => {
    const inventoryItem = inventory.find((inv) => inv.productId === productId);
    return inventoryItem?.quantityAvailable || 0;
  };

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find((order) => order.id === orderId);
  };

  return (
    <DataContext.Provider
      value={{
        orders,
        inventory,
        createOrder,
        addOrderItem,
        updateOrderStatus,
        getAvailableQuantity,
        getOrderById,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
