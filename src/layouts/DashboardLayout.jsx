import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar, Header } from '../components/layout';

export default function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f7f9fc] dark:bg-dark-bg text-[#1a1d23] dark:text-dark-text">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="px-6 py-5">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
