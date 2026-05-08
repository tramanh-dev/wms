import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import { OrderList } from './OrderList';

export const StoreManager: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [stores, setStores] = useState<any[]>([]);
  const [currentOrderId, setCurrentOrderId] = useState<number | null>(null);
  const [selectedStore, setSelectedStore] = useState<string>('');
  const [selectedStaff, setSelectedStaff] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [viewOrders, setViewOrders] = useState(false);
  const DEFAULT_STORE_ID = 1;
  const DEFAULT_STAFF_ID = 2;

  const [cart, setCart] = useState<
    Array<{ productId: number; quantity: number; productName: string }>
  >([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [p, s, st] = await Promise.all([
          apiService.getProducts(),
          apiService.getStaff(),
          apiService.getStores()
        ]);

        setProducts(p.data);
        setStaff(s.data);
        setStores(st.data);
      } catch (err) {
        console.error(err);
      }
    };

    load();
  }, []);

  const handleCreateOrder = async () => {
    const storeId = selectedStore ? Number(selectedStore) : DEFAULT_STORE_ID;
    const staffId = selectedStaff ? Number(selectedStaff) : DEFAULT_STAFF_ID;

    try {
      const res = await apiService.createOrder({
        storeId,
        staffId,
        status: "New",
        totalAmount: 0,
        orderItems: []
      });

      setCurrentOrderId(res.data.orderId);
      toast.success(`Tạo đơn thành công! ID: ${res.data.orderId}`);
      return res.data.orderId;
    } catch (err: any) {
      console.error(err);
      toast.error('Lỗi tạo đơn!');
    }
  };

  const handleAddToCart = async () => {
    if (!selectedProduct) return;

    let orderId = currentOrderId;
    const productId = Number(selectedProduct);
    const product = products.find(p => p.productId === productId);
    if (!product) return;

    const exist = cart.find(i => i.productId === productId);
    if (exist) {
      setCart(prev =>
        prev.map(i =>
          i.productId === productId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      );
    } else {
      setCart(prev => [
        ...prev,
        { productId, quantity, productName: product.name }
      ]);
    }
  };

  const handleSubmitOrder = async () => {
    try {
      const storeId = selectedStore ? Number(selectedStore) : DEFAULT_STORE_ID;
      const staffId = selectedStaff ? Number(selectedStaff) : DEFAULT_STAFF_ID;

      const res = await apiService.createOrder({
        storeId,
        staffId,
        status: "New",
        totalAmount: 0,
        orderItems: cart.map(item => ({
          productId: item.productId,
          quantityOrdered: item.quantity
        }))
      });

      toast.success("Tạo đơn + gửi thành công");
      setCart([]);
    } catch (err) {
      console.error(err);
      toast.error("Lỗi gửi đơn");
    }
  };
  if (viewOrders) {
    return <OrderList />;
  }
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-full mx-auto space-y-6">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Quản lý đặt hàng</h1>
            <p className="text-sm text-slate-500">Tạo yêu cầu cấp hàng mới cho chi nhánh</p>
          </div>
          <Button
            onClick={() => setViewOrders(true)}
            variant="outline"
            className="hover:bg-slate-100"
          >
            Xem đơn hàng đã đặt
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/*  THÊM SẢN PHẨM  */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm border-none">
              <CardHeader>
                <CardTitle className="text-lg">Thêm sản phẩm</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Sản phẩm</label>
                  <Select onValueChange={setSelectedProduct}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Chọn sản phẩm" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map(p => (
                        <SelectItem key={p.productId} value={p.productId.toString()}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Số lượng</label>
                  <Input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={e => setQuantity(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <Button onClick={handleAddToCart} className="w-full bg-blue-600 hover:bg-blue-700">
                  Thêm vào đơn
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* PHẦN GIỎ HÀNG (Chiếm 2/3) */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm border-none min-h-[300px]">
              <CardHeader className="border-b mb-4">
                <CardTitle className="text-lg">Chi tiết đơn hàng đang tạo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-10 text-gray-400 italic">
                    Giỏ hàng đang trống, hãy chọn sản phẩm!
                  </div>
                ) : (
                  <>
                    <div className="relative overflow-x-auto border rounded-lg">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b">
                          <tr>
                            <th className="p-3">Tên sản phẩm</th>
                            <th className="p-3 text-center">Số lượng</th>
                            <th className="p-3 text-right">Hành động</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {cart.map(i => (
                            <tr key={i.productId} className="hover:bg-gray-50">
                              <td className="p-3 font-medium text-slate-700">{i.productName}</td>
                              <td className="p-3 text-center font-bold">x{i.quantity}</td>
                              <td className="p-3 text-right text-red-500 cursor-pointer hover:underline">
                                Xóa
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex justify-end pt-4">
                      <Button onClick={handleSubmitOrder} className="bg-green-600 hover:bg-green-700 px-8">
                        Gửi
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
};