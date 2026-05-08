import React from 'react';
import { Outlet } from 'react-router';
import { DataProvider } from '../context/DataContext';
import { Toaster } from '../components/ui/sonner';

export const RootLayout: React.FC = () => {
  return (
    <DataProvider>
      <Outlet />
      <Toaster position="top-right" richColors />
    </DataProvider>
  );
};
