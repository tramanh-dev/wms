import axios from 'axios';
import { Order, Product, Store, Staff } from '../app/types';

const API_BASE_URL = "https://tramanh-wms.onrender.com/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const apiService = {
    //products
    getProducts: () => api.get<Product[]>('/Products'),
    deleteProduct: (id: number) => api.delete(`/Products/${id}`),
    addProduct: (product: Product) => api.post<Product>('/Products', product),
    updateProduct: (id: number, product: Product) => api.put(`/Products/${id}`, product),

    //stores
    addStore: (store: Store) => api.post<Store>('/Store', store),
    getStores: () => api.get<Store[]>('/Store'),
    deleteStore: (id: number) => api.delete(`/Store/${id}`),
    updateStore: (id: number, store: StoreType) => api.put(`/Store/${id}`, store),

    //staff
    getStaff: () => api.get<Staff[]>('/Staff'),

    //orders
    getOrders: () => api.get<Order[]>('/Orders'),
    createOrder: (orderData: Order) => api.post<Order>('/Orders', orderData),
    updateOrder: (id: number, orderData: Order) => api.put(`/Orders/${id}`, orderData),
    //order status
    updateOrderStatus: (id: number, status: string) => api.patch(`/Orders/${id}/status`, { status }),
    
    //order items
    addOrderItem: (itemData: any) => api.post('/OrderItem', itemData),



};