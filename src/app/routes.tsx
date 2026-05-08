import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { StoreManager } from './pages/StoreManager';
import { Admin } from './pages/Admin';
import { OrderList } from './pages/OrderList';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'store-manager', Component: StoreManager },
      { path: 'admin', Component: Admin },
      {path:'orderlist', Component: OrderList},
    ],
  },
  
]);
