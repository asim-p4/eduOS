import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/sidebar/Sidebar';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="h-screen w-full bg-app p-5 flex gap-5 overflow-hidden font-sans antialiased">
      {/* Floating Universal Sidebar Card */}
      <Sidebar />

      {/* Floating Main Content Area Card with invisible smooth scrollbar */}
      <main className="flex-1 h-full bg-card rounded-2xl overflow-y-auto no-scrollbar">
        <Outlet />
      </main>
    </div>
  );
};
