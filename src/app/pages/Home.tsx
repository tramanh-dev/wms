import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Store, Warehouse, ArrowRight, Settings } from 'lucide-react';
import { apiService } from '../../services/api';

export const Home: React.FC = () => {
  const [isBackendReady, setIsBackendReady] = useState<boolean | null>(null);

  useEffect(() => {
    apiService.getStores()
      .then(() => setIsBackendReady(true))
      .catch(() => setIsBackendReady(false));
  }, []);

  return (
    <>
      {/* trạng thái hệ thống */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-sm border text-sm">
        <div className={`w-2 h-2 rounded-full ${isBackendReady === null ? 'bg-yellow-400 animate-pulse' :
          isBackendReady ? 'bg-green-500' : 'bg-red-500'
          }`} />
        <span className="text-gray-600 font-medium">
          {isBackendReady === null ? 'Đang kết nối BE...' :
            isBackendReady ? 'Hệ thống Sẵn sàng' : 'Mất kết nối BE'}
        </span>
      </div>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-gray-900">Hệ thống Quản lý Kho hàng</h1>
            <p className="text-lg text-gray-600">
              Chọn vai trò của bạn để bắt đầu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Store Manager Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500">
              <CardHeader className="text-center">
                <div className="mx-auto bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Store className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Store Manager</CardTitle>
                <CardDescription className="text-base">
                  Quản lý cửa hàng - Đặt hàng từ kho
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">1.</span>
                    <span>Tạo đơn yêu cầu cấp hàng</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">2.</span>
                    <span>Chọn sản phẩm và số lượng</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">3.</span>
                    <span>Kiểm tra tồn kho và gửi đơn</span>
                  </li>
                </ul>
                <Link to="/store-manager">
                  <Button className="w-full" size="lg">
                    Vào trang Store Manager
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>


            {/* Admin Manager Card */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-purple-500">
              <CardHeader className="text-center">
                <div className="mx-auto bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Settings className="w-8 h-8 text-purple-600" /> 
                </div>
                <CardTitle className="text-2xl">Hệ thống Admin</CardTitle>
                <CardDescription className="text-base">
                  Quản trị viên - Quản lý danh mục dữ liệu
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">1.</span>
                    <span>Thêm/Xóa/Sửa Sản phẩm & Cửa hàng</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">2.</span>
                    <span>Quản lý danh mục và nhân sự</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">3.</span>
                    <span>Theo dõi toàn bộ đơn hàng hệ thống</span>
                  </li>
                </ul>
                <Link to="/admin">
                  <Button className="w-full" size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                    Vào trang Quản trị Admin
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};