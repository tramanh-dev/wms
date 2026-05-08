import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Plus, Pencil, Trash2, Package, Store, RefreshCw } from 'lucide-react';
import { apiService } from '../../services/api';
import { Order } from '../types';

export const Admin: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [newProduct, setNewProduct] = useState<any>({
    name: '',
    barcode: '',
    unit: '',
    categoryId: 1
  });

  const [newStore, setNewStore] = useState<any>({
    storeName: '',
    address: ''
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
  const [isEditStore, setIsEditStore] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prodRes, storeRes, orderRes] = await Promise.all([
        apiService.getProducts(),
        apiService.getStores(),
        apiService.getOrders()
      ]);
      setProducts(prodRes.data);
      setStores(storeRes.data);
      setOrders(orderRes.data);
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu:", error);
    } finally {
      setLoading(false);
    }
  };

  const startEditProduct = (product: any) => {
    setIsEditMode(true);
    setNewProduct(product);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setIsEditMode(false);
    setNewProduct({ name: '', barcode: '', unit: '', categoryId: 1 });
    setIsModalOpen(true);
  };

  const cancelEdit = () => {
    setIsEditMode(false);
    setNewProduct({ name: '', barcode: '', unit: '', categoryId: 1 });
    setIsModalOpen(false);
  };

  const openAddStoreModal = () => {
    setIsEditStore(false);
    setNewStore({ storeName: '', address: '' });
    setIsStoreModalOpen(true);
  };

  const startEditStore = (store: any) => {
    setIsEditStore(true);
    setNewStore(store);
    setIsStoreModalOpen(true);
  };

  const handleSaveStore = async () => {
    if (!newStore.storeName || !newStore.address) return alert("Nhập thiếu thông tin kho!");
    try {
      if (isEditStore && newStore.storeId) {
        await apiService.updateStore(newStore.storeId, newStore);
        alert("Cập nhật thành công!");
      } else {
        await apiService.addStore(newStore);
        alert("Thêm thành công!");
      }
      loadData();
      setIsStoreModalOpen(false);
    } catch (error) {
      alert("Lỗi rồi!");
    }
  };

  const handleSaveProduct = async () => {
    if (!newProduct.name || !newProduct.barcode) return alert("Thiếu!");

    try {
      if (isEditMode && newProduct.productId) {
        await apiService.updateProduct(newProduct.productId, newProduct);
        alert("Cập nhật thành công!");
      } else {
        await apiService.addProduct(newProduct);
        alert("Thêm mới thành công!");
      }
      loadData();
      cancelEdit();
    } catch (error) {
      alert("Có lỗi xảy ra rồi!");
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (window.confirm("Có chắc muốn xóa sản phẩm này không?")) {
      await apiService.deleteProduct(id);
      loadData();
    }
  };
  const handleUpdateStatus = async (orderId: number, newStatus: string) => {
    try {
      await apiService.updateOrderStatus(orderId, newStatus);
      alert("Cập nhật trạng thái đơn hàng thành công!");
      loadData(); // Tải lại để cập nhật UI
    } catch (error) {
      alert("Lỗi khi cập nhật trạng thái!");
    }
  };

  const getStoreName = (storeId: number) => {
    if (!stores || stores.length === 0) return "Đang tải...";
    const store = stores.find((s: any) => s.storeId === storeId);
    return store?.storeName || `Chi nhánh ${storeId}`;
  };
  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-50 p-6">
      {/* MODAL PRODUCT */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[420px] shadow-xl">
            <h3 className="font-bold mb-4">
              {isEditMode ? "Sửa Sản phẩm" : "Thêm Sản phẩm"}
            </h3>
            <div className="space-y-3">
              <input
                className="border p-2 rounded w-full"
                placeholder="Tên SP"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              />
              <input
                className="border p-2 rounded w-full"
                placeholder="Barcode"
                value={newProduct.barcode}
                onChange={(e) => setNewProduct({ ...newProduct, barcode: e.target.value })}
              />
              <input
                className="border p-2 rounded w-full"
                placeholder="Đơn vị"
                value={newProduct.unit}
                onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="ghost" onClick={cancelEdit}>Huỷ</Button>
              <Button onClick={handleSaveProduct}>
                {isEditMode ? "Cập nhật" : "Thêm"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL STORE */}
      {isStoreModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[420px] shadow-xl">
            <h3 className="font-bold mb-4">
              {isEditStore ? "Sửa Cửa hàng" : "Thêm Cửa hàng"}
            </h3>
            <div className="space-y-3">
              <input
                className="border p-2 rounded w-full"
                placeholder="Tên cửa hàng"
                value={newStore.storeName}
                onChange={(e) => setNewStore({ ...newStore, storeName: e.target.value })}
              />
              <input
                className="border p-2 rounded w-full"
                placeholder="Địa chỉ"
                value={newStore.address}
                onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="ghost" onClick={() => setIsStoreModalOpen(false)}>Huỷ</Button>
              <Button onClick={handleSaveStore}>
                {isEditStore ? "Cập nhật" : "Thêm"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* BACKGROUND  */}
      <div className={isModalOpen ? "blur-sm pointer-events-none" : ""}>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">QUẢN TRỊ HỆ THỐNG</h1>
          <Button onClick={loadData} disabled={loading}>
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <Tabs defaultValue="products">
          <TabsList>
            <TabsTrigger value="products"><Package /> Sản phẩm</TabsTrigger>
            <TabsTrigger value="stores"><Store /> Cửa hàng</TabsTrigger>
            <TabsTrigger value="orders">Đơn hàng (PO)</TabsTrigger>
          </TabsList>

          {/* PRODUCTS */}
          <TabsContent value="products">
            <Button onClick={openAddModal} className="mb-4 bg-blue-600">Thêm sản phẩm</Button>
            <Card>
              <CardHeader>
                <CardTitle>Danh sách sản phẩm</CardTitle>
              </CardHeader>
              <CardContent>
                {products.map((p) => (
                  <div key={p.productId} className="flex justify-between border-b p-2">
                    <span>{p.name}</span>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => startEditProduct(p)}>
                        <Pencil size={14} />
                      </Button>
                      <Button size="sm" onClick={() => handleDeleteProduct(p.productId)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* STORES  */}
          <TabsContent value="stores" className="space-y-4">
            <Button onClick={openAddStoreModal} className="mb-4 bg-blue-600">Thêm cửa hàng</Button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stores.map((s) => (
                <Card key={s.storeId} className="hover:border-blue-400">
                  <CardContent className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{s.storeName}</h4>
                      <p className="text-xs text-gray-500">{s.address}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => startEditStore(s)}>
                        <Pencil size={14} />
                      </Button>
                      <Button
                        size="sm"
                        onClick={async () => {
                          if (window.confirm("Xóa kho này?")) {
                            await apiService.deleteStore(s.storeId);
                            loadData();
                          }
                        }}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* ORDERS */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Toàn bộ Đơn hàng hệ thống</CardTitle>
                <CardDescription>Phê duyệt và chuyển trạng thái đơn hàng</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-x-auto border rounded-lg">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3">Mã PO</th>
                        <th className="p-3">Cửa hàng</th>
                        <th className="p-3">Trạng thái</th>
                        <th className="p-3 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {orders.map((o) => (
                        <tr key={o.orderId} className="hover:bg-gray-50">
                          <td className="p-3 font-bold">#{o.orderId}</td>
                          <td className="p-3 text-slate-700 font-medium">
                            {getStoreName(o.storeId)}
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${o.status === 'New' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                              }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            {/* Nút cập nhật trạng thái nhanh */}
                            <select
                              className="border text-xs p-1 rounded mr-2"
                              value={o.status}
                              onChange={(e) => handleUpdateStatus(o.orderId, e.target.value)}
                            >
                              <option value="New">Mới (New)</option>
                              <option value="Processing">Đang soạn hàng</option>
                              <option value="Completed">Hoàn tất</option>
                              <option value="Cancelled">Hủy đơn</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
