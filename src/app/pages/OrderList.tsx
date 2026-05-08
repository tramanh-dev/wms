import React, { useEffect, useState } from 'react';
import { apiService } from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { toast } from 'sonner';
import { Order, Product } from '../../app/types';
import { FileText, RefreshCw, ChevronRight } from 'lucide-react';

export const OrderList: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const loadData = async () => {
        setLoading(true);
        try {
            const [orderRes, productRes] = await Promise.all([
                apiService.getOrders(),
                apiService.getProducts()
            ]);
            setOrders(orderRes.data);
            setProducts(productRes.data);
        } catch (err) {
            toast.error('Lỗi load dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const getProductName = (id: number) => {
        return products.find(p => p.productId === id)?.name || `SP #${id}`;
    };

    // Hàm tô màu trạng thái cho "pro"
    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'new': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'completed': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-6xl mx-auto space-y-6">

                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Danh sách Đơn hàng (PO)</h1>
                        <p className="text-sm text-slate-500">Quản lý và theo dõi tiến độ cấp hàng</p>
                    </div>
                    <Button onClick={loadData} variant="outline" className="gap-2">
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        Làm mới
                    </Button>
                </div>

                {/* --- CHIA 2 CỘT --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {loading ? (
                        <div className="col-span-full text-center py-10 text-slate-400 italic">Đang tải dữ liệu đơn hàng...</div>
                    ) : orders.length === 0 ? (
                        <div className="col-span-full text-center py-10 text-slate-400 italic">Chưa có đơn hàng nào được tạo.</div>
                    ) : (
                        orders.map((o) => (
                            <Card key={o.orderId} className="hover:ring-2 hover:ring-blue-400 transition-all duration-200 border-none shadow-sm overflow-hidden bg-white">
                                <CardContent className="p-0">
                                    <div className="p-5 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <div className="p-2 bg-blue-50 rounded-lg">
                                                        <FileText className="w-5 h-5 text-blue-600" />
                                                    </div>
                                                    <span className="font-bold text-lg text-slate-700">PO #{o.orderId}</span>
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(o.status)}`}>
                                                {o.status.toUpperCase()}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                                            <div className="bg-slate-50 p-2 rounded">Store ID: <span className="font-semibold">{o.storeId}</span></div>
                                            <div className="bg-slate-50 p-2 rounded">Staff ID: <span className="font-semibold">{o.staffId}</span></div>
                                        </div>

                                        <div className="flex justify-between items-center pt-2">
                                            <div className="text-blue-700 font-bold">
                                                {o.orderItems?.reduce((sum, item) => sum + item.quantityOrdered, 0) || 0} sản phẩm
                                            </div>

                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700 gap-1">
                                                        Chi tiết <ChevronRight className="w-4 h-4" />
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-2xl">
                                                    <DialogHeader>
                                                        <DialogTitle className="text-2xl border-b pb-2 flex items-center gap-2">
                                                            <FileText className="text-blue-600" /> Đơn hàng PO #{o.orderId}
                                                        </DialogTitle>
                                                    </DialogHeader>

                                                    <div className="space-y-5 mt-4">
                                                        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg text-sm border">
                                                            <p>📅 <strong>Ngày đặt:</strong> {new Date().toLocaleDateString('vi-VN')}</p>
                                                            <p>🏷️ <strong>Trạng thái:</strong> <span className="font-bold text-orange-600">{o.status}</span></p>
                                                            <p>🏬 <strong>Cửa hàng:</strong> Chi nhánh {o.storeId}</p>
                                                            <p>👤 <strong>Người lập:</strong> ID {o.staffId}</p>
                                                        </div>

                                                        <div className="rounded-lg border overflow-hidden">
                                                            <table className="w-full text-sm">
                                                                <thead className="bg-slate-100">
                                                                    <tr>
                                                                        <th className="p-3 text-left">Sản phẩm</th>
                                                                        <th className="p-3 text-center">SL Đặt</th>
                                                                        <th className="p-3 text-center">SL Nhặt</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody className="divide-y">
                                                                    {o.orderItems?.map((item, idx) => (
                                                                        <tr key={idx} className="hover:bg-slate-50">
                                                                            <td className="p-3 font-medium">{getProductName(item.productId)}</td>
                                                                            <td className="p-3 text-center">{item.quantityOrdered}</td>
                                                                            <td className="p-3 text-center text-slate-400">{item.quantityPicked}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                        {/* <div className="flex justify-end pt-2">
                                                            <div className="text-right p-4 bg-blue-50 rounded-lg border border-blue-100">
                                                                <p className="text-xs text-blue-600 uppercase font-bold">Tổng giá trị đơn hàng</p>
                                                                <p className="text-2xl font-black text-blue-700">{o.totalAmount?.toLocaleString() || 0} VNĐ</p>
                                                            </div>
                                                        </div> */}
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
                <Button onClick={() => window.location.reload()}>
                    Quay lại
                </Button>
            </div>
        </div>
    );
};